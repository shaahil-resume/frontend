"use client"

import {FiDownload} from "react-icons/fi";
import Button from "@/components/utils/Button";

interface ResumeButtonProps {
    variant: "primary" | "secondary";
    iconPlacement: "left" | "right";
}

export default function ResumeButton({ variant,iconPlacement }: ResumeButtonProps) {
    const styles = {
        iconPlacement: iconPlacement,
    }
    async function handleClick() {
        const response = await fetch("http://localhost:3002/api/profile/getResumePdf")
        const data = await response.json()
        window.open(data, "_blank")
    }
    return (
        <Button
            text="resume.pdf"
            variant={variant}
            icon={FiDownload}
            onClick={handleClick}
            customStyle={styles}
        />
    )
}