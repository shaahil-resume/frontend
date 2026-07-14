import {stats} from "@/components/utils/data/ HeroStat";
export default function HeroStats() {
    const heroStats  = stats;

    return (
        <div className="lg:col-span-8 flex overflow-hidden rounded-2xl border border-[#E2DDD4] bg-white shadow-sm">
            {heroStats.map((hero, index) => {
                const Icon = hero.icon;

                return (
                    <div
                        key={hero.label}
                        className={`flex-1 py-3 text-center ${
                            index !== heroStats.length - 1
                                ? "border-r border-[#E2DDD4]"
                                : ""
                        }`}
                    >
                        <div className="mb-4 flex justify-center text-[#7C6AE6] text-lg md:text-xl lg:text-2xl">
                            <Icon />
                        </div>

                        <div className="md:text-2xl lg:text-3xl font-bold text-[#1A1814]">
                            {hero.value}
                        </div>

                        <div className="mt-2 text-xs font-jetbrains-mono tracking-widest text-[#A09990]">
                            {hero.label}
                        </div>
                    </div>
                );
            })}
        </div>
    )
}