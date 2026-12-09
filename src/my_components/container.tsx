"use client"
import ChatBox from "@/my_components/chatBox";
import {usePathname} from "next/navigation";

import {ReactNode} from "react";

export function Container({
                              children
                          }: {
    children: ReactNode
}) {
    const pathname = usePathname();
    const isChat = pathname === "/";
    return (
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">

            <div className={
                     isChat
                         ? "flex min-h-0 flex-1 flex-col"
                         : "hidden"
                 }>
                <ChatBox />
            </div>

            <div className={
                     isChat
                         ? "hidden"
                         : "flex min-h-0 flex-1 flex-col"
                 }>
                {children}
            </div>

        </div>
    )
}