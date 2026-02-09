import Layout from '../../components/Layout';
import { getAllPosts, getPostBySlug } from '../../lib/posts';
import Link from 'next/link';

export default function BlogPost({ post }) {
  return (
    <Layout>
      <div className="bg-white py-12">
        <article className="max-w-4xl mx-auto px-4">
          <header className="mb-12 text-center">
            <div className="flex justify-center gap-2 mb-4">
              <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                Sustainability
              </span>
            </div>
            <h1 className="text-5xl font-bold mb-6 text-gray-900">{post.title}</h1>
            <div className="flex justify-center gap-4 text-gray-600">
              <span>{post.date}</span>
              <span>•</span>
              <span>By {post.author}</span>
              <span>•</span>
              <span>5 min read</span>
            </div>
          </header>
          
          <div className="mb-12">
            <div className="w-full h-96 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl overflow-hidden">
              <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
            </div>
          </div>
          
          <div 
            className="prose prose-lg max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }} 
          />
          
          <div className="mt-12 pt-8 border-t border-gray-200 flex justify-between items-center">
            <Link href="/blog" className="text-green-600 hover:text-green-700 font-medium flex items-center gap-2">
              ← Back to all articles
            </Link>
            <div className="flex gap-4">
              <button className="text-gray-600 hover:text-gray-900">Share</button>
              <button className="text-gray-600 hover:text-gray-900">Bookmark</button>
            </div>
          </div>
        </article>
      </div>
    </Layout>
  );
}

export async function getStaticPaths() {
  const posts = getAllPosts();
  
  const paths = posts.map(post => ({
    params: { slug: post.slug }
  }));
  
  return {
    paths,
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const post = await getPostBySlug(params.slug);
  
  return {
    props: {
      post
    }
  };
}
