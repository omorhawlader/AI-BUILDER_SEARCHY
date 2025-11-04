import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"


const App = () => {
  return (
    <div className='flex justify-center items-center w-screen h-screen '>
     <ModeToggle />
     <Button className="ml-4">Button</Button>
    </div>
  )
}

export default App  