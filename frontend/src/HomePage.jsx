// HomePage.jsx
export default function HomePage({ userData }) {
    return (
        <div>
            <h2>Welcome Home!</h2>
            <p>You are signed in as {userData.id_token_claims?.email}</p>
        </div>
    );
}
