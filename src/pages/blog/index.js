import Layout from '../../components/Layout';
import Link from 'next/link';
import { getAllPosts } from '../../lib/posts';

/**
 * Blog List Page - displays all blog posts
 * @param {Object} props
 * @param {import('../../types/blog').BlogPost[]} props.posts - Array of blog posts
 */
export default function BlogList({ posts }) {
  return (
    <Layout>
      <div className="bg-white py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-5xl font-bold mb-4 text-gray-900 text-center">All Articles</h1>
          <p className="text-gray-600 text-center mb-8">
            Explore our collection of insights on sustainability and innovation
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['All', 'Sustainability', 'Green Tech', 'Clean Energy', 'Innovation', 'Climate Action'].map(tag => (
              <button key={tag} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-medium text-gray-700 transition-colors">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl py-12">
        {posts.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No blog posts found.</p>
        ) : (
          <div className="space-y-6">
            {posts.map((post, index) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <div className="bg-white rounded-2xl p-6 flex gap-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex-1">
                    <div className="text-sm text-gray-500 mb-2">#{index + 1}</div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-green-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 mb-4">{post.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>5 min read</span>
                    </div>
                  </div>
                  <div className="w-64 h-40 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex-shrink-0 overflow-hidden">
                    <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

/**
 * Get static props at build time
 * Fetches all blog posts for static generation
 */
export async function getStaticProps() {
  const posts = getAllPosts();
  
  return {
    props: {
      posts
    }
  };
}
