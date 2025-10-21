export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-16 pb-8 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="animate-fade-in-up">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-600 rounded-xl flex items-center justify-center border border-gray-600">
                <span className="text-white font-bold">S</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">Singular</span>
                <span className="text-xs text-gray-400 font-medium">Premium Shop</span>
              </div>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Your premier destination for quality products and exceptional shopping experience. 
              We're committed to bringing you the best deals with fast delivery.
            </p>
            <div className="flex space-x-4">
              {['📘', '📷', '🐦', '💼'].map((icon, index) => (
                <button
                  key={index}
                  className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center hover:bg-gray-600 transform hover:scale-110 transition-all duration-300 border border-gray-600"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up animation-delay-100">
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'Products', 'Categories', 'Deals', 'About Us'].map((link) => (
                <li key={link}>
                  <button className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform transition-transform">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="animate-fade-in-up animation-delay-200">
            <h3 className="text-lg font-semibold mb-4 text-white">Customer Service</h3>
            <ul className="space-y-3">
              {['Contact Us', 'Shipping Info', 'Returns', 'Size Guide', 'FAQs'].map((link) => (
                <li key={link}>
                  <button className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform transition-transform">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="animate-fade-in-up animation-delay-300">
            <h3 className="text-lg font-semibold mb-4 text-white">Stay Updated</h3>
            <p className="text-gray-300 mb-4">
              Subscribe to get special offers, free giveaways, and exclusive deals.
            </p>
            <div className="space-y-3">
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                />
                <button className="px-6 py-3 bg-gray-600 text-white rounded-xl font-semibold hover:bg-gray-500 transform hover:scale-105 transition-all duration-300 border border-gray-500">
                  Join
                </button>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span>🔒</span>
                <span>We respect your privacy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 animate-fade-in-up animation-delay-400">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Singular Shop. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <button className="hover:text-white transition-colors duration-200">Privacy Policy</button>
              <button className="hover:text-white transition-colors duration-200">Terms of Service</button>
              <button className="hover:text-white transition-colors duration-200">Cookies</button>
            </div>
          </div>
        </div>

        {/* Security Badges */}
        <div className="flex justify-center space-x-8 mt-8 pt-8 border-t border-gray-700 animate-fade-in-up animation-delay-500">
          {[
            { icon: '', text: 'SSL Secure' },
            { icon: '', text: 'Safe Payments' },
            { icon: '', text: 'Fast Delivery' },
            { icon: '', text: '5-Star Support' }
          ].map((badge, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl mb-1">{badge.icon}</div>
              <div className="text-xs text-gray-400">{badge.text}</div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}