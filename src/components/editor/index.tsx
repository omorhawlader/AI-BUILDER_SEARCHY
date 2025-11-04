import clsx from "clsx"
import { CopyIcon } from "lucide-react"
import Editor from "@monaco-editor/react"
import { useCopyToClipboard } from "react-use"
import type { Page } from "@/types"
import { toast } from "sonner";
import Loading from "@/components/loading"
import { ListPages } from "@/components/pages"

type Props = {
    currentPageData: Page;
    setPages: React.Dispatch<React.SetStateAction<Page[]>>;
    isAiWorking: boolean;
    editorRef: React.RefObject<import("monaco-editor").editor.IStandaloneCodeEditor | null>;
    monacoRef: React.RefObject<any>;
}

const EditorView = ({ currentPageData, setPages, isAiWorking, editorRef, monacoRef }: Props) => {

    const [, copyToClipboard] = useCopyToClipboard();
    const currentTab = "editor" as any
    return (
        <div
            className={
                clsx(
                    "bg-background/30 w-full h-[calc(100dvh-57px)] flex flex-col items-center justify-center relative z-1 lg:border-l border-neutral-800",
                    {
                        "max-lg:h-0 overflow-hidden": currentTab === "code",
                        "max-lg:h-full": currentTab === "preview",
                    }
                )
            }
        >
            <ListPages />
            <CopyIcon
                className="size-4 absolute top-14 right-5 text-neutral-500 hover:text-neutral-300 z-2 cursor-pointer"
                onClick={() => {
                    copyToClipboard(currentPageData?.html);
                    toast.success("HTML copied to clipboard!");
                }}
            />
            <Editor
                defaultLanguage="html"
                theme="vs-dark"
                loading={<Loading overlay={false} />}
                className="h-full absolute left-0 top-0 lg:min-w-[600px]"
                options={{
                    colorDecorators: true,
                    fontLigatures: true,
                    theme: "vs-dark",
                    minimap: { enabled: true },
                    scrollbar: {
                        horizontal: "hidden",
                    },
                    wordWrap: "on",
                    readOnly: !!isAiWorking,
                    readOnlyMessage: {
                        value:
                            // currentCommit
                            //   ? "You can't edit the code, as this is an old version of the project."
                            //   : 
                            "Wait for Shearchy to finish working...",
                        isTrusted: true,
                    },
                }}
                value={currentPageData?.html}
                onChange={(value) => {
                    const newValue = value ?? "";
                    setPages((prev) =>
                        prev.map((page) =>
                            page.path === currentPageData.path
                                ? { ...page, html: newValue }
                                : page
                        )
                    );
                }}
                onMount={(editor, monaco) => {
                    editorRef.current = editor;
                    monacoRef.current = monaco;
                }}
            />
        </div>
    )
}

export default EditorView;  