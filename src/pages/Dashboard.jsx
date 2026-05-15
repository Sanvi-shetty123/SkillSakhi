import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
    doc,
    getDoc,
    collection,
    getDocs,
    addDoc,
    Timestamp
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";





const Dashboard = () => {
    const [userData, setUserData] = useState(null);
    const [matches, setMatches] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();
    const handleLogout = async () => {

        try {

            await signOut(auth);

            navigate("/login");

        } catch (err) {

            console.log(err);

            alert("Logout failed");
        }
    };



    const [existingRequests, setExistingRequests] = useState([]);
    const [reviews, setReviews] = useState([]);
    useEffect(() => {
        const fetchData = async () => {

            try {

                const user = auth.currentUser;

                console.log("Current User:", user);

                if (!user) return;

                // FETCH CURRENT USER DATA
                const meSnap = await getDoc(doc(db, "users", user.uid));

                console.log("Firestore Doc:", meSnap.exists());

                if (!meSnap.exists()) {
                    console.log("User document not found");
                    return;
                }

                const me = meSnap.data();

                console.log("My Data:", me);

                setUserData(me);

                // FETCH ALL USERS
                const snap = await getDocs(collection(db, "users"));

                const allUsers = snap.docs.map((d) => d.data());

                console.log("All Users:", allUsers);

                // MATCHING LOGIC
                const matched = allUsers
                    .filter((u) => u.uid !== me.uid)
                    .map((u) => {

                        const matchingSkills =
                            u["skills-teach"]?.filter((skill) =>
                                me["skills-learn"]?.includes(skill)
                            ) || [];

                        return {
                            ...u,
                            matchScore: Math.round(
                                (matchingSkills.length /
                                    (me["skills-learn"]?.length || 1)) * 100
                            ),
                            matchingSkills
                        };
                    })
                    .filter((u) => u.matchScore > 0)
                    .sort((a, b) => b.matchScore - a.matchScore);

                setMatches(matched);

                // FETCH REQUESTS
                const requestSnap = await getDocs(collection(db, "requests"));

                const requestsData = requestSnap.docs.map(doc => doc.data());

                setExistingRequests(requestsData);
                const reviewSnap = await getDocs(collection(db, "reviews"));

                const reviewData = reviewSnap.docs.map(doc => doc.data());

                setReviews(reviewData);


            } catch (err) {
                console.log("Dashboard Error:", err);
            }
        };

        fetchData();
    }, []);
    const sendRequest = async (receiver) => {

        const currentUser = auth.currentUser;

        try {

            // CHECK EXISTING REQUESTS
            const snap = await getDocs(collection(db, "requests"));

            const alreadyExists = snap.docs.some((doc) => {

                const data = doc.data();

                return (
                    (
                        data.senderId === currentUser.uid &&
                        data.receiverId === receiver.uid
                    ) ||
                    (
                        data.senderId === receiver.uid &&
                        data.receiverId === currentUser.uid
                    )
                );
            });

            if (alreadyExists) {
                alert("Request already exists");
                return;
            }

            // CREATE NEW REQUEST
            await addDoc(collection(db, "requests"), {

                senderId: currentUser.uid,
                senderName: userData.name,

                receiverId: receiver.uid,
                receiverName: receiver.name,

                status: "pending",

                createdAt: Date.now()
            });

            alert("Request Sent!");
            fetchData();
        } catch (err) {
            console.log(err);
        }
    };
    const reportUser = async (reportedUser) => {

        const currentUser = auth.currentUser;

        const reason = prompt("Enter report reason");

        if (!reason) return;

        try {

            // CHECK DUPLICATE REPORT
            const snap = await getDocs(collection(db, "reports"));

            const alreadyReported = snap.docs.some((doc) => {

                const data = doc.data();

                return (
                    data.reportedBy === currentUser.uid &&
                    data.reportedUserId === reportedUser.uid
                );
            });

            if (alreadyReported) {
                alert("You already reported this user");
                return;
            }

            // ADD REPORT
            await addDoc(collection(db, "reports"), {

                reportedBy: currentUser.uid,
                reporterName: userData.name,

                reportedUserId: reportedUser.uid,
                reportedUserName: reportedUser.name,

                reason,

                status: "pending",

                createdAt: Date.now()
            });

            alert("User reported successfully");

        } catch (err) {
            console.log(err);
        }
    };
    if (!userData) return <p>Loading...</p>;

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 p-6">

            {/* HEADER */}
            <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-purple-700">
                        Welcome{userData?.name} 👋
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Find People
                    </p>
                </div>

                <div className="flex gap-3">

                    <button
                        onClick={() => navigate("/requests")}
                        className="bg-purple-600 text-white px-5 py-2 rounded-xl hover:bg-purple-700 transition"
                    >
                        Requests
                    </button>

                    <button
                        onClick={() => navigate("/my-sessions")}
                        className="bg-blue-500 text-white px-5 py-2 rounded-xl hover:bg-blue-600 transition"
                    >
                        My Sessions
                    </button>
                    <button
                        onClick={handleLogout}
                        className="bg-gray-700 text-white px-5 py-2 rounded-xl hover:bg-black transition"
                    >
                        Logout
                    </button>
                    {userData?.role === "admin" && (

                        <button
                            onClick={() => navigate("/admin")}
                            className="bg-red-500 text-white px-5 py-2 rounded-xl"
                        >
                            Admin
                        </button>

                    )}
                </div>

            </div>
            <input
                type="text"
                placeholder="Search Skills"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-96 mb-6 px-4 py-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {/* SECTION TITLE */}
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
                🔥 Skill Matches
            </h2>

            {/* MATCH GRID */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

                {matches
                    .filter((user) =>
                        user["skills-teach"]
                            ?.join(" ")
                            .toLowerCase()
                            .includes(search.toLowerCase())
                    )
                    .map((user, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 border border-gray-100"
                        >

                            {/* NAME */}
                            <h3 className="text-lg font-bold text-gray-800">
                                {user.name}
                            </h3>

                            {/* AVERAGE RATING */}
                            <p className="text-yellow-500 font-semibold mt-1">

                                ⭐ {

                                    (
                                        reviews
                                            .filter(r => r.teacherId === user.uid)
                                            .reduce((acc, curr) => acc + curr.rating, 0)

                                        /

                                        (
                                            reviews.filter(r => r.teacherId === user.uid).length || 1
                                        )

                                    ).toFixed(1)

                                }

                            </p>

                            {/* REVIEW COUNT */}
                            <p className="text-sm text-gray-500">

                                {
                                    reviews.filter(r => r.teacherId === user.uid).length
                                } Reviews

                            </p>

                            {/* TAG */}
                            <div className="flex items-center justify-between mt-1">

                                <p className="text-sm text-gray-500">
                                    {user.matchScore}% Match 🔥
                                </p>

                                {index === 0 && (
                                    <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full font-bold">
                                        Best Match
                                    </span>
                                )}

                            </div>

                            {/* SKILLS */}
                            <div className="mt-3">
                                <p className="text-sm font-semibold text-gray-700">
                                    Teaches:
                                </p>
                                <div className="mt-3">
                                    <p className="text-sm font-semibold text-gray-700">
                                        Matching Skills:
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {user.matchingSkills?.map((skill, i) => (
                                            <span
                                                key={i}
                                                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-1">
                                    {user["skills-teach"]?.map((skill, i) => (

                                        <span
                                            key={i}
                                            className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* LEARN */}
                            <div className="mt-3">
                                <p className="text-sm font-semibold text-gray-700">
                                    Wants To Learn:
                                </p>
                                <div className="flex flex-wrap gap-2 mt-1">
                                    {user["skills-learn"]?.map((skill, i) => (
                                        <span
                                            key={i}
                                            className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-medium"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-4">
                                <button
                                    onClick={() => reportUser(user)}
                                    className="text-red-500 text-sm font-semibold hover:underline"
                                >
                                    Report User
                                </button>
                            </div>
                            {/* BUTTON */}
                            <div className="flex gap-2 mt-5">

                                {/* ACCEPTED REQUEST */}
                                {existingRequests.some(
                                    (req) =>
                                        (
                                            req.senderId === auth.currentUser.uid &&
                                            req.receiverId === user.uid &&
                                            req.status === "accepted"
                                        ) ||
                                        (
                                            req.senderId === user.uid &&
                                            req.receiverId === auth.currentUser.uid &&
                                            req.status === "accepted"
                                        )
                                ) ? (
                                    <>
                                        {/* OPEN CHAT */}
                                        <button
                                            onClick={() => navigate("/chats")}
                                            className="flex-1 bg-green-500 text-white py-2 rounded-xl font-semibold"
                                        >
                                            Open Chat
                                        </button>

                                        {/* BOOK SESSION */}
                                        <button
                                            onClick={() =>
                                                navigate(`/book-session/${user.uid}`)
                                            }
                                            className="flex-1 bg-blue-500 text-white py-2 rounded-xl font-semibold"
                                        >
                                            Book Session
                                        </button>
                                    </>
                                ) : existingRequests.some(
                                    (req) =>
                                        (
                                            req.senderId === auth.currentUser.uid &&
                                            req.receiverId === user.uid
                                        ) ||
                                        (
                                            req.senderId === user.uid &&
                                            req.receiverId === auth.currentUser.uid
                                        )
                                ) ? (

                                    /* PENDING BUTTON */
                                    <button
                                        disabled
                                        className="w-full bg-gray-400 text-white py-2 rounded-xl font-semibold"
                                    >
                                        Pending
                                    </button>

                                ) : (

                                    <>
                                        {/* CONNECT */}
                                        <button
                                            onClick={() => sendRequest(user)}
                                            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-xl font-semibold"
                                        >
                                            Connect
                                        </button>

                                        {/* BOOK SESSION */}
                                        <button
                                            onClick={() =>
                                                navigate(`/book-session/${user.uid}`)
                                            }
                                            className="flex-1 bg-blue-500 text-white py-2 rounded-xl font-semibold"
                                        >
                                            Book Session
                                        </button>
                                    </>
                                )}

                            </div>
                        </div>
                    ))}

            </div>

            {/* EMPTY STATE */}
            {matches.length === 0 && (
                <div className="text-center mt-10 text-gray-500">
                    No Matches
                </div>
            )}

        </div>
    );
};

export default Dashboard;