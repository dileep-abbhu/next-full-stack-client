'use client';
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {useAuth} from "@/context/auth";

export default function RegisterPage() {
    // auth context
    const { setAuth } = useAuth();
    // state
    const [name, setName] = useState("Dileep");
    const [email, setEmail] = useState("abhidileep44@gmail.com");
    const [password, setPassword] = useState("Password@07");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API}/register`,
            {
                name,
                email,
                password,
            });
            localStorage.setItem("auth", JSON.stringify(data));
            setAuth(data);
            toast.success("Registration successful!");
            router.push("/");

            } catch (err) {
            console.log(err);
            const errorMsg = err?.response?.data?.error || err?.message || "Registration failed. Try again.";
            toast.error(errorMsg);
            } finally {
            setLoading(false);
            }
                }

    return (
        <div className="container">
          <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="row">
                <h2 className="mb-4">Register</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" className="form-control mb-3" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
                    <input type="email" className="form-control mb-3" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" className="form-control mb-3" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type="submit" className="btn btn-primary w-100" disabled={loading || !name || !email || !password}>{loading ? "Loading..." : "Submit"}</button>
                </form>
            </div>
          </div>
        </div>
    )
}