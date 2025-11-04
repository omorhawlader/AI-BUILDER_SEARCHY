import AskAi from "@/components/AskAi";
import Chat from "@/components/chat";
import clsx from "clsx"
import { useRef } from "react";

interface SidebarChatProps {
    project?: string;
    isNew?: boolean;
    sidebarToggle:boolean;

}

const Sidebar = ({ isNew, sidebarToggle }: SidebarChatProps) => {

    // const editor = useRef<HTMLDivElement>(null);
    // const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
    return (
        <div
            className={
                clsx(
                    "bg-background/90 relative flex h-full max-h-[calc(100dvh-64px)] w-full flex-col lg:max-w-[500px] transition-all duration-200",
                    {
                        "max-lg:hidden lg:w-0! overflow-hidden": sidebarToggle,
                    }
                )
            }
        >
            <Chat />
            <AskAi isNew={isNew} />
        </div>
    )
}

export default Sidebar