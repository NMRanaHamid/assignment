
const Pricing = () => {
  return (
    <section className="w-full py-16 bg-white flex flex-col items-center px-4">
      {/* Heading */}
      <div className="text-center max-w-2xl mb-12">
        <span className="px-4 py-1 rounded-full bg-green-100 text-green-700 font-medium text-sm">
          Pricing
        </span>
        <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-gray-900">
          Simple, Transparent Pricing <br /> No Hidden Fees!
        </h2>
        <p className="mt-4 text-gray-500">
          Trusted by Thousands of Business Owners. See what our satisfied
          customers have to say about CASA.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        {/* Basic Plan */}
        <div className="bg-gray-100 p-8 rounded-xl shadow-md flex flex-col items-center">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Basic Plan
          </h3>
          <p className="text-4xl font-extrabold text-gray-900">2%</p>
          <p className="text-gray-500 text-sm mb-6">Discount Rate</p>
          <button className="w-full bg-white text-gray-800 border border-gray-300 px-4 py-2 rounded-full font-medium hover:bg-gray-200 transition">
            Get Started
          </button>
          <p className="text-gray-600 text-sm mt-4 text-center">
            For businesses processing up to $10,000/month
          </p>
          <div className="mt-6 text-left w-full space-y-3">
            <p className="flex items-center text-gray-700 text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-100 text-green-700 rounded-full mr-2">✓</span>
              Instant Fund Transfers
            </p>
            <p className="flex items-center text-gray-700 text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-100 text-green-700 rounded-full mr-2">✓</span>
              Real-time Transaction Monitoring
            </p>
            <p className="flex items-center text-gray-700 text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-100 text-green-700 rounded-full mr-2">✓</span>
              Seamless POS Integration
            </p>
            <p className="flex items-center text-gray-700 text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-100 text-green-700 rounded-full mr-2">✓</span>
              24/7 Customer Support
            </p>
          </div>
        </div>

        {/* Enterprise Plan (Highlighted) */}
        <div className="bg-green-900 text-white p-8 rounded-xl shadow-lg flex flex-col items-center scale-105">
          <h3 className="text-lg font-semibold mb-2">Enterprise Plan</h3>
          <p className="text-4xl font-extrabold">Custom Rate</p>
          <p className="text-gray-200 text-sm mb-6">Tailored for high-volume businesses</p>
          <button className="w-full bg-lime-400 text-green-900 px-4 py-2 rounded-full font-medium hover:bg-lime-300 transition">
            Get Started
          </button>
          <div className="mt-6 text-left w-full space-y-3">
            <p className="flex items-center text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-200 text-green-900 rounded-full mr-2">✓</span>
              Instant Fund Transfers
            </p>
            <p className="flex items-center text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-200 text-green-900 rounded-full mr-2">✓</span>
              Real-time Transaction Monitoring
            </p>
            <p className="flex items-center text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-200 text-green-900 rounded-full mr-2">✓</span>
              Seamless POS Integration
            </p>
            <p className="flex items-center text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-200 text-green-900 rounded-full mr-2">✓</span>
              24/7 Customer Support
            </p>
          </div>
        </div>

        {/* Growth Plan */}
        <div className="bg-gray-100 p-8 rounded-xl shadow-md flex flex-col items-center">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Growth Plan
          </h3>
          <p className="text-4xl font-extrabold text-gray-900">1.5%</p>
          <p className="text-gray-500 text-sm mb-6">Discount Rate</p>
          <button className="w-full bg-white text-gray-800 border border-gray-300 px-4 py-2 rounded-full font-medium hover:bg-gray-200 transition">
            Get Started
          </button>
          <p className="text-gray-600 text-sm mt-4 text-center">
            For businesses processing up to $10,000 – $50,000/month
          </p>
          <div className="mt-6 text-left w-full space-y-3">
            <p className="flex items-center text-gray-700 text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-100 text-green-700 rounded-full mr-2">✓</span>
              Instant Fund Transfers
            </p>
            <p className="flex items-center text-gray-700 text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-100 text-green-700 rounded-full mr-2">✓</span>
              Real-time Transaction Monitoring
            </p>
            <p className="flex items-center text-gray-700 text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-100 text-green-700 rounded-full mr-2">✓</span>
              Seamless POS Integration
            </p>
            <p className="flex items-center text-gray-700 text-sm">
              <span className="w-5 h-5 flex items-center justify-center bg-lime-100 text-green-700 rounded-full mr-2">✓</span>
              24/7 Customer Support
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
