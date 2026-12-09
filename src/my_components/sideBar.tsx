"use client"
import {MessageSquarePlus, SettingsIcon} from "lucide-react";
import {
    Sidebar,
    SidebarContent, SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem
} from "@/components/ui/sidebar";
import {eventBus} from "@/lib/event-bus";
import {useRouter} from "next/navigation";


export function SideBar() {
    const router = useRouter();
    function chat(){
        router.replace("/");
        // eventBus.dispatchEvent(new Event("new-chat"));
    }
    function gotoSetting() {
        router.replace("/setting");
    }
    return (
        <Sidebar>
            <SidebarHeader>
                <h2 className="p-2 text-lg font-bold">
                    RAG System
                </h2>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        Application
                    </SidebarGroupLabel>

                    <SidebarGroupContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton onClick={chat}>
                                    <MessageSquarePlus />
                                    <span>Chat</span>
                                </SidebarMenuButton>
                                <SidebarMenuButton onClick={gotoSetting}>
                                    <SettingsIcon />
                                    <span>Manage</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <div className="p-2">My Account</div>
            </SidebarFooter>
        </Sidebar>
    )
}