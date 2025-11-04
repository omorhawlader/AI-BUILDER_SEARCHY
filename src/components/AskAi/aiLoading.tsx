import Loading from "@/components/loading";
import { useState, useEffect } from "react";
import { useInterval } from "react-use";

const TEXTS = [
    "Designing something beautiful for you...",
    "Giving pixels a touch of perfection...",
    "AI is crafting your vision with care...",
    "Transforming ideas into stunning websites...",
    "Blending creativity with smart technology...",
    "Brewing a bit of digital magic...",
    "Composing clean code and smooth design...",
    "Bringing your imagination to life...",
    "Shaping pixels into something meaningful...",
    "Building your dream website step by step...",
    "Turning design ideas into reality...",
    "Creating a seamless digital experience...",
    "Polishing every detail for a perfect finish...",
    "Mixing art and logic in harmony...",
    "Setting the stage for something amazing...",
    "Your website is almost ready to shine...",
    "Balancing beauty and performance...",
    "Letting the code do its quiet magic...",
    "Preparing something modern and elegant...",
    "Crafting your masterpiece with precision..."
];

export const AiLoading = ({
    text,
    className,
}: {
    text?: string;
    className?: string;
}) => {
    const [selectedText, setSelectedText] = useState(
        text ?? TEXTS[0] // Start with first text to avoid hydration issues
    );

    // Set random text on client-side only to avoid hydration mismatch
    useEffect(() => {
        if (!text) {
            setSelectedText(TEXTS[Math.floor(Math.random() * TEXTS.length)]);
        }
    }, [text]);

    useInterval(() => {
        if (!text) {
            if (selectedText === TEXTS[TEXTS.length - 1]) {
                setSelectedText(TEXTS[0]);
            } else {
                setSelectedText(TEXTS[TEXTS.indexOf(selectedText) + 1]);
            }
        }
    }, 12000);
    return (
        <div className={`flex items-center justify-start gap-2 ${className}`}>
            <Loading overlay={false} className="size-5! opacity-50" />
            <p className="text-neutral-400 text-sm">
                <span className="inline-flex">
                    {selectedText.split("").map((char, index) => (
                        <span
                            key={index}
                            className="bg-linear-to-r from-neutral-100 to-neutral-300 bg-clip-text text-transparent animate-pulse"
                            style={{
                                animationDelay: `${index * 0.1}s`,
                                animationDuration: "1.3s",
                                animationIterationCount: "infinite",
                            }}
                        >
                            {char === " " ? "\u00A0" : char}
                        </span>
                    ))}
                </span>
            </p>
        </div>
    );
};
