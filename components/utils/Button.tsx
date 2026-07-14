import {ButtonProps} from "@/types/ButtonProps";
import Link from "next/link";

export default function Button({
                                   text,
                                   variant,
                                   icon,
                                   href,
                                   onClick,
                                   customStyle,
                               }: ButtonProps) {
    const Icon = icon;

    let styleType;
    if(variant == "primary") {
        styleType ="bg-[#181425] text-[#F7F4EE] font-semibold hover:bg-neutral-700 hover:shadow-sm";
    }else if(variant == "secondary") {
        styleType = "bg-white/60 border border-[#E7E1D8] text-[#181425] hover:bg-white hover:border-[#D6CFC5] hover:shadow-sm";
    }else{
        styleType = customStyle?.style;
    }

    const classes = `transition-colors cursor-pointer inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm duration-200 ${styleType}`;

    if(href){
        return linkFunction(href);
    }

    function linkFunction(href: string) {
        return (
            <Link href={href} className={classes}>
                {customStyle?.iconPlacement === "left" && Icon && (
                    <Icon className="text-base" />
                )}
                <span>{text}</span>
                {customStyle?.iconPlacement === "right" && Icon && (
                    <Icon className="text-base" />
                )}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={classes}>
            {customStyle?.iconPlacement === "left" && Icon && (
                <Icon className="text-base" />
            )}
            <span>{text}</span>
            {customStyle?.iconPlacement === "right" && Icon && (
                <Icon className="text-base" />
            )}
        </button>
    );
}