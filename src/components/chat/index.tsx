import BrandIcon from "@/components/custom_icons/BrandIcon"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAi } from "@/hooks/useAi";
import type { ChatMessage } from "@/types";
import { EllipsisVertical } from "lucide-react"
import { useEffect, useState } from "react";

function ThinkingAnimation() {
    const [dots, setDots] = useState("");

    useEffect(() => {
        const interval = setInterval(() => {
            setDots((prev) => (prev.length < 3 ? prev + "." : ""));
        }, 500); // speed of dot change
        return () => clearInterval(interval);
    }, []);

    return (
        <span>
            Thinking{dots}
        </span>
    );
}

const Chat = () => {
    const chats = [
        {
            user: "create website for automation",
            ai: "I'll create a modern, professional website for automation services. Let me design something that evokes efficiency, innovation, and technology."
        },
        {
            user: "what features should we include?",
            ai: "For an automation website, I recommend including: automated workflow diagrams, real-time monitoring dashboards, integration capabilities section, client testimonials, and a live demo scheduler. Would you like me to elaborate on any of these features?"
        },
        {
            user: "can you add a contact form with automation?",
            ai: "I'll implement a smart contact form with automated responses, lead scoring, and CRM integration. The form will include field validation, auto-responders, and ticket creation for your team."
        },
        {
            user: "show me the color scheme",
            ai: "I suggest a modern, tech-focused color palette: Primary (#2563eb - Professional Blue), Secondary (#0ea5e9 - Electric Blue), Accent (#6366f1 - Innovation Purple), with neutral grays (#f8fafc to #1e293b) for balance. This creates a trustworthy, cutting-edge feel."
        },
        {
            user: "add some animations to the homepage",
            ai: "I'll add subtle, professional animations: fade-in effects for sections as users scroll, smooth hover transitions for buttons, a floating effect for key cards, and an animated workflow diagram. These will enhance user engagement without compromising performance."
        },
        {
            user: "optimize the website for mobile",
            ai: "I'll implement a fully responsive design with: flexible grids, optimized images, touch-friendly navigation, collapsible menus, and properly scaled text. We'll ensure fast loading times and perfect display across all device sizes."
        }
    ]



    // const chatHistory = [
    //     {
    //         id: 1,
    //         sender: "user",
    //         text: "Hey AI, can you help me write a short welcome message?",
    //         createdAt: "2025-10-29T10:00:00Z"
    //     },
    //     {
    //         id: 2,
    //         sender: "ai",
    //         text: "Of course! Here's one: 'Welcome aboard! We're thrilled to have you with us. Let’s make something amazing together!'",
    //         createdAt: "2025-10-29T10:00:02Z"
    //     },
    //     {
    //         id: 3,
    //         sender: "user",
    //         text: "That sounds great! Can you make it a bit more formal?",
    //         createdAt: "2025-10-29T10:01:10Z"
    //     },
    //     {
    //         id: 4,
    //         sender: "ai",
    //         text: "Certainly! How about: 'Welcome! We’re delighted to have you join us. We look forward to achieving great success together.'",
    //         createdAt: "2025-10-29T10:01:13Z"
    //     },
    //     {
    //         id: 5,
    //         sender: "user",
    //         text: "Perfect, thank you!",
    //         createdAt: "2025-10-29T10:02:00Z"
    //     },
    //     {
    //         id: 6,
    //         sender: "ai",
    //         text: "You're very welcome! 😊",
    //         createdAt: "2025-10-29T10:02:02Z"
    //     }
    // ];

    const {isThinking,isAiWorking,chatHistory,aiError,callAiFollowUp} = useAi();
    console.log(aiError.status,aiError.msg,"why it not change")

  return (
    <div className="flex-1  h-full text-xl text-foreground/50 overflow-hidden">
      <ScrollArea className="h-[calc(100dvh-225px)]">
        {
        chatHistory!.length?(
                <>
                      {chatHistory!.map((chat: ChatMessage) => (
                        
                          <div key={chat.id} className="p-4 flex flex-col">
                              {
                                  chat?.sender == "user" && (
                                      <div className="max-w-3/4 w-3/4 bg-neutral-700/50 p-3 rounded-lg mb-2 self-end">
                                          <p className="break-all">{chat.text}</p>
                                      </div>
                                  )
                              }
                              {
                                  chat?.sender == "ai" && (
                                      <div className="w-full   p-3 rounded-lg mb-2">
                                          <div className="w-full flex items-center  justify-between mb-2">

                                              <div className="flex gap-2">
                                                  <BrandIcon />
                                                  <p className="font-bold text-foreground">Searchy</p>
                                              </div>
                                              <div className="flex items-center gap-2">
                                                  <p className="break-all">{chat.createdAt}</p>
                                                  <Button size="icon-sm" variant="ghost" className="cursor-pointer" >
                                                      <EllipsisVertical className="size-4" />
                                                  </Button>
                                              </div>


                                          </div>
                                          <div className="mt-4">
                                              <p>
                                                  {chat.text}
                                              </p>
                                          </div>
                                      </div>
                                  )
                              }
                          </div>
                      ))}
                          {
                              (isThinking || isAiWorking) && (<div className="w-full   p-3 rounded-lg mb-2">
                                  <div className="w-full flex items-center  justify-between mb-2">

                                      <div className="flex gap-2">
                                          <BrandIcon />
                                          <p className="font-bold text-foreground">Searchy</p>
                                      </div>
                                      <div className="flex items-center gap-2">
                                          {/* <p>3:57 on Oct 18</p> */}
                                          <Button size="icon-sm" variant="ghost" className="cursor-pointer" >
                                              <EllipsisVertical className="size-4" />
                                          </Button>
                                      </div>


                                  </div>
                                  <div className="mt-4">
                                      <p>
                                          <ThinkingAnimation />
                                      </p>
                                  </div>
                              </div>)

                          }

                          {(!(isThinking || isAiWorking) && (aiError.status)) && (
                              <div className="w-full p-3 rounded-lg">
                                  <div className="w-full flex items-center justify-between mb-2">
                                      <div className="flex gap-2 items-center">
                                          <BrandIcon />
                                          <p className="font-bold text-foreground">Searchy</p>
                                      </div>
                                      <div className="flex items-center gap-2">
                                          <Button
                                              size="icon-sm"
                                              variant="ghost"
                                              className="cursor-pointer"
                                              onClick={async () => {
                                                  const result = await callAiFollowUp(aiError.msg);
                                                  if (result?.error) {
                                                      console.error(result.error);
                                                      return;
                                                  }
                                                  console.log("Code auto-fixed!");
                                              }}
                                          >
                                              Auto-Fix
                                          </Button>
                                          <Button size="icon-sm" variant="ghost" className="cursor-pointer">
                                              <EllipsisVertical className="size-4" />
                                          </Button>
                                      </div>
                                  </div>

                                  <div className="mt-2 text-sm text-red-400 font-bold">
                                      Oops! It looks like the AI-generated code has a minor bug. Don’t worry — you can click “Auto-Fix” to let the system correct it instantly.
                                  </div>
                              </div>
                          )}
                      </>
                      
        ):(
            <div className="w-full h-[calc(100dvh-225px)] flex justify-center items-center border text-center">
                <h1>No conversations yet. Start by asking your first question.</h1>
            </div>
        )
        }
    </ScrollArea>
      </div>
    
  )
}

export default Chat