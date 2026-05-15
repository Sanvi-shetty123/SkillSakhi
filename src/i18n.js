import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {

    en: {
        translation: {

            welcome: "Welcome",
            login: "Login",
            signup: "Sign Up",
            email: "Email",
            password: "Password",
            forgotPassword: "Forgot Password?",
            dontHaveAccount: "Don't have an account? ",
            alreadyHaveAccount: "Already have an account? ",

            name: "Name",
            bio: "Bio",

            skillsTeach: "Skills to Teach",
            skillsLearn: "Skills to Learn",

            connect: "Connect",
            openChat: "Open Chat",
            bookSession: "Book Session",
            requests: "View Requests",
            mySessions: "My Sessions",
            admin: "Admin",

            searchSkills: "Search skills...",
            skillMatches: "Skill Matches",

            teaches: "Teaches",
            wantsLearn: "Wants to Learn",
            matchingSkills: "Matching Skills",

            reportUser: "Report User",

            pending: "Pending",
            accept: "Accept",
            reject: "Reject",

            noRequests: "No Requests",
            connectionRequests: "Connection Requests",

            sessionRequests: "Session Requests",

            skill: "Skill",
            date: "Date",
            time: "Time",
            status: "Status",

            confirmBooking: "Confirm Booking",

            reports: "Reports",
            banUser: "Ban User",
            active: "Active",
            banned: "Banned",

            noMatches: "No matches found yet. Keep learning and teaching!",
            createAccount: "Create Your Account",
            signupSubtitle: "Start your skill-sharing journey today.",
            alreadyHaveAccount: "Already have an account?"

        }
    },

    hi: {
        translation: {

            welcome: "स्वागत है",
            login: "लॉगिन",
            signup: "साइन अप",
            email: "ईमेल",
            password: "पासवर्ड",
            forgotPassword: "पासवर्ड भूल गए?",
            dontHaveAccount: "क्या आपका अकाउंट नहीं है? ",
            alreadyHaveAccount: "पहले से अकाउंट है? ",

            name: "नाम",
            bio: "बायो",

            skillsTeach: "सिखाने के कौशल",
            skillsLearn: "सीखने के कौशल",

            connect: "जुड़ें",
            openChat: "चैट खोलें",
            bookSession: "सेशन बुक करें",
            requests: "अनुरोध देखें",
            mySessions: "मेरे सेशन",
            admin: "एडमिन",

            searchSkills: "कौशल खोजें...",
            skillMatches: "कौशल मिलान",

            teaches: "सिखाता है",
            wantsLearn: "सीखना चाहता है",
            matchingSkills: "मिलते-जुलते कौशल",

            reportUser: "यूज़र रिपोर्ट करें",

            pending: "लंबित",
            accept: "स्वीकार करें",
            reject: "अस्वीकार करें",

            noRequests: "कोई अनुरोध नहीं",
            connectionRequests: "कनेक्शन अनुरोध",

            sessionRequests: "सेशन अनुरोध",

            skill: "कौशल",
            date: "तारीख",
            time: "समय",
            status: "स्थिति",

            confirmBooking: "बुकिंग पुष्टि करें",

            reports: "रिपोर्ट्स",
            banUser: "यूज़र बैन करें",
            active: "सक्रिय",
            banned: "प्रतिबंधित",

            noMatches: "कोई मिलान नहीं मिला। सीखते रहें!",
            createAccount: "अपना खाता बनाएं",
            signupSubtitle: "आज ही अपनी कौशल-साझा यात्रा शुरू करें।",
            alreadyHaveAccount: "क्या आपके पास पहले से खाता है?"
        }
    },

    kn: {
        translation: {

            welcome: "ಸ್ವಾಗತ",
            login: "ಲಾಗಿನ್",
            signup: "ಸೈನ್ ಅಪ್",
            email: "ಇಮೇಲ್",
            password: "ಪಾಸ್‌ವರ್ಡ್",
            forgotPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
            dontHaveAccount: "ಖಾತೆ ಇಲ್ಲವೇ? ",
            alreadyHaveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ? ",

            name: "ಹೆಸರು",
            bio: "ಬಯೋ",

            skillsTeach: "ಬೋಧಿಸುವ ಕೌಶಲ್ಯಗಳು",
            skillsLearn: "ಕಲಿಯುವ ಕೌಶಲ್ಯಗಳು",

            connect: "ಸಂಪರ್ಕಿಸಿ",
            openChat: "ಚಾಟ್ ತೆರೆಯಿರಿ",
            bookSession: "ಸೆಷನ್ ಬುಕ್ ಮಾಡಿ",
            requests: "ಅರ್ಜಿಗಳನ್ನು ನೋಡಿ",
            mySessions: "ನನ್ನ ಸೆಷನ್‌ಗಳು",
            admin: "ನಿರ್ವಾಹಕ",

            searchSkills: "ಕೌಶಲ್ಯ ಹುಡುಕಿ...",
            skillMatches: "ಕೌಶಲ್ಯ ಹೊಂದಾಣಿಕೆ",

            teaches: "ಬೋಧಿಸುತ್ತಾರೆ",
            wantsLearn: "ಕಲಿಯಲು ಬಯಸುತ್ತಾರೆ",
            matchingSkills: "ಹೊಂದುವ ಕೌಶಲ್ಯಗಳು",

            reportUser: "ಬಳಕೆದಾರರನ್ನು ವರದಿ ಮಾಡಿ",

            pending: "ಬಾಕಿ",
            accept: "ಸ್ವೀಕರಿಸಿ",
            reject: "ತಿರಸ್ಕರಿಸಿ",

            noRequests: "ಯಾವುದೇ ವಿನಂತಿಗಳಿಲ್ಲ",
            connectionRequests: "ಸಂಪರ್ಕ ವಿನಂತಿಗಳು",

            sessionRequests: "ಸೆಷನ್ ವಿನಂತಿಗಳು",

            skill: "ಕೌಶಲ್ಯ",
            date: "ದಿನಾಂಕ",
            time: "ಸಮಯ",
            status: "ಸ್ಥಿತಿ",

            confirmBooking: "ಬುಕಿಂಗ್ ದೃಢೀಕರಿಸಿ",

            reports: "ವರದಿಗಳು",
            banUser: "ಬಳಕೆದಾರರನ್ನು ನಿಷೇಧಿಸಿ",
            active: "ಸಕ್ರಿಯ",
            banned: "ನಿಷೇಧಿಸಲಾಗಿದೆ",

            noMatches: "ಯಾವುದೇ ಹೊಂದಾಣಿಕೆ ಸಿಗಲಿಲ್ಲ. ಕಲಿಯುತ್ತಿರಿ!",
            createAccount: "ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಿ",
            signupSubtitle: "ಇಂದು ನಿಮ್ಮ ಕೌಶಲ್ಯ ಹಂಚಿಕೆ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ.",
            alreadyHaveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೆ?"

        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: "en",
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;