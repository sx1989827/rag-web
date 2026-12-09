import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import Link from "next/link";
import {
    Sidebar,
    SidebarContent, SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger
} from "@/components/ui/sidebar";
import {MessageSquarePlus} from "lucide-react";
import {SideBar} from "@/my_components/sideBar";
import ChatBox from "@/my_components/chatBox";
import {Container} from "@/my_components/container";
import {Toaster} from "@/components/ui/toast";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Rag Demo"
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="zh-CN">
        <body className="min-h-screen bg-zinc-50 text-zinc-900">
        <SidebarProvider className="h-dvh overflow-hidden">
            <SideBar/>
            <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
                <header className="flex shrink-0 items-center border-b p-2">
                    <SidebarTrigger />
                    <span>RAG System</span>
                </header>
                <Container>
                    {children}
                </Container>
            </main>
        </SidebarProvider>
        <Toaster />
        </body>
        </html>
    );
}
