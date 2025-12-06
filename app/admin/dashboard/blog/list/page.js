'use client';
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/auth";
import { AiFillTruck} from "react-icons/ai"

export default function BlogList() {
    const { auth } = useAuth();

    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        loadBlocks();
    }, []);

    const loadBlocks = async () => {
        const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API}/blogs`);
        setBlogs(data);
    }

    const handleDelete = async (slug) => {
        try {
        const answer = window.confirm('Are You Sure!')
            if (answer) {
            const { data } = await axios.delete(
                `${process.env.NEXT_PUBLIC_API}/blog/${slug}`, {
                    headers : {
                        Authorization: auth?.token,

                    }
                }
            );
            toast.success(data.message)
            loadBlocks();
        }
        
            
        }catch (err) {
            console.log(err);
            toast.error('Something went wrong, Please try again!')
        }
    }

    return (
        <div className="container">
            <div className="row">
                <h1>Blogs List</h1>
            </div>

            <div className="row">
                <div className="col">
                    {blogs.map((blog) => (
                        <div key={blog._id}>
                            <div className="d-flex justify-content-between p-3 m-1 bg-light">
                            <Link href={`/admin/dashboard/blog/edit/${blog.slug}`}>
                                {blog.title}
                            </Link>
                            <AiFillTruck
                                className="text-danger pointer h2"
                                onClick={() => handleDelete(blog.slug)}
                            />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )

}

