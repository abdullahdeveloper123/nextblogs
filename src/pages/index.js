import Link from 'next/link';
import Layout from '../components/Layout';
import { getAllPosts } from '../lib/posts';

export default function Home({ posts }) {
  const featuredPosts = posts.slice(0, 3);
  
  return (
    <Layout>
      {/* Hero Section */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Insights for Building a<br />Sustainable Future
          </h1>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover strategies and innovations that drive environmental responsibility and business growth
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['Sustainability', 'Green Tech', 'Clean Energy', 'Innovation', 'Climate Action', 'Eco-Business'].map(tag => (
              <button key={tag} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-medium text-gray-700 transition-colors">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Trending Articles */}
      <div className="container mx-auto px-4 max-w-6xl py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Our Trending Article</h2>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors">
              ←
            </button>
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors">
              →
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {featuredPosts.map((post, index) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <div className="bg-white rounded-2xl p-6 flex gap-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex-1">
                  <div className="text-sm text-gray-500 mb-2">#{index + 1}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{post.title}</h3>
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
      </div>

      {/* Featured Grid */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
            Guiding Businesses Toward<br />Sustainability Goals
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {posts.slice(0, 6).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <div className="group cursor-pointer">
                  <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 rounded-xl mb-4 overflow-hidden">
                    <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{post.excerpt.slice(0, 80)}...</p>
                  <span className="text-sm text-green-600 font-medium">Read More →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-4 max-w-4xl py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Have a question?<br />We are here to answer.
        </h2>
        
        <div className="space-y-4 mt-8">
          {[
            'What is the EUDR?',
            'What is impacted by EUDR?',
            'Our Small Business is Impacted by EUDR?',
            'What Penalties are There if I am Not Compliant?',
            'If You Can Get Help With EUDR Compliance?',
            'What is the 3rd Obligation Process Under The EUDR?'
          ].map((question, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 flex justify-between items-center hover:border-gray-300 transition-colors cursor-pointer">
              <span className="text-gray-700">{question}</span>
              <span className="text-gray-400">→</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-4">
            Creating Lasting Change, Together
          </h2>
          <p className="text-gray-400 mb-8">
            Join our community of forward-thinking businesses committed to sustainability
          </p>
          <div className="flex justify-center gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="px-6 py-3 rounded-full bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500 w-80"
            />
            <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export async function getStaticProps() {
  const posts = getAllPosts();
  
  return {
    props: {
      posts
    }
  };
}
