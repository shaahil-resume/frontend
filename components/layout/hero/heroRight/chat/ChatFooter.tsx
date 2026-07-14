import Button from "@/components/utils/Button";
import {FaArrowRight} from "react-icons/fa";


export default function ChatFooter() {
    const styles = {
        iconPlacement: "right",
        style:"font-jetbrains-mono text-sm text-[#6D5BD0]"
    }
    return <div className="ml-auto">
        <Button
            text="open full session"
            variant="none"
            href=""
            icon={FaArrowRight}
            customStyle={styles}
        />
    </div>;
}