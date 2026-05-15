import React, { useEffect, useState } from "react";
import {
    collection,
    getDocs,
    updateDoc,
    doc
} from "firebase/firestore";
import { db } from "../firebase";

const Admin = () => {

    const [reports, setReports] = useState([]);
    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {

        const snap = await getDocs(
            collection(db, "reports")
        );

        const data = snap.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        setReports(data);
    };

    // BAN USER
    const banUser = async (userId) => {

        await updateDoc(doc(db, "users", userId), {
            status: "banned"
        });

        alert("User banned");
    };

    // RESOLVE REPORT
    const resolveReport = async (reportId) => {

        await updateDoc(doc(db, "reports", reportId), {
            status: "resolved"
        });

        fetchReports();
    };

    return (
        <div className="min-h-screen p-6 bg-gradient-to-br from-red-50 via-white to-purple-50">

            <h1 className="text-4xl font-bold text-red-600 mb-8">
                {t("adminPortal")}
            </h1>

            <div className="grid gap-5">

                {reports.map((report) => (

                    <div
                        key={report.id}
                        className="bg-white p-6 rounded-2xl shadow-md border"
                    >

                        <h2 className="text-2xl font-bold text-gray-800">
                            {report.reportedUserName}
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Reason
                            <span className="font-semibold">
                                {" "} {report.reason}
                            </span>
                        </p>

                        <p className="mt-2 text-sm text-gray-500">
                            Reported By
                            {" "} {report.reportedByName}
                        </p>

                        <p className="mt-2 font-semibold">
                            Status
                            {" "}
                            <span className="text-red-500">
                                {report.status}
                            </span>
                        </p>

                        <div className="flex gap-3 mt-5">

                            <button
                                onClick={() =>
                                    banUser(report.reportedUserId)
                                }
                                className="bg-red-500 text-white px-5 py-2 rounded-xl"
                            >
                                Ban Users
                            </button>

                            <button
                                onClick={() =>
                                    resolveReport(report.id)
                                }
                                className="bg-green-500 text-white px-5 py-2 rounded-xl"
                            >
                                Resolve
                            </button>

                        </div>

                    </div>
                ))}

                {reports.length === 0 && (
                    <p>No Reports</p>
                )}

            </div>

        </div>
    );
};

export default Admin;