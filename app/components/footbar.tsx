import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 w-full bottom-0 text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-4">

        {/* About */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">About Us</h3>
          <p className="text-sm leading-6">
            We are a trusted source for breaking news, analysis, and insights 
            from around the world.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/world" className="hover:text-white transition">World News</Link></li>
            <li><Link href="/politics" className="hover:text-white transition">Politics</Link></li>
            <li><Link href="/tech" className="hover:text-white transition">Technology</Link></li>
            <li><Link href="/sports" className="hover:text-white transition">Sports</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">Contact</h3>
          <p className="text-sm">Email: support@newswebsite.com</p>
          <p className="text-sm">Phone: +1 (555) 123-4567</p>
          <p className="text-sm">Address: 123 News Avenue, NY</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">Follow Us</h3>
          <div className="space-y-2 text-sm">
            <a href="#" className="block hover:text-white transition">🐦 Twitter</a>
            <a href="#" className="block hover:text-white transition">📘 Facebook</a>
            <a href="#" className="block hover:text-white transition">📸 Instagram</a>
            <a href="#" className="block hover:text-white transition">▶️ YouTube</a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} News Website — All Rights Reserved.
      </div>
    </footer>
  );
}
