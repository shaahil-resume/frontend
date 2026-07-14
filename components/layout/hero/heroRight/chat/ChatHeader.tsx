
export default function ChatHeader() {
    return (
        <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#2E8B57] animate-slow-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2E8B57]" />
            </span>

            <p className="font-jetbrains-mono text-sm text-neutral-500">
                resume-ai-service
                <span className="mx-1">·</span>
                listening on /chat
            </p>
        </div>

    )
}