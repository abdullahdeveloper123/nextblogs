import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navigation() {
  const router = useRouter();
  
  const isActive = (path) => router.pathname === path;

  return (
    <nav className="py-6">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-gray-900 rounded-full px-8 py-4 flex items-center justify-between shadow-lg">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">NB</span>
            </div>
            <span className="text-white font-semibold">Next Blogs</span>
          </Link>
          
          <ul className="flex space-x-8">
            <li>
              <Link 
                href="/" 
                className={`transition-colors ${
                  isActive('/') ? 'text-white font-medium' : 'text-gray-300 hover:text-white'
                }`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                href="/blog" 
                className={`transition-colors ${
                  isActive('/blog') ? 'text-white font-medium' : 'text-gray-300 hover:text-white'
                }`}
              >
                Articles
              </Link>
            </li>
            <li>
              <Link 
                href="/contact" 
                className={`transition-colors ${
                  isActive('/contact') ? 'text-white font-medium' : 'text-gray-300 hover:text-white'
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>
          
          <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors">
            Subscribe
          </button>
        </div>
      </div>
    </nav>
  );
}
