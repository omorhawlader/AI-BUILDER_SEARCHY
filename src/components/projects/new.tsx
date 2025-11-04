import EditorView from "@/components/editor";
import Header from "@/components/header";
import type { LivePreviewRef } from "@/components/live-preview";
import { Preview } from "@/components/preview";
import Sidebar from "@/components/sidebar";
import { useAi } from "@/hooks/useAi";
import { useEditor } from "@/hooks/useEditor";
import type { Page } from "@/types";
import { useEffect, useRef, useState } from "react";
import { editor } from "monaco-editor";
import { useCopyToClipboard, useLocalStorage, useMount } from "react-use";


interface appEditorType {
    projectId?: string,
    isNew: boolean
}

const AppEditor = ({projectId="omar",isNew = false}:appEditorType) => {
  const {
    project,
    setPages,
    files,
    currentPageData,
    currentTab,
    hasUnsavedChanges,
    saveChanges,
    pages,
  } = useEditor(projectId);
  const livePreviewRef = useRef<LivePreviewRef>(null);
  const { isAiWorking } = useAi(undefined, livePreviewRef);
  
  const [showSavePopup, setShowSavePopup] = useState(false);
  const [pagesStorage, , removePagesStorage] = useLocalStorage<Page[]>("pages");

  const monacoRef = useRef<any>(null);
  const editor = useRef<HTMLDivElement>(null);
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  useMount(() => {
    if (isNew && pagesStorage) {
      setPages(pagesStorage);
      removePagesStorage();
    }
  });

  useEffect(() => {
    if (hasUnsavedChanges && !isAiWorking && project?.space_id) {
      setShowSavePopup(true);
    } else {
      setShowSavePopup(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasUnsavedChanges, isAiWorking]);


    // -----------------------------------------------------------
    const [sidebarToggle,setSidebarToggle] = useState(false)
    const [isPreviewing,setIsPreviewing] = useState(true)

  return (
    <section className="h-dvh w-full bg-background flex flex-col">
        <Header sidebarToggle={sidebarToggle} setSidebarToggle={setSidebarToggle} setIsPreviewing={setIsPreviewing} isPreviewing={isPreviewing} />
      <main className="bg-background flex-1 max-lg:flex-col flex w-full relative h-full overflow-hidden">
            <Sidebar isNew={isNew} project={projectId} sidebarToggle={sidebarToggle} />
            {
              isPreviewing ? (
            <Preview ref={livePreviewRef} isNew={isNew}  />
              ) : (
                <EditorView currentPageData={currentPageData} setPages={setPages} isAiWorking={isAiWorking} editorRef={editorRef} monacoRef={monacoRef} />
              )
            }

        </main>

    </section>
  )
}

export default AppEditor;