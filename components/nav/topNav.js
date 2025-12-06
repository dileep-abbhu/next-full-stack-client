"use client";
import Link from "next/link";
import {useAuth} from "@/context/auth";
import {useRouter} from "next/navigation";
import {
    AiFillLayout,
    AiOutlineLogin,
    AiOutlineUserAdd,
    AiOutlineDashboard,
    AiOutlineLogout
} from "react-icons/ai";

export default function TopNav() {
    const { auth, setAuth } = useAuth();
    const router = useRouter();

    const logout = () => {
        setAuth(null);
        localStorage.removeItem("auth");
        router.push("/login");
    }

    return (
    <nav className="nav shadow mb-3 p-3 bg-light border-bottom d-flex justify-content-around">
        <Link className="nav-link d-flex align-items-center" href="/">
        <AiFillLayout /> <span className="ms-1">Home</span></Link>
        {auth ?.token ? (
        <>
            <Link className="nav-link d-flex align-items-center" href={`${auth?.user?.role === 'admin' ? "/admin" : "/user"}`}>
            <AiOutlineDashboard /> <span className="ms-1">Dashboard</span></Link>
            <a className="nav-link pointer d-flex align-items-center" onClick={logout}>
            <AiOutlineLogout /> <span className="ms-1">Logout</span></a>
        </> 
        ) : ( 
        <>
            <Link className="nav-link d-flex align-items-center" href="/login">
            <AiOutlineLogin /> <span className="ms-1">Login</span></Link>
            <Link className="nav-link d-flex align-items-center" href="/register">
            <AiOutlineUserAdd /> <span className="ms-1">Register</span></Link>
        </>
        )}
        
    </nav>
    );
}