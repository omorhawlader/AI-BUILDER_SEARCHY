import { AiLoading } from "@/components/AskAi/aiLoading";
import { Selector } from "@/components/AskAi/selector";
import { Settings } from "@/components/AskAi/settings";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useAi } from "@/hooks/useAi";
import { useEditor } from "@/hooks/useEditor";
import type { Project } from "@/types";
import clsx from "clsx";
import { ArrowUp, ChevronDown, CirclePlus, CircleStop } from "lucide-react";
import { useRef, useState } from "react";
import { useLocalStorage } from "react-use";

interface AskAiProps {
    project?: Project;
    files?: string[];
    isNew?: boolean;
    onScrollToBottom?: () => void;
}

const AskAi = ({project,isNew,onScrollToBottom}:AskAiProps) => {



    const { isSameHtml, isUploading, pages, isLoadingProject } = useEditor();
    // const isSameHtml = false

    const {
        isAiWorking,
        isThinking,
        selectedFiles,
        setSelectedFiles,
        selectedElement,
        setSelectedElement,
        setIsThinking,
        callAiNewProject,
        callAiFollowUp,
        setModel,
        selectedModel,
        audio: hookAudio,
        chatHistory,
        updateChatHistory,
        cancelRequest,
    } = useAi(onScrollToBottom);


    const [openProvider, setOpenProvider] = useState(false);
    const [providerError, setProviderError] = useState("");
    const refThink = useRef<HTMLDivElement>(null);

    const [promptStorage, , removePromptStorage] = useLocalStorage("prompt", "");

    const [isFollowUp, setIsFollowUp] = useState(true);

    const [prompt, setPrompt] = useState(
        promptStorage && promptStorage.trim() !== "" ? promptStorage : ""
    );



    const [think, setThink] = useState("");
    const [openThink, setOpenThink] = useState(false);



    const callAi = async (redesignMarkdown?: string) => {
        removePromptStorage();
        // if (user && !user.isPro && projects.length >= MAX_FREE_PROJECTS)
        //   return openProModal([]);
        if (isAiWorking) return;
        if (!redesignMarkdown && !prompt.trim()) return;

        if (isFollowUp && !redesignMarkdown && !isSameHtml) {
            //   if (!user) return openLoginModal({ prompt });
            const result = await callAiFollowUp(prompt, isNew);

            if (result?.error) {
                // handleError(result.error, result.message);
                console.log(result.error)
                return;
            }

            if (result?.success) {
                setPrompt("");
            }
        } else {
            const result = await callAiNewProject(
                prompt,
                // enhancedSettings,
                // redesignMarkdown,
                // !!user
            );

            if (result?.error) {
                // handleError(result.error, result.message);
                console.log(result.error)
                return;
            }

            if (result?.success) {
                setPrompt("");
                // if (selectedModel?.isThinker) {
                //   setModel(MODELS[0].value);
                // }
            }
        }
    };
  return (
    <div className="w-11/12 mx-auto mb-4 -mt-2">
        <div
              className="relative  bg-neutral-800 border border-neutral-700 rounded-2xl ring-4 focus-within:ring-neutral-500/30 focus-within:border-neutral-600 ring-transparent z-20 w-full  group">


              {think && (
                  <div className="w-full border-b border-neutral-700 relative overflow-hidden">
                      <header
                          className="flex items-center justify-between px-5 py-2.5 group hover:bg-neutral-600/20 transition-colors duration-200 cursor-pointer"
                          onClick={() => {
                              setOpenThink(!openThink);
                          }}
                      >
                          <p className="text-sm font-medium text-neutral-300 group-hover:text-neutral-200 transition-colors duration-200">
                              {isThinking ? "Shearchy is thinking..." : "Shearchy's plan"}
                          </p>
                          <ChevronDown
                              className={clsx(
                                  "size-4 text-neutral-400 group-hover:text-neutral-300 transition-all duration-200",
                                  {
                                      "rotate-180": openThink,
                                  }
                              )}
                          />
                      </header>
                      <main
                          ref={refThink}
                          className={clsx(
                              "overflow-y-auto transition-all duration-200 ease-in-out",
                              {
                                  "max-h-0": !openThink,
                                  "min-h-[250px] max-h-[250px] border-t border-neutral-700":
                                      openThink,
                              }
                          )}
                      >
                          <p className="text-[13px] text-neutral-400 whitespace-pre-line px-5 pb-4 pt-3">
                              {think}
                          </p>
                      </main>
                  </div>
              )}
              {/* <SelectedFiles
                  files={selectedFiles}
                  isAiWorking={isAiWorking}
                  onDelete={(file) =>
                      setSelectedFiles(selectedFiles.filter((f) => f !== file))
                  }
              /> */}
              {/* {selectedElement && (
                  <div className="px-4 pt-3">
                      <SelectedHtmlElement
                          element={selectedElement}
                          isAiWorking={isAiWorking}
                          onDelete={() => setSelectedElement(null)}
                      />
                  </div>
              )} */}




              <div className="w-full relative flex items-center justify-between min-h-[105px]">
                  {(isAiWorking || isUploading || isThinking || isLoadingProject) && (
                      <div className="absolute bg-neutral-800 top-0 left-4 w-[calc(100%-30px)] h-full z-1 flex items-start pt-3.5 justify-between max-lg:text-sm">
                          <AiLoading
                              text={
                                  isLoadingProject
                                      ? "Fetching your project..."
                                      : isUploading
                                          ? "Uploading images..."
                                          : isAiWorking && !isSameHtml
                                              ? "Searchy is working..."
                                              : "Searchy is thinking..."
                              }
                          />
                          {isAiWorking && (
                              <Button
                                  size="icon-sm"
                                  variant="outline"
                                  className="rounded-md! mr-0.5"
                                  onClick={cancelRequest}
                              >
                                  <CircleStop className="size-4" />
                              </Button>
                          )}
                      </div>
                  )}
                  <textarea
                      disabled={
                          isAiWorking || isUploading || isThinking || isLoadingProject
                      }
                      className={clsx(
                          "w-full bg-transparent text-sm outline-none text-white placeholder:text-neutral-400 p-4 placeholder:font-bold resize-none",
                          {
                              "pt-2.5!":
                                  selectedElement &&
                                  !(isAiWorking || isUploading || isThinking),
                          }
                      )}
                      placeholder={
                          selectedElement
                              ? `Ask Searchy about ${selectedElement.tagName.toLowerCase()}...`
                              : isFollowUp && (!isSameHtml || pages?.length > 1)
                                  ? "Ask Searchy for edits"
                                  : 
                                  "Ask Searchy..."
                      }
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                              const userMsg = {
                                  id: Date.now(),
                                  sender: "user",
                                  text: prompt,
                                  createdAt: new Date().toISOString(),
                              };
                           
                              updateChatHistory(userMsg);
                              callAi();
                          }
                      }}
                  />
                 
              </div>
              <div className="flex items-center justify-between gap-2 px-4 pb-3 mt-2">
                  <div className="flex-1 flex items-center justify-start gap-1.5 flex-wrap">
                      {/* <PromptBuilder
                            enhancedSettings={enhancedSettings!}
                            setEnhancedSettings={setEnhancedSettings}
                        /> */}
                      <Popover>
                          <PopoverTrigger asChild>
                            <CirclePlus className="cursor-pointer text-neutral-500 hover:text-foreground/90" />
                          </PopoverTrigger>
                          <PopoverContent className="p-1 space-y-3">
                              <Settings
                                  open={openProvider}
                                  error={providerError}
                                  isFollowUp={!isSameHtml && isFollowUp}
                                  onClose={setOpenProvider}
                              />
                              {/* {!isNew && <Uploader project={project} />} */}
                              {/* {isNew && <ReImagine onRedesign={(md) => callAi(md)} />} */}
                              
                          </PopoverContent>
                      </Popover>
                      {!isSameHtml && <Selector />}
                      
                  </div>
                  <div className="flex items-center justify-end gap-2">
                      <Button
                          size="icon-sm"
                          variant="outline"
                          className="rounded-md!"
                          disabled={
                              isAiWorking || isUploading || isThinking || !prompt.trim()
                          }
                          onClick={() => {
                              const userMsg = {
                                  id: Date.now(),
                                  sender: "user",
                                  text: prompt,
                                  createdAt: new Date().toISOString(),
                              };
                              updateChatHistory(userMsg);
                            callAi()}}
                      >
                          <ArrowUp className="size-4" />
                      </Button>
                  </div>
              </div>

        </div>
    </div>
  )
}

export default AskAi