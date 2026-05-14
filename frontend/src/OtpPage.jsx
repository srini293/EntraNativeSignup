// OtpPage.jsx
import { useState } from "react";
import axios from "axios";

export default function OtpPage({ continuationToken, onSuccess }) {
    const [otp, setOtp] = useState("");

    const handleSubmit = async () => {
        const res = await axios.post("/signup/v1.0/continue", {
            continuation_token: continuationToken,
            otp
        });
        const finalToken = res.data.continuation_token;
        const tokenRes = await axios.post("/oauth2/v2.0/token", { continuation_token: finalToken });
        onSuccess(tokenRes.data);
    };

    return (
        <div>
            <h2>Enter OTP</h2>
            <input type="text" placeholder="OTP" value={otp} onChange={e => setOtp(e.target.value)} />
            <button onClick={handleSubmit}>Verify</button>
        </div>
    );
}
