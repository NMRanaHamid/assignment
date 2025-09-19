import factologo from '../assets/facto-logo.png'

const Navbar = () => {
  return (
    <nav className="bg-white py-4 px-6 border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex flex-col items-center">
          <img src={factologo} alt="facto-logo" className="w-44"/>
        </div>
        
        <div className="hidden md:flex space-x-8">
          {['Services', 'How it works', 'Why is different', 'Reviews', 'Pricing', 'Contact'].map((item) => (
            <a key={item} href="#" className="text-gray-600 hover:text-blue-800 transition-colors">
              {item}
            </a>
          ))}
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="btn bg-green-50 rounded-full text-green-900 px-4 py-2 font-medium">Sign In</button>
          <button className="bg-black text-white px-4 py-2 rounded-full font-medium">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;