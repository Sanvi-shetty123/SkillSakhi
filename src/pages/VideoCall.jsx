import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { JitsiMeeting } from "@jitsi/react-sdk";

const VideoCall = () => {

    const { roomId } = useParams();

    const navigate = useNavigate();

    return (

        <div className="h-screen w-full">

            {/* TOP BAR */}
            <div className="bg-purple-600 text-white p-4 flex justify-between items-center">

                <h1 className="font-bold text-lg">
                    SkillSakhi Video Session
                </h1>

                <button
                    onClick={() => navigate("/my-sessions")}
                    className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold"
                >
                    Exit Call
                </button>

            </div>

            {/* JITSI MEETING */}
            <JitsiMeeting
                domain="meet.jit.si"
                roomName={roomId}
                configOverwrite={{
                    startWithAudioMuted: false,
                    startWithVideoMuted: false,
                }}
                userInfo={{
                    displayName: "SkillSakhi User"
                }}
                getIFrameRef={(iframeRef) => {
                    iframeRef.style.height = "90vh";
                    iframeRef.style.width = "100%";
                }}
            />

        </div>
    );
};

export default VideoCall;