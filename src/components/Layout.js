import Navigation from './Navigation';
import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navigation />
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">NB</span>
                </div>
                <span className="font-semibold">Next Blogs</span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering businesses with sustainable solutions for a better tomorrow.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">ABOUT</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">RESOURCES</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Documentation</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Guides</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Support</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">NEWSLETTER</h4>
              <p className="text-gray-400 text-sm mb-4">Stay updated with our latest insights</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-4 py-2 rounded-l-full bg-gray-800 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button className="bg-white text-gray-900 px-6 py-2 rounded-r-full font-medium hover:bg-gray-100 transition-colors text-sm">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-6 text-center text-gray-400 text-sm">
            © 2024 Next Blogs. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
