import {HeroLeft} from "@/components/layout/hero/heroLeft/HeroLeft";
import HeroRight from "@/components/layout/hero/heroRight/HeroRight";
import {HeroProps} from "@/types/Hero";
import HeroStats from "@/components/layout/hero/heroCenter/HeroStats";

export default function Hero(props: HeroProps) {
    return (
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-8 lg:gap-12">
            <HeroLeft {...props} />
            <HeroRight />
            <HeroStats />
        </section>
    );
}