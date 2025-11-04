import { Crosshair } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
    
} from "@/components/ui/tooltip";
import { useAi } from "@/hooks/useAi";
import { useEditor } from "@/hooks/useEditor";

export const Selector = () => {
    const { globalEditorLoading } = useEditor();
    const { isEditableModeEnabled, setIsEditableModeEnabled, globalAiLoading,setSelectedElement } =
        useAi();

    return (
//         <Tooltip>
//   <TooltipTrigger>Hover</TooltipTrigger>
//   <TooltipContent>
//     <p>Add to library</p>
//   </TooltipContent>
// </Tooltip>
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    size="sm"
                    variant={isEditableModeEnabled ? "default" : "outline"}
                    onClick={() => {
                        setIsEditableModeEnabled?.(!isEditableModeEnabled);
                        setSelectedElement(null)
                    }}
                    disabled={globalAiLoading || globalEditorLoading}
                    className="rounded-lg!"
                >
                    <Crosshair className="size-3.5" />
                    Edit
                </Button>
            </TooltipTrigger>
            <TooltipContent >
                Select an element on the page to ask Searchy edit it directly.
            </TooltipContent>
        </Tooltip>
    );
};
