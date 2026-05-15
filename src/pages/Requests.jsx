import React, { useEffect, useState } from "react";
import {
    collection,
    getDocs,
    query,
    where,
    updateDoc,
    doc
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

import { auth, db } from "../firebase";

const Requests = () => {
    const [requests, setRequests] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        const currentUser = auth.currentUser;

        const q = query(
            collection(db, "requests"),
            where("receiverId", "==", currentUser.uid)
        );

        const snap = await getDocs(q);

        const data = [];

        const added = new Set();

        snap.docs.forEach((docSnap) => {

            const req = {
                id: docSnap.id,
                ...docSnap.data()
            };

            const uniqueKey =
                [req.senderId, req.receiverId]
                    .sort()
                    .join("_");

            if (!added.has(uniqueKey)) {

                added.add(uniqueKey);

                data.push(req);
            }
        });

        setRequests(data);
    };

    const acceptRequest = async (id) => {
        await updateDoc(doc(db, "requests", id), {
            status: "accepted"
        });

        fetchRequests();
    };

    const rejectRequest = async (id) => {
        await updateDoc(doc(db, "requests", id), {
            status: "rejected"
        });

        fetchRequests();
    };

    return (
        <div className="min-h-screen p-6 bg-gradient-to-br from-purple-50 via-white to-pink-50">

            <h1 className="text-3xl font-bold text-purple-700 mb-8">
                Connection Requests
            </h1>

            <div className="grid gap-4">

                {requests.map((req) => (
                    <div
                        key={req.id}
                        className="bg-white p-5 rounded-2xl shadow-md border"
                    >
                        <h2 className="text-xl font-bold text-gray-800">
                            {req.senderName}
                        </h2>

                        <p className="text-gray-500 mt-1">
                            Status: {req.status}
                        </p>

                        <div className="flex gap-3 mt-4">

                            {req.status === "accepted" ? (
                                <button
                                    onClick={() => navigate("/chats")}
                                    className="bg-purple-600 text-white px-5 py-2 rounded-xl"
                                >
                                    Open Chat
                                </button>
                            ) : req.status === "pending" ? (
                                <>
                                    <button
                                        onClick={() => acceptRequest(req.id)}
                                        className="bg-green-500 text-white px-4 py-2 rounded-xl"
                                    >
                                        Accept
                                    </button>

                                    <button
                                        onClick={() => rejectRequest(req.id)}
                                        className="bg-red-500 text-white px-4 py-2 rounded-xl"
                                    >
                                        Reject
                                    </button>
                                </>
                            ) : (
                                <p className="text-red-500 font-medium">
                                    Rejected
                                </p>
                            )}

                        </div>
                    </div>
                ))}
                {requests.length === 0 && (
                    <p className="text-gray-500">
                        No Requests
                    </p>
                )}

            </div>
        </div >
    );
};

export default Requests;