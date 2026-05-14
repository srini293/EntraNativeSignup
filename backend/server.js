// server.js
require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");


const app = express();
app.use(bodyParser.json());

const BASE_URL = process.env.BASE_URL;
const CLIENT_ID = process.env.CLIENT_ID;

console.log("BASE_URL:", BASE_URL);
console.log("CLIENT_ID:", CLIENT_ID);

// Step 1: Sign up start
app.post("/signup/v1.0/start", async (req, res) => {
    const { username, password } = req.body;
    try {
        const response = await axios.post(`${BASE_URL}/signup/v1.0/start`, new URLSearchParams({
            client_id: CLIENT_ID,
            challenge_type: "oob password redirect",
            username,
            password
        }).toString(), {
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
        });
        res.json(response.data);
    } catch (err) {
        console.error("Error in /signup/v1.0/start:", err.response?.data || err.message);
        res.status(500).json({
            error: err.message,
            details: err.response?.data || "No additional details"
        });
    }

});

// Step 2: Challenge
app.post("/signup/v1.0/challenge", async (req, res) => {
    const { continuation_token } = req.body;
    try {
        const response = await axios.post(`${BASE_URL}/signup/v1.0/challenge`, new URLSearchParams({
            client_id: CLIENT_ID,
            challenge_type: "oob",
            continuation_token
        }).toString(), {
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
        });
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Step 3: Continue with OTP
app.post("/signup/v1.0/continue", async (req, res) => {
    const { continuation_token, otp } = req.body;
    try {
        const response = await axios.post(`${BASE_URL}/signup/v1.0/continue`, new URLSearchParams({
            client_id: CLIENT_ID,
            continuation_token,
            grant_type: "oob",
            oob: otp
        }).toString(), {
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
        });
        res.json(response.data);
    } catch (err) {
        console.error("Error in /signup/v1.0/continue:", err.response?.data || err.message);
        res.status(500).json({
            error: err.message,
            details: err.response?.data || "No additional details"
        });
    }

});

// Step 4: Final token exchange
app.post("/oauth2/v2.0/token", async (req, res) => {
    const { continuation_token } = req.body;
    try {
        const response = await axios.post(`${BASE_URL}/oauth2/v2.0/token`, new URLSearchParams({
            continuation_token,
            client_id: CLIENT_ID,
            grant_type: "continuation_token",
            scope: "openid profile email"
        }).toString(), {
            headers: { "Content-Type": "application/x-www-form-urlencoded" }
        });
        res.json(response.data);
        console.log("response data:", JSON.stringify(response.data, null, 2));
    } catch (err) {
        console.error("Error in /signup/v1.0/token:", err.response?.data || err.message);
        res.status(500).json({
            error: err.message,
            details: err.response?.data || "No additional details"
        });
    }

});

app.listen(4000, () => console.log("Server running on port 4000"));
