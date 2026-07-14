"use client"
import { useState } from "react"
import ResumeButton from "@/components/layout/ResumeButton";

export default function NavBarMobileMenu() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="relative">
             <span className="px-1 py-1">
                  <button className="text-gray-600 text-xl" onClick={() => setIsOpen(!isOpen)}>
                ☰
            </button>
             </span>

            {isOpen && (
                <div className="absolute right-0 top-10 flex w-40 flex-col gap-1 rounded-xl border border-neutral-100 bg-white p-3 shadow-lg">
                    <a href="/portfolio-frontend/public" className="text-black font-jetbrains-mono rounded-md px-2 py-2 text-sm text-neutral-600 hover:bg-neutral-50">work</a>
                    <a href="/log" className="text-black font-jetbrains-mono rounded-md px-2 py-2 text-sm text-neutral-600 hover:bg-neutral-50">log</a>
                    <ResumeButton variant="primary" />
                </div>
            )}
        </div>
    )
}