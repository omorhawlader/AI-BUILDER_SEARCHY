
  type Props = {
  className?: string;     
  }

const BrandIcon = (props: Props) => {
  return (
    <div className={`h-6 w-6 rounded-[10px] bg-linear-to-tr from-[#FF6900] to-[#F6339A] flex items-center justify-center ${props?.className}`}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.99996 0.666672L7.77774 4.22223L11.3333 6.00001L7.77774 7.77778L5.99996 11.3333L4.22218 7.77778L0.666626 6.00001L4.22218 4.22223L5.99996 0.666672Z" fill="white" />
      </svg>

    </div>
  )
}

export default BrandIcon;