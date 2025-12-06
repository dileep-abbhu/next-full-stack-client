'use client';
import { useAuth } from "@/context/auth";

export default function UserPage() {
    const { auth } = useAuth();
    return (
        <div className="container">
            <h1>User Page</h1>
            <pre>{JSON.stringify(auth, null, 4)}</pre>
        </div>
    )
}