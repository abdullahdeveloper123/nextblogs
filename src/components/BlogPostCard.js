import Link from 'next/link';

/**
 * BlogPostCard component - displays a blog post preview
 * @param {Object} props
 * @param {import('../types/blog').BlogPost} props.post - Blog post object
 */
export default function BlogPostCard({ post }) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <div className="card border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-300 transition-all duration-200 cursor-pointer bg-white">
        <h2 className="text-2xl font-bold mb-2 text-gray-900 hover:text-blue-600 transition-colors">
          {post.title}
        </h2>
        <p className="text-gray-600 text-sm mb-3">{post.date}</p>
        <p className="text-gray-800 leading-relaxed">{post.excerpt}</p>
      </div>
    </Link>
  );
}
