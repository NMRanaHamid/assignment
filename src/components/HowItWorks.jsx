import user3 from '../assets/user3.jpg'
import secure from '../assets/secure-logo.png'
import user1 from '../assets/user1.jpg'
import user2 from '../assets/user2.jpg'

const HowItWorks = () => {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center ">
        <center>

          <h2 className="btn bg-green-100 rounded-full w-60 text-xl font-bold text-green-800 mb-4">How it Works</h2>
        </center>
        <h3 className="text-3xl font-bold text-black mb-6">
          Simple & Fast Receive Your Payment in 3 Steps!
        </h3>
        <p className="text-gray-600 max-w-3xl mx-auto mb-10">
          Empowering businesses with faster cash access, CASA provides a secure, fast, and flexible
          solution to get early payments for credit card sales.
        </p>

        {/* Steps Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Sign Up Card */}
          <div className="bg-blue-50 shadow-lg p-6 md:p-8 rounded-xl">
            {/* Green Card */}
            <div className="bg-green-200 p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl transition-shadow max-w-lg mx-auto">
              <h4 className="text-xl font-bold text-gray-800 mb-6">Sign Up</h4>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full p-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full p-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
                />
                <button className="w-full bg-green-700 text-white px-4 py-3 rounded-full font-medium hover:bg-green-800 transition">
                  Create Account
                </button>
              </form>
            </div>

            {/* Text Below Green Card */}
            <div className="mt-6 text-center md:text-left">
              <h2 className="my-2 font-bold text-xl">Connect your Business</h2>
              <p className="text-gray-600 mb-4">
                Sign up and link your credit card processor or POS system with CASA. We support all major payment providers.
              </p>

              {/* Features with checkmarks */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="bg-lime-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold">✓</span>
                  <p className="text-gray-700">Fast approval & easy integration</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-lime-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold">✓</span>
                  <p className="text-gray-700">No impact on your credit score</p>
                </div>
              </div>
            </div>
          </div>


          {/* Marie Costa Profile Card */}
          <div className="bg-blue-50 w-full px-4 sm:px-6 lg:px-12 py-8 shadow-lg">
            <div className="bg-yellow-200 p-6 md:p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl transition-shadow max-w-lg mx-auto space-y-6">

              {/* Profile Section */}
              <div className="bg-green-50 p-4 rounded-xl flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500 border-2 border-white overflow-hidden">
                    <img src={user3} alt="user1" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-lg">Marie Costa</h4>
                    <p className="text-gray-500 text-sm">maria@gmail.com</p>
                  </div>
                </div>
              </div>

              {/* Total Balance Card */}
              <div className="bg-green-50 p-4 rounded-xl flex justify-between items-center">
                <div>
                  <span className="text-gray-700 font-medium">Total Balance</span>
                  <p className="text-2xl font-bold text-gray-800 mt-1">$23,576</p>
                </div>
                <button className="bg-green-700 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-800 transition">
                  + Add
                </button>
              </div>

              {/* See Details Button */}
              <button className="w-full bg-lime-100 text-green-800 px-4 py-3 rounded-full font-medium hover:bg-green-200 transition">
                See Details
              </button>
            </div>
            <div className="mt-6 text-center md:text-left">
              <h2 className="my-2 font-bold text-xl">Transactions for Early Payment </h2>
              <p className="text-gray-600 mb-4">
                Every morning, your previous day’s credit card transactions are automatically submitted for funding.
              </p>

              {/* Features with checkmarks */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="bg-lime-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold">✓</span>
                  <p className="text-gray-700">No waiting for 30-60 day settlements </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-lime-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold">✓</span>
                  <p className="text-gray-700">Transparent discount rates</p>
                </div>
              </div>
            </div>
          </div>


          {/* Receive Money Card */}
          <div className='bg-blue-50 w-full px-4 sm:px-6 lg:px-12 py-8 shadow-lg'>
            <div className="bg-lime-200 p-6 md:p-8 rounded-xl shadow-lg border border-gray-200 hover:shadow-2xl transition-shadow max-w-lg mx-auto space-y-6">
              <div className="bg-blue-50 rounded-lg my-5 py-2 ">
                <img src={secure} className='item-center' alt="" />
                <h4 className="text-lg font-semibold text-gray-800 mb-4">
                  Receive Money from Card <br />
                  <span className='text-sm text-gray-500'>cash deposited within 24 hours</span>
                </h4>
              </div>

              <div className="items-center space-x-3 bg-white p-3 rounded-xl shadow-sm">
                <p className="text-gray-800 text-xl text-center font-bold">Recent User</p>
                <div className="bg-green-50 p-4 rounded-xl flex justify-between items-center">
                  <div className="flex -space-x-4 mt-4">
                    <div className="bg-green-50 p-4 rounded-xl flex justify-between items-center">
                      <div className="flex -space-x-4 mt-4">
                        <div className="w-12 h-12 rounded-full bg-blue-500 border-2 border-white overflow-hidden">
                          <img src={user1} alt="user1" className="w-full h-full object-cover" />
                        </div>
                        <div className="w-12 h-12 rounded-full bg-green-500 border-2 border-white overflow-hidden">
                          <img src={user2} alt="user2" className="w-full h-full object-cover" />
                        </div>
                        <div className="w-12 h-12 rounded-full bg-yellow-500 border-2 border-white overflow-hidden">
                          <img src={user3} alt="user3" className="w-full h-full object-cover" />
                        </div>
                        <div className="w-12 h-12 rounded-full bg-lime-100 border-2 border-white flex items-center justify-center text-black font-bold">9+</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 text-center md:text-left">
              <h2 className="my-2 font-bold text-xl">Recieve Funds & Grow </h2>
              <p className="text-gray-600 mb-4">
                Every morning, your previous day’s credit card transactions are automatically submitted for funding.
              </p>

              {/* Features with checkmarks */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="bg-lime-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold">✓</span>
                  <p className="text-gray-700">Same-day or next-day payouts</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-lime-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold">✓</span>
                  <p className="text-gray-700">Flexible repayment from future sales</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
