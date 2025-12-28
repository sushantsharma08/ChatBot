import { useState, type KeyboardEvent, type ChangeEvent } from "react";
import axios from "axios";

interface ChatMessage {
    role: "user" | "bot";
    text: string;
}

interface ChatResponse {
    reply: string;
}

export default function Chat() {
    const [message, setMessage] = useState<string>("");
    const [chat, setChat] = useState<ChatMessage[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    const sendMessage = async () => {
        if (!message.trim()) return;

        // Add user message
        setChat([...chat, { role: "user", text: message }]);

        setLoading(true);

        try {
            const res = await axios.post<ChatResponse>("http://127.0.0.1:8000/chat", {
                message: message,
            });


            setChat((c) => [...c, { role: "bot", text: res.data.reply }]);
            setMessage("");
        } catch (err) {
            setChat((c) => [
                ...c,
                { role: "bot", text: "Error: Could not reach server." },
            ]);
        } finally {
            setLoading(false);

        }
    };

    const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") sendMessage();
        setMessage("");
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setMessage(e.target.value);
    };

    return (
        <div style={{ maxWidth: "1200px", margin: "20px auto", fontFamily: "sans-serif" }}>
            <h2>ChatBot 1.0</h2>
            <div
                style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                    overflowY: "auto",
                    marginBottom: "10px",
                }}
            >
                {/* {chat.map((c, idx) => (
                    <div key={idx} style={{ margin: "5px 0" }}>
                        <b>{c.role === "user" ? "You: " : "Bot: "}</b>
                            
                        {c.text}
                    </div>
                ))} */}
                <div
                    style={{
                        height: "600px",
                        padding: "10px",
                        overflowY: "auto",
                        marginBottom: "10px",
                        borderBottom: "1px solid #ccc",
                    }}>
                    {chat.map((c, idx) => (
                        <div
                            key={idx}
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: c.role === "user" ? "flex-end" : "flex-start",
                                margin: "8px 0"
                            }}
                        >
                            <b>{c.role === "user" ? "You" : "Bot"}</b>
                            <div
                                style={{
                                    maxWidth: "70%",
                                    padding: "10px 14px",
                                    borderRadius: "12px",
                                    border: "1px solid #ccc",
                                    textAlign: "left"
                                }}
                            >
                                <div>{c.text}</div>
                            </div>
                        </div>
                    ))}
                    {loading && <div>Bot is typing...</div>}

                </div>


                {/* Model Selection & Input */}
                <div 
                style={{textAlign: "center"}}>
                    <div>
                        <select>
                            <option value="gemma-3-4b">Gemma 3 4B</option>
                            <option value="Search Internet">Search Internet</option>
                        </select>
                    </div>

                    <input
                        type="text"
                        value={message}
                        onChange={handleChange}
                        onKeyDown={handleKeyPress}
                        placeholder="Type your message..."
                        style={{ width: "80%", padding: "8px" }}
                    />
                    <button onClick={sendMessage} style={{ padding: "8px 12px", marginLeft: "5px" }}>
                        Send
                    </button>
                </div>
            </div>




        </div>
    );
}
