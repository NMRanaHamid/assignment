export const TopCTA = () => {
  return (
    <div className="bg-green-800 text-white py-16 px-6 rounded-2xl max-w-6xl mx-auto mt-10 shadow-xl">
      <div className="text-center space-y-6">
        <h2 className="text-6xl font-bold">Unlock Instant Cash Flow for Your Business!</h2>
        <p className="text-gray-200 max-w-2xl mx-auto text-lg">
          Running a business shouldn't mean waiting weeks for credit card payments to clear.  
          With CASA, convert your daily transactions into instant cash.
        </p>
        <button className="bg-yellow-200 text-black font-semibold px-8 py-3 rounded-md hover:bg-gray-100 transition">
          Let's get started
        </button>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6 mt-12">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Footer Links */}
        <div className="grid md:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">
              <span className="text-blue-400">FACTO</span>
              <span className="text-white"> TRANSFER SERVICES</span>
            </h3>
            <p className="text-gray-400 text-sm">
              CASA provides fast, reliable factoring services, helping business owners turn credit card transactions into instant cash flow.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#" className="hover:text-white">About Service</a></li>
              <li><a href="#" className="hover:text-white">Procedure of Service</a></li>
              <li><a href="#" className="hover:text-white">Pricing</a></li>
              <li><a href="#" className="hover:text-white">Why CASA Different</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Phone: <a href="tel:18001234567" className="hover:text-blue-400">1 (800) 123-4567</a></li>
              <li>Email: <a href="mailto:support@casa.finance" className="hover:text-blue-400">support@casa.finance</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Address: 123 Business Street, Suite 500, New York, NY 10001</li>
              <li>Phone: <a href="tel:18001234567" className="hover:text-blue-400">1 (800) 123-4567</a></li>
              <li>Email: <a href="mailto:support@casa.finance" className="hover:text-blue-400">support@casa.finance</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          &copy; 2025 CASA. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
