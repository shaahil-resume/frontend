"use client";

import { useEffect, useState } from "react";
import { chatQuestions } from "@/components/utils/data/ChatQuestions";

const THINKING_TIME = 2500;
const TYPING_SPEED = 25;
const CHARS_PER_TICK = 2;
const PAUSE_AFTER_TYPING = 5000;

export default function ChatBody() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [displayedAnswer, setDisplayedAnswer] = useState("");
    const [isThinking, setIsThinking] = useState(true);

    const currentChat = chatQuestions[currentIndex];

    useEffect(() => {
        setDisplayedAnswer("");
        setIsThinking(true);

        let typingInterval:any;
        let nextQuestionTimeout:any;

        const thinkingTimer = setTimeout(() => {
            setIsThinking(false);
            console.log("After calling the timer"+isThinking);
            let charIndex = 0;

            typingInterval = setInterval(() => {
                charIndex += CHARS_PER_TICK;
                setDisplayedAnswer(
                    currentChat.answer.slice(0, charIndex)
                );

                if (charIndex >= currentChat.answer.length) {
                    clearInterval(typingInterval);

                    nextQuestionTimeout = setTimeout(() => {
                        setCurrentIndex((prev) =>
                            (prev + 1) % chatQuestions.length
                        );
                    }, PAUSE_AFTER_TYPING);
                }
            }, TYPING_SPEED);
        }, THINKING_TIME);

        return () => {
            clearTimeout(thinkingTimer);

            if (typingInterval) {
                clearInterval(typingInterval);
            }

            if (nextQuestionTimeout) {
                clearTimeout(nextQuestionTimeout);
            }
        };
    }, [currentIndex]);

    return (
        <div className="flex flex-1 flex-col gap-3 py-2 overflow-hidden">

            {/* Question */}
            <div className="py-2 text-[15px] leading-7 font-medium text-[#181425]">
                {currentChat.question}
            </div>

            {/* Thinking */}
            {isThinking && (
                <div className="flex gap-1 py-2">
                    <span
                        className="h-[6px] w-[6px] rounded-full bg-[#A8A4B8] animate-bounce"
                    />
                    <span
                        className="h-[6px] w-[6px] rounded-full bg-[#A8A4B8] animate-bounce"
                        style={{ animationDelay: "150ms" }}
                    />
                    <span
                        className="h-[6px] w-[6px] rounded-full bg-[#A8A4B8] animate-bounce"
                        style={{ animationDelay: "300ms" }}
                    />
                </div>
            )}

            {/* Answer */}
            <div className="pt-1 min-h-[110px] text-[15px] leading-7 text-[#6B6560]">
                {!isThinking && (
                    <>
                        {displayedAnswer}
                    </>
                )}
            </div>
        </div>
    );
}