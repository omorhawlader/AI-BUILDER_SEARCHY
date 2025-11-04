import BrandIcon from "@/components/custom_icons/BrandIcon"
// import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import ReuseTooltip from "@/components/ui/reuse-tooltip"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useEditor } from "@/hooks/useEditor"
import { cn } from "@/lib/utils"
import { ArrowUpRight, ChevronDown, Code, Eye, MonitorSmartphone, PanelLeft } from "lucide-react"

type props = {
  sidebarToggle: boolean; setSidebarToggle: React.Dispatch<React.SetStateAction<boolean>>;
  isPreviewing: boolean;
  setIsPreviewing: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header = (props: props) => {

  const {device,setDevice,pages,currentPage,setCurrentPage} = useEditor()

  console.log(currentPage,"current page")

  return (
    <header className="w-full h-16 bg-background/90 border-b border-neutral-200/10 flex items-center py-4 px-4 lg:px-6">
      {/* left side items  */}
     <div className="w-[470px]">
        <div className="flex gap-2 items-center">
          <BrandIcon />
          <div className="flex gap-2 items-center self-start cursor-pointer">
            <h1>wizbang-site-bot</h1>
            <ChevronDown className="size-4   text-neutral-400 group-hover:text-neutral-300 transition-all duration-200" />
          </div>
        </div>
     </div>
     {/* right side items  */}
     <div className="flex-1 pl-4 flex justify-between items-center">
      {/* left side  */}
        <div className="flex items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <PanelLeft onClick={() => props.setSidebarToggle(!props.sidebarToggle)} className="size-4 cursor-pointer hover:text-foreground/90 transition-colors duration-200 mr-5" />
            </TooltipTrigger>
            <TooltipContent>{props.sidebarToggle ? "Show Sidebar" : "Hide Sidebar"}</TooltipContent>
          </Tooltip>

          <div className="flex gap-2">
            <Button
              size={props.isPreviewing ? "default" : "icon-sm"}
              variant="secondary"
              className={cn(
                "cursor-pointer",
                props.isPreviewing && "bg-blue-600 hover:bg-blue-600/50"
              )}
              onClick={() => props.setIsPreviewing(true)}
            >
              <Eye className="w-4 h-4" />
              {props.isPreviewing && <span> Preview</span>}
            </Button>

            <Button
              size={!props.isPreviewing ? "default" : "icon-sm"}
              variant="secondary"
              className={cn(
                "cursor-pointer",
                !props.isPreviewing && "bg-blue-600 hover:bg-blue-600/50"
              )}
              onClick={() => props.setIsPreviewing(false)}
            >
              <Code className="w-4 h-4" />
              {!props.isPreviewing && <span> Code</span>}
            </Button>
          </div>
        </div>
        {/* middle */}
        <div className="w-80 border flex items-center justify-between rounded-full py-2 px-4">
          {/* <MonitorSmartphone className="size-4" /> */}
         {
            props.isPreviewing && <ReuseTooltip tooltipText={device === "desktop" ? "Mobile View":"Desktop View"}>
              <MonitorSmartphone className="size-4 cursor-pointer" onClick={()=> setDevice(device === "desktop"?"mobile":"desktop")} />
            </ReuseTooltip>
         }
          <Select value={currentPage} onValueChange={setCurrentPage}>
            <SelectTrigger className="border-none bg-none ring-0 focus:right-0 focus-visible:ring-0 dark:bg-transparent dark:hover:bg-transparent cursor-pointer">
              <SelectValue placeholder="" />
            </SelectTrigger>
            <SelectContent>
              {
                pages.map(page=>(
                  <SelectItem className="ring-0 focus:right-0 focus-visible:ring-0 dark:bg-transparent dark:hover:bg-transparent" value={page.path} key={page.path}>{page.path}</SelectItem>
                ))
              }
              {/* <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="system">System</SelectItem> */}
            </SelectContent>
          </Select>
          <ArrowUpRight className="size-4 cursor-pointer" />
        </div>
        {/* right  */}
        <div>
          <Button variant={"secondary"} className="bg-blue-600 hover:bg-blue-600/50 cursor-pointer">Publish</Button>
        {/* <ModeToggle /> */}
        </div>
       
     </div>


    </header>
  )
}

export default Header