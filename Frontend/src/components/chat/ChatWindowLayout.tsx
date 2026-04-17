import { useChatStore } from "@/store/useChatStore";
import ChatWelcomeScreen from "./ChatWelcomeScreen";
import ChatWindownSkeleton from "./ChatWindownSkeleton";
import { SidebarInset } from "../ui/sidebar";
import ChatWindownHeader from "./ChatWindownHeader";
import ChatWindownBody from "./ChatWindownBody";
import MessageInput from "./MessageInput";
import { useEffect } from "react";


const ChatWindowLayout = () =>{

    const {activeConversationId,
          conversations,
          messageLoading: loading,
          messages,
          markAsSeen
    } = useChatStore();

    const selectedConvo = conversations.find((c)=>
        c._id === activeConversationId) ?? null;

    useEffect(() => {
        if(!selectedConvo) {
            return;
        }

        markAsSeen();
    },[markAsSeen,selectedConvo])

    if(!selectedConvo) {
        return <ChatWelcomeScreen/>
    }

    if(loading) {
        return <ChatWindownSkeleton/>
    }
    return(
        <SidebarInset className="flex flex-col h-full flex-1 
        overflow-hidden rounded-sm shadown-md">

        {/* header */}
        <ChatWindownHeader chat={selectedConvo}/>


        {/* Body */}
        <div className="flex-1 overflow-y-auto
        bg-primary-foreground">
            <ChatWindownBody/>
        </div>

        {/* Footer */}
        <MessageInput selectedConvo={selectedConvo}/>

        </SidebarInset>
        
    )
}

export default ChatWindowLayout;