import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
    doc,
    getDoc,
    addDoc,
    collection
} from "firebase/firestore";

import { useParams, useNavigate } from "react-router-dom";


const BookSession = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [teacher, setTeacher] = useState(null);

    const [skill, setSkill] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const today = new Date().toISOString().split("T")[0];
    useEffect(() => {

        const fetchTeacher = async () => {

            const snap = await getDoc(doc(db, "users", id));

            setTeacher(snap.data());
        };

        fetchTeacher();

    }, [id]);

    const bookSession = async () => {

        if (!skill || !date || !time) {
            alert("Please fill all fields");
            return;
        }
        if (date < today) {
            alert("Past dates are not allowed");
            return;
        }

        const currentUser = auth.currentUser;

        const studentSnap = await getDoc(
            doc(db, "users", currentUser.uid)
        );

        const student = studentSnap.data();

        try {
            await addDoc(collection(db, "sessions"), {

                studentId: currentUser.uid,
                studentName: student.name,

                teacherId: id,
                teacherName: teacher.name,

                skill,
                date,
                time,

                roomId: `skillsakhi-${Date.now()}`,

                status: "pending",

                createdAt: Date.now()
            });

            alert("Session Request Sent!");

            navigate("/my-sessions");

        } catch (err) {
            console.log(err);
        }
    };
    if (!teacher) return <p>Loading...</p>;

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 p-6">

            <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-lg">

                <h1 className="text-3xl font-bold text-purple-700 mb-2">
                    Book Session
                </h1>

                <p className="text-gray-500 mb-6">
                    with {teacher.name}
                </p>

                <div className="space-y-4">

                    <input
                        type="text"
                        placeholder="Skill Topic"
                        value={skill}
                        onChange={(e) => setSkill(e.target.value)}
                        className="w-full border p-3 rounded-xl"
                    />

                    <input
                        type="date"
                        value={date}
                        min={today}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full border p-3 rounded-xl"
                    />

                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full border p-3 rounded-xl"
                    />

                    <button
                        onClick={bookSession}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-bold"
                    >
                        Confirm Booking
                    </button>

                </div>

            </div>

        </div>
    );
};

export default BookSession;