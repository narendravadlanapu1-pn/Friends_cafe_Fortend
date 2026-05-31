import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

function Chatbot() {

    const [isOpen, setIsOpen]             = useState(false);
    const [input, setInput]               = useState("");
    const [menu, setMenu]                 = useState([]);
    const [waitingPhone, setWaitingPhone] = useState(false);
    const [waitingCallPhone, setWaitingCallPhone] = useState(false); // ← NEW
    const [calling, setCalling]           = useState(false);         // ← NEW

    const [messages, setMessages] = useState([
        { from: "bot", text: "Hey! 👋 Welcome to Friends Cafe AI_Assistant! How can I help you?" }
    ]);

    const navigate = useNavigate();

    // ── Fetch Menu from DB ──
    useEffect(() => {
        fetch("https://friends-cafe-backend-1.onrender.com/fooditems")
            .then((res) => res.json())
            .then((data) => setMenu(data))
            .catch((err) => console.log("Menu error:", err));
    }, []);

    // ── Start Phone Call ──
    const startCall = async (phone) => {

        setCalling(true);

        setMessages((prev) => [
            ...prev,
            { from: "bot", text: "📞 Connecting your call... please wait!" }
        ]);

        try {

            const res = await fetch("https://friends-cafe-backend-1.onrender.com/vapi/call", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ customerPhone: phone }),
            });

            const data = await res.json();
            console.log("Call API response: " , data);

            if (res.ok) {
                setMessages((prev) => [
                    ...prev,
                    { from: "bot", text: "Call started! Your phone will ring shortly. Our AI assistant will speak with you ☕" }
                ]);
            } else {
                setMessages((prev) => [
                    ...prev,
                    { from: "bot", text: "❌ Could not connect the call. Please try again!" }
                ]);
            }

        } catch (err) {

            setMessages((prev) => [
                ...prev,
                { from: "bot", text: "❌ Server error. Please try again!" }
            ]);

        } finally {

            setCalling(false);

        }

    };

    // ── Send Message ──
    const handleSend = async (quickText) => {

        const userText = quickText || input.trim();
        if (!userText) return;

        setMessages((prev) => [
            ...prev,
            { from: "user", text: userText }
        ]);

        setInput("");

        // ── Waiting for call phone number ──
        if (waitingCallPhone) {

            const phone = userText.replace(/\s/g, "");

            if (/^[6-9]\d{9}$/.test(phone)) {

                setWaitingCallPhone(false);
                await startCall(`+91${phone}`);
                return;

            } else {

                setMessages((prev) => [
                    ...prev,
                    { from: "bot", text: "Please enter a valid 10-digit phone number 📱" }
                ]);
                return;

            }

        }

        const reply = await getReply(userText);
        setMessages((prev) => [...prev, reply]);

    };

    // ── Bot Reply Logic ──
    const getReply = async (userText) => {

        const msg = userText.toLowerCase();

        // ── Waiting for order phone number ──
        if (waitingPhone) {

            const phone = msg.replace(/\s/g, "");

            if (/^[6-9]\d{9}$/.test(phone)) {

                setWaitingPhone(false);

                const orders = await fetch(`https://friends-cafe-backend.onrender.com/orders/phone/${phone}`)
                    .then((res) => res.json())
                    .catch(() => []);

                if (orders.length === 0) {
                    return {
                        from: "bot",
                        text: "No orders found for this number 😕"
                    };
                }

                return { from: "bot", type: "orders", orders };

            }

            return {
                from: "bot",
                text: "Please enter a valid 10-digit phone number 📱"
            };

        }

        // ── Greeting ──
        if (
            msg.includes("hi")    ||
            msg.includes("hello") ||
            msg.includes("hloo")  ||
            msg.includes("hey")   ||
            msg.includes("good morning")
        ) {
            return {
                from: "bot",
                text: "Hey there! 👋 How can I help you today?"
            };
        }

        // ── Menu ──
        if (
            msg.includes("menu")  ||
            msg.includes("food")  ||
            msg.includes("items") ||
            msg.includes("show")
        ) {
            if (menu.length === 0) {
                return {
                    from: "bot",
                    text: "Menu is loading, please try again 🙏"
                };
            }
            return { from: "bot", type: "menu" };
        }

        // ── Orders ──
        if (
            msg.includes("order") ||
            msg.includes("track") ||
            msg.includes("my order")
        ) {
            setWaitingPhone(true);
            return {
                from: "bot",
                text: "Please enter your 10-digit phone number 📦"
            };
        }

        // ── Phone Call ──
        if (
            msg.includes("call")  ||
            msg.includes("phone") ||
            msg.includes("speak") ||
            msg.includes("talk")
        ) {
            setWaitingCallPhone(true);
            return {
                from: "bot",
                text: "Sure! Please enter your 10-digit phone number and we will call you 📞"
            };
        }

        // ── Timings ──
        if (
            msg.includes("time")   ||
            msg.includes("open")   ||
            msg.includes("timing") ||
            msg.includes("hours")
        ) {
            return {
                from: "bot",
                text: "We are open 8:00 AM – 10:00 PM every day! ☕"
            };
        }

        // ── Location ──
        if (
            msg.includes("location") ||
            msg.includes("address")  ||
            msg.includes("where")
        ) {
            return {
                from: "bot",
                text: "We are at Palvoncha near petrol bunk 📍"
            };
        }

        // ── Wi-Fi ──
        if (msg.includes("wifi") || msg.includes("wi-fi")) {
            return {
                from: "bot",
                text: "Yes! Free Wi-Fi available. Ask staff for the password 📶"
            };
        }

        // ── Delivery ──
        if (msg.includes("delivery") || msg.includes("deliver")) {
            return {
                from: "bot",
                text: "Yes! We deliver in 30–45 minutes 🛵"
            };
        }

        // ── Payment ──
        if (
            msg.includes("payment") ||
            msg.includes("pay")     ||
            msg.includes("cash")    ||
            msg.includes("upi")
        ) {
            return {
                from: "bot",
                text: "We accept Cash, UPI and Cards 💳"
            };
        }

        // ── Thanks ──
        if (msg.includes("thank") || msg.includes("thanks")) {
            return {
                from: "bot",
                text: "You're welcome! 😊 Enjoy your visit ☕"
            };
        }

        // ── Default ──
        return {
            from: "bot",
            text: "I didn't get that 😅 Try: menu, orders, call, timings, location, wifi, delivery or payment!"
        };

    };

    return (

        <>

            {/* ── Toggle Button ── */}
            <button
                className="chat-toggle"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? "✕" : "💬"}
            </button>

            {/* ── Chat Window ── */}
            {isOpen && (

                <div className="chat-window">

                    {/* Header */}
                    <div className="chat-header">

                        <span>☕ Friends Cafe Bot</span>

                        {/* ── Call Button in Header ── */}
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>

                            <button
                                className="chat-call-btn"
                                onClick={() => {
                                    setWaitingCallPhone(true);
                                    setMessages((prev) => [
                                        ...prev,
                                        { from: "bot", text: "Please enter your 10-digit phone number and we will call you 📞" }
                                    ]);
                                }}
                                disabled={calling}
                                title="Request a call"
                            >
                                {calling ? "⏳" : "📞"}
                            </button>

                            <button onClick={() => setIsOpen(false)}>✕</button>

                        </div>

                    </div>

                    {/* Messages */}
                    <div className="chat-messages">

                        {messages.map((msg, i) => (

                            <div
                                key={i}
                                className={
                                    msg.from === "user"
                                        ? "msg-user"
                                        : "msg-bot"
                                }
                            >

                                {/* Menu Card */}
                                {msg.type === "menu" && (
                                    <div className="menu-card">
                                        <p className="menu-card__title">
                                            Our Menu 🍽
                                        </p>
                                        {menu.map((item, j) => (
                                            <div
                                                key={j}
                                                className="menu-card__item"
                                            >
                                                <span>{item.name}</span>
                                                <span>₹{item.price}</span>
                                            </div>
                                        ))}
                                        <button
                                            className="menu-card__btn"
                                            onClick={() => {
                                                setIsOpen(false);
                                                navigate("/menu");
                                            }}
                                        >
                                            Order Now 🛒
                                        </button>
                                    </div>
                                )}

                                {/* Orders Card */}
                                {msg.type === "orders" && (
                                    <div className="orders-card">
                                        <p className="orders-card__title">
                                            Your Orders 📦
                                        </p>
                                        {msg.orders.map((order, j) => (
                                            <div
                                                key={j}
                                                className="order-item"
                                            >
                                                <p><b>Name:</b> {order.customerName}</p>
                                                <p><b>Items:</b> {order.items.map((item) => item.name).join(", ")}</p>
                                                <p><b>Status:</b> {order.status || "Pending"}</p>
                                                <p><b>Total:</b> ₹{order.totalPrice}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Normal Text */}
                                {!msg.type && (
                                    <p className="msg-text">{msg.text}</p>
                                )}

                            </div>

                        ))}

                    </div>
                  

                    {/* Input Box */}
                    <div className="chat-input-wrap">

                        <input
                            type="text"
                            placeholder={
                                waitingPhone || waitingCallPhone
                                    ? "Enter phone number..."
                                    : "Type a message..."
                            }
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === "Enter" && handleSend()
                            }
                            className="chat-input"
                        />

                        <button
                            className="chat-send-btn"
                            onClick={() => handleSend()}
                        >
                            Send
                        </button>

                    </div>

                </div>

            )}

        </>

    );

}

export default Chatbot;