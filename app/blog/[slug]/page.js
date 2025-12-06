import axios from 'axios';
import renderHTML from 'react-render-html';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import Link from 'next/link';

dayjs.extend(relativeTime);

async function fetchBlog(slug) {
    const { data } = await axios.get(`${process.env.API}/blog/${slug}`);
    return data;
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const blog = await fetchBlog(slug);
    return {
        title: blog.title,
        description: blog.content.substring(0, 160),
    };
}

export default async function BlogView({ params }) {
    const { slug } = await params;
    const blog = await fetchBlog(slug);

    return (
        <div className="container mb-5">
            <div className="row">
                <h1 className='bg-light p-5 mb-4 rounded-3 text-center'>{blog.title}</h1>
            </div>

            <img src={`${process.env.API}/uploads/${blog.image}`} 
            alt={blog.title} 
            className="card card-img-top img-fluid mb-3 p-3 shadow-lg rounded-3 img-thumbnail " 
            style={{ maxHeight: '500px', objectFit: 'cover' }}
            />

            <div className="row">
                <p className="text-muted fst-italic mt-3">
                    Posted <b>{dayjs(blog.createdAt).fromNow()}</b> by <b>{blog.postedBy.name}</b> in <b>{blog.category}</b>
                </p>
            </div>

            <div className="row">
                <div className="col card p-3 shadow-lg rounded-3 bg-dark text-light m-3">
                    {renderHTML(blog.content)}
                </div>
            </div>

            <div className="row text-center">
                <Link href="/">
                    <button className="btn btn-outline-secondary mt-3 mb-5">Back to Home</button>
                </Link>
            </div>
\
        </div>
    )
}