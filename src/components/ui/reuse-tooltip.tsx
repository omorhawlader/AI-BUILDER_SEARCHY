import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import React from 'react'

type Props = {
    children: React.ReactNode;
    tooltipText: string;
}

const ReuseTooltip = (props: Props) => {
  return (
    <Tooltip>
        <TooltipTrigger asChild>{props.children}</TooltipTrigger>
        <TooltipContent>{props.tooltipText}</TooltipContent>
    </Tooltip>
  )
}

export default ReuseTooltip;