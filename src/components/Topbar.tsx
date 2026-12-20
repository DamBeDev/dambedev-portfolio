import { NavLogo } from "@/components/NavLogo"
import { NavMenu } from "@/components/ui/NavMenu"

export const Topbar = () => {
  

  return (
    <header 
      className="
        flex 
        justify-between 
        items-center 
        px-4 
        py-6 
        bg-[#121212] 
        bg-opacity-80 
        backdrop-blur-xs 
        sticky 
        top-0 
        z-100 
        border-b-2 
        border-b-(--metallic-blue) 
        border-solid 
        shadow-md
      "
      >
      <NavLogo />
      <NavMenu />
    </header>
  )
}