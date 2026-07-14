import ChatHeader from "@/components/layout/hero/heroRight/chat/ChatHeader";
import ChatBody from "@/components/layout/hero/heroRight/chat/ChatBody";
import ChatFooter from "@/components/layout/hero/heroRight/chat/ChatFooter";

export default function ChatCard({}){
    return (
        <div
            className="flex flex-col h-[300px] w-[300lm] rounded-[20px] border border-white/60
            bg-white/70 px-[26px] py-6 shadow-[0_8px_30px_rgba(24,20,37,0.08)]
            backdrop-blur-md backdrop-saturate-150 transition-transform duration-200
            hover:-translate-y-0.5 overflow-y-auto">
        <ChatHeader/>
        <ChatBody/>
        <ChatFooter/>

        </div>
    )
}