// App.jsx
import { useState } from "react";
import SignUpPage from "./SignUpPage";
import OtpPage from "./OtpPage";
import HomePage from "./HomePage";

export default function App() {
    const [stage, setStage] = useState("signup");
    const [continuationToken, setContinuationToken] = useState(null);
    const [userData, setUserData] = useState(null);

    if (stage === "signup") {
        return <SignUpPage onChallenge={(token) => { setContinuationToken(token); setStage("otp"); }} />;
    }
    if (stage === "otp") {
        return <OtpPage continuationToken={continuationToken} onSuccess={(data) => { setUserData(data); setStage("home"); }} />;
    }
    if (stage === "home") {
        return <HomePage userData={userData} />;
    }
}
