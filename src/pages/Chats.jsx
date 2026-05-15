import React, { useEffect, useState } from "react";
import {
    collection,
    addDoc,
    query,
    where,
    getDocs,
    orderBy,
    onSnapshot
} from "firebase/firestore";

import { auth, db } from "../firebase";
import { serverTimestamp } from "firebase/firestore";

const Chats = () => {

    const [acceptedUsers, setAcceptedUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    // FETCH ACCEPTED CONNECTIONS
    useEffect(() => {

        const fetchConnections = async () => {

            const currentUser = auth.currentUser;

            const q = query(
                collection(db, "requests"),
                where("status", "==", "accepted")
            );

            const snap = await getDocs(q);

            const connections = snap.docs
                .map(doc => doc.data())
                .filter(req =>
                    req.senderId === currentUser.uid ||
                    req.receiverId === currentUser.uid
                );

            const uniqueUsers = [];
            const added = new Set();

            connections.forEach((req) => {

                const otherUserId =
                    req.senderId === currentUser.uid
                        ? req.receiverId
                        : req.senderId;

                if (!added.has(otherUserId)) {

                    added.add(otherUserId);
                    uniqueUsers.push(req);
                }
            });

            setAcceptedUsers(uniqueUsers);
        };
        fetchConnections();

    }, []);

    // FETCH MESSAGES
    useEffect(() => {

        if (!selectedUser) return;

        const currentUser = auth.currentUser;

        const chatId =
            currentUser.uid < selectedUser.userId
                ? `${currentUser.uid}_${selectedUser.userId}`
                : `${selectedUser.userId}_${currentUser.uid}`;

        const q = query(
            collection(db, "chats", chatId, "messages"),
            orderBy("createdAt", "asc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {

            const msgs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            setMessages(msgs);
        });

        return () => unsubscribe();

    }, [selectedUser]);

    // SEND MESSAGE
    const sendMessage = async () => {

        if (!message.trim()) return;

        const currentUser = auth.currentUser;

        const chatId =
            currentUser.uid < selectedUser.userId
                ? `${currentUser.uid}_${selectedUser.userId}`
                : `${selectedUser.userId}_${currentUser.uid}`;

        try {

            await addDoc(
                collection(db, "chats", chatId, "messages"),
                {
                    text: message,
                    senderId: currentUser.uid,
                    senderName: currentUser.displayName || "User",
                    createdAt: serverTimestamp()
                }
            );

            setMessage("");

        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="min-h-screen flex bg-gradient-to-br from-purple-50 via-white to-pink-50">

            {/* LEFT SIDEBAR */}
            <div className="w-1/3 border-r bg-white p-4">

                <h1 className="text-2xl font-bold text-purple-700 mb-6">
                    Chats
                </h1>

                <div className="space-y-3">

                    {acceptedUsers.map((req, index) => {

                        const currentUser = auth.currentUser;

                        const otherUser =
                            req.senderId === currentUser.uid
                                ? {
                                    userId: req.receiverId,
                                    name: req.receiverName
                                }
                                : {
                                    userId: req.senderId,
                                    name: req.senderName
                                };

                        return (
                            <div
                                key={index}
                                onClick={() => setSelectedUser(otherUser)}
                                className="p-4 rounded-xl bg-purple-100 hover:bg-purple-200 cursor-pointer transition"
                            >
                                <h2 className="font-bold text-gray-800">
                                    {otherUser.name}
                                </h2>
                            </div>
                        );
                    })}

                </div>
            </div>

            {/* CHAT AREA */}
            <div className="flex-1 flex flex-col">

                {selectedUser ? (
                    <>
                        {/* HEADER */}
                        <div className="p-4 border-b bg-white shadow-sm">
                            <h2 className="text-xl font-bold text-gray-800">
                                {selectedUser.name}
                            </h2>
                        </div>

                        {/* MESSAGES */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-3">

                            {messages.length === 0 && (
                                <p className="text-gray-400">
                                    No messages yet
                                </p>
                            )}

                            {messages.map((msg) => {
                                const isMine =
                                    msg.senderId === auth.currentUser.uid;

                                return (
                                    <div
                                        key={msg.id}
                                        className={`max-w-sm break-words px-4 py-2 rounded-2xl text-white ${isMine
                                            ? "bg-purple-600 ml-auto"
                                            : "bg-pink-500"
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                );
                            })}

                        </div>

                        {/* INPUT */}
                        <div className="p-4 bg-white border-t flex gap-3">

                            <input
                                type="text"
                                value={message}
                                onChange={(e) =>
                                    setMessage(e.target.value)
                                }
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        sendMessage();
                                    }
                                }}
                                placeholder="Type message..."
                                className="flex-1 border rounded-xl px-4 py-3 outline-none"
                            />

                            <button
                                onClick={sendMessage}
                                className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 rounded-xl"
                            >
                                Send
                            </button>

                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-400 text-xl">
                        Select a chat
                    </div>
                )}

            </div>
        </div>
    );
};

export default Chats;