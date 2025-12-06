import image from 'next/image';
import axios from 'axios';
import BlogCard from '@/components/blog/CardBlog';

async function fetchBlogs() {
  const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API}/blogs`);
  return data;
}

export const metadata = {
  title: 'FullStack Blog Application',
  description: 'A full-featured blog application built with Next.js and Express.js',
};

export default  async function Home() {
  const blogs = await fetchBlogs();
  return (
    <div className="container">
      <h1>Welcome to the FullStack Blog Application</h1>
      <div className="row">
        {blogs.map((blog) => (
          <BlogCard blog={blog} key={blog._id} />
        ))}
      </div>
    </div>
  )
};
