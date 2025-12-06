'use client';
import Link from "next/link";
import { useAuth } from "@/context/auth";

export default function AdminLayout({ children }) {
    const { auth } = useAuth();
    return (
        <>
        {auth?.token && auth?.user?.role === 'admin' ? 
        (
        <div className="container-fluid">
            <div className="row">
                <div className="col-lg-3">
                    <nav className="nav shadow p-3 bg-light border-bottom d-flex justify-content-around">
                        <Link className="nav-link" href="/admin/dashboard/blog/create">
                            Create Blog
                        </Link>
                    </nav>

                    <nav className="nav shadow p-3 bg-light border-bottom d-flex justify-content-around">
                        <Link className="nav-link" href="/admin/dashboard/blog/list">
                            Blog List
                        </Link>
                    </nav>
                </div>

                    
        
                <div className="col-lg-9">
                    {children}
                </div>
            </div>
        </div>
        ) : (
            <p className="d-flex justify-content-center align-items-center vh-100 text-danger fw-bold">
                Access denied. You do not have the necessary permissions to view this page.
            </p>
        )}
        </>
    );
}