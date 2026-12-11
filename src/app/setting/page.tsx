"use client"
import {Button} from "@/components/ui/button";
import {DeleteIcon, RefreshCcwDotIcon, TrashIcon, UploadIcon} from "lucide-react";
import {Progress,ProgressLabel,ProgressValue} from "@/components/ui/progress";
import {useEffect, useRef, useState} from "react";
import {useImmer} from "use-immer";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";
import {toast} from "@/components/ui/toast";
import {UPLOAD_URL} from "@/lib/backend";
interface Item {
    id:number,
    path:string
    status:string
}
export default function Setting() {
    const [list,setList] = useImmer<Item[]>([]);
    const [progressValue,setProgressValue] = useState<number>(0)
    const [uploading,setUploading] = useState<boolean>(false)
    const inputRef = useRef<HTMLInputElement>(null);
    const [hash, setHash] = useState("");
    useEffect(() => {
        setHash(window.location.hash.slice(1));
        onRefresh()
    }, []);
    async function onRefresh() {
        const res=await fetch("/api/list_book")
        const obj=await res.json()
        setList([...obj["book_list"].map((item:any)=>({
            id:item["id"],
            path:item["path"].split("/").at(-1) ?? "",
            status:item["status"]
        })),...obj["wait_list"].map((item:any,index:number)=>({
            id:-index,
            path:item,
            status:"submitted"
        }))])
    }
    async function onDelete(id:number) {
        const ok=confirm("Are you sure you want to delete?")
        if(ok) {
            await fetch(`/api/remove_book?id=${id}`,{
                method:"DELETE",
            })
            onRefresh()
        }
    }
    return (
        <div className={"flex flex-col"}>
            <div className={"flex shrink-0 gap-4 p-2 items-center"}>
                <Button onClick={onRefresh}>
                    <RefreshCcwDotIcon/>
                    Refresh
                </Button>
                <input
                    ref={inputRef}
                    type="file"
                    accept=".pdf"
                    hidden
                    onChange={event => {
                        const files = Array.from(
                            event.target.files ?? []
                        );
                        if(files.length >0) {
                            setUploading(true);
                            const xhr = new XMLHttpRequest();
                            xhr.open("POST", UPLOAD_URL);
                            xhr.responseType = "json";
                            xhr.upload.onprogress = event => {
                                if (event.lengthComputable) {
                                    const progress = Math.round(
                                        event.loaded / event.total * 100
                                    );
                                    setProgressValue(progress);
                                }
                            };
                            xhr.onload = () => {
                                setUploading(false);
                                if(xhr.status==200) {
                                    setTimeout(onRefresh,1000)
                                } else {
                                    toast.add({
                                        title: "Upload failed",
                                        description: xhr.response?.detail ?? `HTTP ${xhr.status}`,
                                        type: "error"
                                    })
                                }
                            };
                            const formData = new FormData();
                            formData.append("file", files[0]);
                            xhr.send(formData);
                        }
                        event.target.value = "";
                    }}
                />

                {hash=="lovefeiyang" &&<Button variant={"outline"} onClick={() => inputRef.current?.click()}>
                    <UploadIcon/>
                    Upload
                </Button>}
                {uploading && <Progress className={"w-1/2"} value={progressValue}>
                    <ProgressLabel>Upload progress</ProgressLabel>
                    <ProgressValue />
                </Progress>}
            </div>
            <div className={"flex-1 min-h-0 overflow-auto"}>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Operation</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {list.map((item)=>{
                            return (
                                <TableRow key={item.id}>
                                    <TableCell>{item.path}</TableCell>
                                    <TableCell>{item.status}</TableCell>
                                    <TableCell>
                                        <Button size={"sm"} variant={"destructive"} onClick={()=>onDelete(item.id)}>
                                            <TrashIcon/>
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}