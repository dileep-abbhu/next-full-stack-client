import axios from 'axios';
import BlogEditForm from "@/components/blog/BlogEditForm";

async function fetchBlog(slug) {
    const { data } = await axios.get(`${process.env.API}/blog/${slug}`);
    return data;
}

export default async function BlogEdit({ params }) {
    const { slug } = await params;
    const blog = await fetchBlog(slug);

    return (
        <div className='container mb-5'>
            <div className='row'>
                <h2 className='bg-light p-5 rounded-5'>Edit Your Blog</h2>
            </div>

            <div className='row'>
                <div className='col'>
                    <img src={`${process.env.API}/uploads/${blog.image}`} 
                    alt={blog.title} 
                    style={{ maxHeight: '500px', objectFit: 'cover' }}
                    className="card-img-top mb-4 mt-3 p-3 shadow rounded-3 img-thumbnail " 
                    />
                    
                    <BlogEditForm blog={blog} />
                </div>
            </div>
        </div>
    )

}