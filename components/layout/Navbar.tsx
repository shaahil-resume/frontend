import NavBarMobileMenu from "@/components/layout/MobileLayout/NavBarMobileMenu";
import ResumeButton from '@/components/layout/ResumeButton'

type NavBarProps = {
    name: string
}
export default function NavBar({name}: NavBarProps) {
    return (

            <div className="flex items-center gap3  justify-between px-6 py-3">
                {/* LEFT GROUP */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-br from-[#6D5BD0] to-[#2D9CDB] text-xs font-bold text-white">
                        SA
                    </div>
                    <span className="font-spaceGro-tesk font-bold text-black">{name}</span>
                    {/* Desktop: dot + text */}
                    <span className="font-jetbrains-mono hidden sm:flex items-center gap-1.5 text-xs text-[#2E8B57] bg-[#2E8B57]/10 rounded-full px-2.5 py-1">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-[#2E8B57] animate-slow-ping "></span>
                        <span className="inline-flex h-2 w-2 rounded-full bg-[#2E8B57]"></span>
                      </span>
                      open to roles
                    </span>

                </div>

                {/* RIGHT GROUP */}
                <nav className="hidden md:flex items-center gap-6">
                    <a href="/portfolio-frontend/public" className ="font-jetbrains-mono text-sm text-neutral-500 hover:text-neutral-900 transition-colors">work</a>
                    <a href="/log" className="font-jetbrains-mono text-sm text-neutral-500 hover:text-neutral-900 transition-colors">log</a>
                    <ResumeButton variant="primary" iconPlacement="right" />
                </nav>
                <div className="md:hidden">
                    <NavBarMobileMenu />
                </div>
            </div>
    )
}