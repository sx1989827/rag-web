"use client"
import {
    MessageScroller, MessageScrollerButton,
    MessageScrollerContent, MessageScrollerItem,
    MessageScrollerProvider,
    MessageScrollerViewport
} from "@/components/ui/message-scroller";
import {Button} from "@/components/ui/button";
import {useEffect, useEffectEvent, useRef, useState} from "react";
import {useImmer} from "use-immer";
import MarkdownContent from "@/my_components/markdown";
import {Textarea} from "@/components/ui/textarea";
import {WS_CHAT_URL} from "@/lib/backend";

interface Message {
    id: string
    role: "user" | "assistant";
    content: string;
    type?:"process"|"stream"|"answer"
}

interface ResponseInfo {
    type:"process"|"stream"|"answer"|"img"
    content:string|{
        [param:string]:string
    }
}

export default function ChatBox() {
    const [messages, setMessages] = useImmer<Message[]>([]);
    const [input, setInput] = useState("");
    const ws = useRef<WebSocket | null>(null);
    const [connected, setConnected] = useState(false);
    const [loading, setLoading] = useState(false);
    const [imgDict, setImgDict] = useState<{
        [param:string]:string
    }>({});
    const onMessage=useEffectEvent((event: MessageEvent)=>{
        const data:ResponseInfo=JSON.parse(event.data)
        const lastMessage=messages[messages.length - 1]
        if(data.type=="process") {
            if(lastMessage.role=="assistant") {
                setMessages(prev=>{
                    const lastMessage=prev[prev.length - 1]
                    lastMessage.content=data.content as string
                })
            } else if(lastMessage.role=="user") {
                setMessages(prev=>{
                    prev.push({
                        id:crypto.randomUUID(),
                        role:"assistant",
                        content:data.content as string,
                        type:"process"
                    })
                })
            }
        } else if(data.type=="stream") {
            if(lastMessage.type==="process") {
                setMessages(prev=>{
                    const lastMessage=prev[prev.length - 1]
                    lastMessage.content=(data.content as string).replace(/\[REF_\d+\]/g, "")
                    lastMessage.type="stream"
                    for(const key in imgDict) {
                        const value = imgDict[key]
                        lastMessage.content=lastMessage.content.replaceAll("["+key+"]",`![](${value})`)
                    }
                })
            } else if(lastMessage.type==="stream") {
                setMessages(prev=>{
                    const lastMessage=prev[prev.length - 1]
                    lastMessage.content+=data.content
                    lastMessage.content=lastMessage.content.replace(/\[REF_\d+\]/g, "")
                    for(const key in imgDict) {
                        const value = imgDict[key]
                        lastMessage.content=lastMessage.content.replaceAll("["+key+"]",`![](${value})`)
                    }
                })
            }
        } else if(data.type=="answer") {
            setMessages(prev=>{
                const lastMessage=prev[prev.length - 1]
                lastMessage.content=data.content as string
                lastMessage.type="answer"
            })
        } else if(data.type=="img") {
            setImgDict(data.content as {
                [param:string]:string
            })
        }
        setLoading(false)
    })
    useEffect(() => {
        const socket = new WebSocket(WS_CHAT_URL);

        ws.current = socket;

        socket.onopen = () => {
            setConnected(true);
        };

        socket.onmessage = onMessage

        socket.onclose = () => {
            setConnected(false);
            setLoading(false);
        };

        return () => {
            socket.close();
            ws.current = null;
        };
    }, []);

    function send() {
        if (ws.current?.readyState !== WebSocket.OPEN || loading) {
            return;
        }
        setLoading(true);
        ws.current.send(input);
        setMessages(prev => [...prev, {
            role: "user",
            content: input,
            id: crypto.randomUUID()
        }])
        setInput("")
    }

    return (
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">

            <MessageScrollerProvider autoScroll>
                <MessageScroller className="min-h-0 min-w-0 flex-1 overflow-hidden">

                    <MessageScrollerViewport className="h-full min-h-0 overflow-y-auto overflow-x-hidden">

                        <MessageScrollerContent className="gap-4 p-4">
                            {messages.map(message => (
                                <MessageScrollerItem
                                    key={message.id}
                                    messageId={message.id}
                                    scrollAnchor={message.role === "user"}
                                >
                                    <div className={`flex min-w-0 ${
                                        message.role === "user"
                                            ? "justify-end"
                                            : "justify-start"
                                    }`}>
                                        <div className="min-w-0 max-w-[80%] rounded-xl bg-muted p-3">
                                            {message.role === "assistant" ? (
                                                <MarkdownContent content={message.content}/>
                                            ) : (
                                                <div className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                                                    {message.content}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </MessageScrollerItem>
                            ))}
                        </MessageScrollerContent>

                    </MessageScrollerViewport>

                    <MessageScrollerButton/>

                </MessageScroller>
            </MessageScrollerProvider>

            <div className="flex shrink-0 gap-2 border-t bg-background p-4">
                <Textarea
                    className="min-w-0 flex-1"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Ask anything..."
                />

                <Button
                    onClick={send}
                    disabled={!connected || loading} className={"h-full"}
                >
                    Send
                </Button>
            </div>

        </div>
    );
}
