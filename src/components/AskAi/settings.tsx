
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { PROVIDERS, MODELS } from "@/lib/providers";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useMemo, useState, useEffect } from "react";
import { useUpdateEffect } from "react-use";
import { Brain, CheckCheck, ChevronDown } from "lucide-react";
import { useAi } from "@/hooks/useAi";

export function Settings({
    open,
    onClose,
    error,
    isFollowUp = false,
}: {
    open: boolean;
    error?: string;
    isFollowUp?: boolean;
    onClose: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    const {
        model,
        provider,
        setProvider,
        setModel,
        selectedModel,
        globalAiLoading,
    } = useAi();


    const formattedModels = useMemo(() => {
        const lists: ((typeof MODELS)[0] | { isCategory: true; name: string })[] =
            [];
        const keys = new Set<string>();
        MODELS.forEach((model) => {
            if (!keys.has(model.companyName)) {
                lists.push({
                    isCategory: true,
                    name: model.companyName,
                    //   logo: model.logo,
                });
                keys.add(model.companyName);
            }
            lists.push(model);
        });
        return lists;
    }, [MODELS]);

    return (
        <Select defaultValue={model} value={model || MODELS[5].name} onValueChange={setModel}>
            <SelectTrigger className="rounded-lg! [&>svg]:hidden w-full  text-foreground justify-start bg-transparent! hover:bg-blue-100/50! border-none" >
                <SelectValue placeholder="Select a model" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {formattedModels.map((item: any) => {
                        if ("isCategory" in item) {
                            return (
                                <SelectLabel
                                    key={item.name}
                                    className="flex items-center gap-1"
                                >
                                    {item.name}
                                </SelectLabel>
                            );
                        }
                        const {
                            value,
                            label,
                            isNew = false,
                            isThinker = false,
                        } = item;
                        return (
                            <SelectItem
                                key={value}
                                value={value}
                                className=""
                                disabled={isThinker && isFollowUp}
                            >
                                {label}
                                {isNew && (
                                    <span className="text-xs bg-linear-to-br from-sky-400 to-sky-600 text-white rounded-full px-1.5 py-0.5">
                                        New
                                    </span>
                                )}
                            </SelectItem>
                        );
                    })}
                </SelectGroup>
            </SelectContent>
        </Select>
        // <Popover open={open} onOpenChange={onClose}>
        //     <PopoverTrigger asChild>
        //         <Button
        //             variant={open ? "default" : "outline"}
        //             className="!rounded-md"
        //             disabled={globalAiLoading}
        //             size="xs"
        //         >
        //             <ChevronDown className="size-3.5" />
        //         </Button>
        //     </PopoverTrigger>
        //     <PopoverContent
        //         className="!rounded-2xl p-0 !w-96 overflow-hidden !bg-neutral-900"
        //         align="center"
        //     >
        //         <header className="flex items-center justify-center text-sm px-4 py-3 border-b gap-2 bg-neutral-950 border-neutral-800 font-semibold text-neutral-200">
        //             Customize Settings
        //         </header>
        //         <main className="px-4 pt-5 pb-6 space-y-5">
        //             {error !== "" && (
        //                 <p className="text-red-500 text-sm font-medium mb-2 flex items-center justify-between bg-red-500/10 p-2 rounded-md">
        //                     {error}
        //                 </p>
        //             )}
        //             <label className="block">
        //                 <p className="text-neutral-300 text-sm mb-2.5">Choose a model</p>

        //             </label>
        //         </main>
        //     </PopoverContent>
        // </Popover>
    );
}
