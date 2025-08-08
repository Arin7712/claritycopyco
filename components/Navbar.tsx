import Image from "next/image";
import React from "react";
import { navLinks } from "../constants";

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
  } from "@/components/ui/sheet"
import { AlignJustify } from "lucide-react";
  

const Navbar = () => {
  return (
    <div className="flex items-center justify-between py-4 px-6 lg:px-[3rem] border-b-[1px]">
      <div className="flex items-center gap-2">
        <Image src="/logo.webp" width={40} height={40} alt="logo" />
        <h1 className="font-bold text-2xl tracking-tighter">CLARITY.COPY</h1>
      </div>
      <div className="lg:block hidden">
        <ul className="flex items-center gap-6">
          {navLinks.map((link, index) => (
            <li
              className="text-sm hover:cursor-pointer hover:font-medium transition-all duration-300"
              key={index}
            >
              {link.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger>
          <AlignJustify/>
          </SheetTrigger>
          <SheetContent side="top" className="h-screen">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription>Navigation</SheetDescription>
            </SheetHeader>
            <div className="px-4">
                <ul className="flex flex-col gap-6">
                {
                    navLinks.map((link, index) => (
                        <li
                            className="text-xl hover:cursor-pointer hover:font-medium transition-all duration-300 border-b-[1px]"
                            key={index}
                        >
                            {link.name}
                        </li>
                    ))
                }
                </ul>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default Navbar;
