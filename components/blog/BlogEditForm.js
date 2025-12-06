'use client';
import axios from "axios";
import { useAuth } from "@/context/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function BlogEditForm({ blog }) {
    const { auth } = useAuth();
    const [title, setTitle] = useState(blog.title);
    const [content, setContent] = useState(blog.content);
    const [category, setCategory] = useState(blog.category);
    const [image, setImage] = useState(null);

    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("content", content);
            formData.append("category", category);
            if (image) formData.append("image", image);
            
            const { data } = await axios.put(
                `${process.env.NEXT_PUBLIC_API}/blog/${blog.slug}`, 
                formData,
                {
                    headers: {
                        Authorization: `${auth.token}`,
                    },
                }
            );
            toast.success("Blog updated successfully!");
            router.push("/admin");

            } catch (error) {
                console.log(error);
                toast.error("An error occurred while submitting the form.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" className="form-control mb-3" placeholder="Blog Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <textarea className="form-control mb-3" placeholder="Write your blog content here..." value={content} onChange={(e) => setContent(e.target.value)} rows="8" required />
            <input type="text" className="form-control mb-3" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
            <input type="file" className="form-control mb-3" onChange={(e) => setImage(e.target.files[0])} accept="image/*" />
            {image && (<img src={URL.createObjectURL(image)} alt="Preview" className="img-fluid mb-3 w-50" />)}
            <br />
            <button type="submit" className="btn btn-outline-primary">Submit Blog</button>
        </form>
    );
}