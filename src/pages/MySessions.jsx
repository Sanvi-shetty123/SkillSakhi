import React, { useEffect, useState } from "react";
import {
    collection,
    query,
    where,
    getDocs,
    updateDoc,
    doc,
    addDoc
} from "firebase/firestore";

import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";


const MySessions = () => {

    const [sessions, setSessions] = useState([]);
    const [selectedSession, setSelectedSession] = useState(null);

    const [rating, setRating] = useState(5);

    const [review, setReview] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchSessions();
    }, []);

    const fetchSessions = async () => {

        const currentUser = auth.currentUser;

        // TEACHER SESSIONS
        const teacherQuery = query(
            collection(db, "sessions"),
            where("teacherId", "==", currentUser.uid)
        );

        // STUDENT SESSIONS
        const studentQuery = query(
            collection(db, "sessions"),
            where("studentId", "==", currentUser.uid)
        );

        const teacherSnap = await getDocs(teacherQuery);

        const studentSnap = await getDocs(studentQuery);

        const teacherSessions = teacherSnap.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        const studentSessions = studentSnap.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        setSessions([
            ...teacherSessions,
            ...studentSessions
        ]);
    };

    const updateStatus = async (id, status) => {

        await updateDoc(doc(db, "sessions", id), {
            status
        });

        fetchSessions();
    };
    const submitReview = async () => {

        try {

            if (!review) {
                alert("Please write review");
                return;
            }

            await addDoc(collection(db, "reviews"), {

                teacherId: selectedSession.teacherId,
                teacherName: selectedSession.teacherName,

                studentId: auth.currentUser.uid,
                studentName: selectedSession.studentName,

                rating,
                review,

                createdAt: Date.now()
            });

            alert("Review submitted!");

            setSelectedSession(null);

            setReview("");

            setRating(5);

        } catch (err) {

            console.log(err);

            alert(err.message);
        }
    };


    return (
        <div className="min-h-screen p-6 bg-gradient-to-br from-purple-50 via-white to-pink-50">

            <h1 className="text-3xl font-bold text-purple-700 mb-8">
                Session Requests
            </h1>

            <div className="grid gap-4">

                {sessions.map((session) => (


                    <div
                        key={session.id}
                        className="bg-white p-5 rounded-2xl shadow-md"
                    >

                        <h2 className="text-xl font-bold">
                            {session.studentName}
                        </h2>

                        <p className="mt-2">
                            Skill: {session.skill}
                        </p>

                        <p>
                            Date: {session.date}
                        </p>

                        <p>
                            Time: {session.time}
                        </p>

                        <p className="mt-2 font-semibold">
                            Status: {session.status}
                        </p>
                        {session.status === "accepted" && (

                            <button
                                onClick={() =>
                                    navigate(`/video-call/${session.roomId}`)
                                }
                                className="bg-green-500 text-white px-4 py-2 rounded-xl"
                            >
                                Join Video Call
                            </button>

                        )}
                        <button
                            onClick={() => setSelectedSession(session)}
                            className="bg-yellow-500 text-white px-4 py-2 rounded-xl mt-3"
                        >
                            Give Review
                        </button>
                        {session.status === "pending" ? (

                            session.teacherId === auth.currentUser.uid ? (

                                <div className="flex gap-2 mt-4">

                                    {/* ACCEPT */}
                                    <button
                                        onClick={() => updateStatus(session.id, "accepted")}
                                        className="bg-green-500 text-white px-4 py-2 rounded-xl"
                                    >
                                        Accept
                                    </button>

                                    {/* REJECT */}
                                    <button
                                        onClick={() => updateStatus(session.id, "rejected")}
                                        className="bg-red-500 text-white px-4 py-2 rounded-xl"
                                    >
                                        Reject
                                    </button>

                                </div>

                            ) : (

                                <button
                                    disabled
                                    className="bg-gray-400 text-white px-4 py-2 rounded-xl mt-4"
                                >
                                    Pending Approval
                                </button>


                            )

                        ) : (

                            <p className="mt-4 font-semibold text-purple-600">
                                Status: {session.status}
                            </p>

                        )}

                    </div>
                ))}

            </div>
            {selectedSession && (

                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                    <div className="bg-white p-6 rounded-2xl w-full max-w-md">

                        <h2 className="text-2xl font-bold mb-4">
                            Rate Session
                        </h2>

                        {/* RATING */}
                        <select
                            value={rating}
                            onChange={(e) =>
                                setRating(Number(e.target.value))
                            }
                            className="w-full border p-3 rounded-xl mb-4"
                        >
                            <option value={5}>5 ⭐</option>
                            <option value={4}>4 ⭐</option>
                            <option value={3}>3 ⭐</option>
                            <option value={2}>2 ⭐</option>
                            <option value={1}>1 ⭐</option>
                        </select>

                        {/* REVIEW */}
                        <textarea
                            rows="4"
                            placeholder="Write your review..."
                            value={review}
                            onChange={(e) =>
                                setReview(e.target.value)
                            }
                            className="w-full border p-3 rounded-xl mb-4"
                        />

                        <div className="flex gap-3">

                            <button
                                onClick={submitReview}
                                className="flex-1 bg-purple-600 text-white py-3 rounded-xl"
                            >
                                Submit
                            </button>

                            <button
                                onClick={() =>
                                    setSelectedSession(null)
                                }
                                className="flex-1 bg-gray-300 py-3 rounded-xl"
                            >
                                Cancel
                            </button>

                        </div>

                    </div>

                </div>

            )}
        </div>
    );
};

export default MySessions;