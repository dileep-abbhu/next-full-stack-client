import Link from 'next/link';

export default function BlogCard({ blog }) {
    return (
        <div className="col-md-6">
            <div className="card mb-4">
                <img src={`${process.env.API}/uploads/${blog.image}`} 
                     alt={blog.title} 
                     style={{ height: '300px', objectFit: 'cover' }}
                     className="card-img-top shadow" 
                />

                <div className="card-body">
                    <h5 className="card-title">{blog.title}</h5>
                    <p className="card-text">{blog.content.substring(0, 100)}...</p>
                    <Link href={`/blog/${blog.slug}`} className="btn btn-outline-primary">Read More</Link>
                </div>
            </div>
        </div>
    )
}