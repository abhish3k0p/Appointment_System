"use client";

import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export default function ChatBot() {
    const router = useRouter();

    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<string[]>([
        "AI: Hello! Describe your symptoms and I’ll help you find the right doctor 👋",
    ]);
    const [isRedirecting, setIsRedirecting] = useState(false);
    const [pendingSpeciality, setPendingSpeciality] = useState<string | null>(null);

    const chatEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const text = input.toLowerCase();
        const userMsg = `You: ${input}`;

        setMessages((prev) => [...prev, userMsg, "AI: typing..."]);
        setInput("");

        // handle typed YES / NO if pending
        if (pendingSpeciality) {
            if (text.includes("yes")) {
                localStorage.setItem("ai_speciality", pendingSpeciality);

                setMessages((prev) => [
                    ...prev,
                    "AI: Great! Redirecting you to booking page..."
                ]);

                setIsRedirecting(true);

                setTimeout(() => {
                    router.push("/patient/book");
                }, 1500);

                setPendingSpeciality(null);
                return;
            }

            if (text.includes("no")) {
                setMessages((prev) => [
                    ...prev,
                    "AI: No problem! Let me know if you need anything else."
                ]);

                setPendingSpeciality(null);
                return;
            }
        }

        let reply = "";
let speciality: string | null = null;

        if (text.includes("chest") || text.includes("heart")) {
  reply = "AI: You may need a Cardiologist. Do you want me to find doctors?";
  speciality = "Cardiology";
} else if (text.includes("fever") || text.includes("cold")) {
  reply = "AI: You should consult a General Physician. Should I show doctors?";
  speciality = "General";
} else if (text.includes("skin") || text.includes("rash")) {
  reply = "AI: A Dermatologist would be suitable. Do you want me to proceed?";
  speciality = "Dermatology";
} else if (text.includes("headache")) {
  reply = "AI: You may need a Neurologist. Should I find doctors for you?";
  speciality = "Neurology";
} else if (
  text.includes("tooth") ||
  text.includes("teeth") ||
  text.includes("dental")
) {
  reply = "AI: You should consult a Dentist. Do you want me to find doctors?";
  speciality = "Dental";
} else {
  reply = "AI: Could you describe your symptoms in more detail?";
}

        setTimeout(() => {
            setMessages((prev) => {
                const updated = [...prev];
                updated[updated.length - 1] = reply;
                return updated;
            });

            if (speciality) {
  setPendingSpeciality(speciality);
}
        }, 1000);
    };

    const handleChoice = (choice: "yes" | "no") => {
        if (!pendingSpeciality) return;

        if (choice === "yes") {
            localStorage.setItem("ai_speciality", pendingSpeciality);

            setMessages((prev) => [
                ...prev,
                "You: Yes",
                "AI: Great! Redirecting you to booking page...",
            ]);

            setIsRedirecting(true);

            setTimeout(() => {
                router.push("/patient/book");
            }, 1500);
        } else {
            setMessages((prev) => [
                ...prev,
                "AI: No problem! Let me know if you need anything else."
            ]);
        }

        setPendingSpeciality(null);
    };

    return (
        <>
            {/* Floating Button */}
            <div
                onClick={() => setOpen(!open)}
                className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-lg cursor-pointer transition"
            >
                🤖
            </div>

            {/* Chat Box */}
            {open && (
                <div className="fixed bottom-24 right-6 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl p-4">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-3">
                        <div className="font-semibold text-blue-600">AI Assistant</div>
                        <button onClick={() => setOpen(false)}>✕</button>
                    </div>

                    {/* Messages */}
                    <div className="h-56 overflow-y-auto mb-3 space-y-2 pr-1">
                        {messages.map((msg, i) => {
                            const isUser = msg.startsWith("You:");

                            return (
                                <div
                                    key={i}
                                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`px-3 py-2 rounded-lg max-w-[75%] text-sm ${isUser
                                            ? "bg-blue-600 text-white font-semibold"
                                            : "bg-gray-100 text-gray-800"
                                            }`}
                                    >
                                        {msg.replace("You: ", "").replace("AI: ", "")}
                                    </div>
                                </div>
                            );
                        })}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Yes / No Buttons */}
                    {pendingSpeciality && (
                        <div className="flex gap-2 mb-2">
                            <button
                                onClick={() => handleChoice("yes")}
                                className="flex-1 bg-green-600 text-white py-1 rounded hover:bg-green-700"
                            >
                                Yes
                            </button>
                            <button
                                onClick={() => handleChoice("no")}
                                className="flex-1 bg-gray-300 text-black py-1 rounded hover:bg-gray-400"
                            >
                                No
                            </button>
                        </div>
                    )}

                    {/* Spinner */}
                    {isRedirecting && (
                        <div className="flex items-center gap-2 text-sm text-blue-600 mb-2">
                            <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            <span>Processing...</span>
                        </div>
                    )}

                    {/* Input */}
                    <div className="flex gap-2">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={!!pendingSpeciality}  // ✅ ADD HERE
                            className="flex-1 border rounded-lg px-2 py-1 text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="Describe symptoms..."
                        />
                        <button
                            onClick={handleSend}
                            className="bg-blue-600 text-white px-3 rounded-lg text-sm"
                        >
                            Send
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}