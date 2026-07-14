export default function Background() {
    return (
        <div className="fixed inset-0 -z-10 bg-[#F7F5F0] overflow-hidden ">
            <div
                className="absolute top-0 left-0 w-[700px] h-[500px]"
                style={{
            /* Purple Layout*/
                background: `radial-gradient(
                        ellipse 700px 500px at 8% 0%,
                        rgba(109,91,208,0.10),
                        transparent 100%`,}}></div>
            <div
                className="absolute top-0 right-0 w-[900px] h-[1000px]"
                style={{
                    /* Blue Layout */
                    background:
                        "radial-gradient(\n" +
                        "    ellipse at center,\n" +
                        "    rgba(45,156,219,0.09),\n" +
                        "    transparent 70%\n" +
                        ")",
                }}
            />
        </div>
    );
}