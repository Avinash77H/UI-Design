import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Menu, X } from "lucide-react"

const navItem = [
  { lable: "Home", path: "#", children: [] },
  { lable: "Services", path: "#", children: [] },
  { lable: "Industry", path: "#", children: [] },
  { lable: "About Us", path: "#", children: [] },
]

const HambergurMenu = () => {
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger>
        <Menu className="text-primary" />
      </DrawerTrigger>
      {/* Content here */}
      <DrawerContent className={`service-theme rounded-none!`}>
        <DrawerHeader className="flex flex-row items-center justify-between p-4">
          <img src="/service-logo.svg" alt="nav-logo" className="h-5" />
          <X className="text-gray-500" />
        </DrawerHeader>
        <div className="mx-4">
          {navItem.map((item) => (
            <div className="group flex items-center gap-3 py-2 cursor-pointer">
              <span className="w-1 self-stretch bg-primary opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>
              <p className="py-1 text-lg font-medium">{item.lable}</p>
            </div>
          ))}
        </div>
        <DrawerFooter>
          <Button>Submit</Button>
          <DrawerClose render={<Button variant="outline" />}>
            Cancel
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default HambergurMenu
