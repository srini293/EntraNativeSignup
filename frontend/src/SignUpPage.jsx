// SignUpPage.jsx
import { useState } from "react";
import axios from "axios";

export default function SignUpPage({ onChallenge }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");

    const handleSubmit = async () => {
        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }
        const res = await axios.post("/signup/v1.0/start", { username, password });
        const token = res.data.continuation_token;
        const challengeRes = await axios.post("/signup/v1.0/challenge", { continuation_token: token });
        onChallenge(challengeRes.data.continuation_token);
    };

    return (
        <div>
            <h2>Sign Up</h2>
            <input type="email" placeholder="Email" value={username} onChange={e => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
            <input type="password" placeholder="Confirm Password" value={confirm} onChange={e => setConfirm(e.target.value)} />
            <button onClick={handleSubmit}>Submit</button>
        </div>
    );
}
