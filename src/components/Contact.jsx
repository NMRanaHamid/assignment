import user1 from "../assets/user1.jpg";
import user2 from "../assets/user2.jpg";
import user3 from "../assets/user3.jpg";

export default function ContactCasa() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      {/* Header */}
      <div className="text-center max-w-2xl mb-12">
        <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium">
          Contact
        </span>
        <h1 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
          We’re Here to Help – Get in Touch with CASA
        </h1>
        <p className="mt-4 text-gray-600">
          Trusted by Thousands of Business Owners. See what our satisfied
          customers have to say about CASA.
        </p>
      </div>

      {/* Content Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* Contact Form */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">
            Have Questions? Feel Free to Reach Out!
          </h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full name"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <input
              type="email"
              placeholder="Email*"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <input
              type="text"
              placeholder="Company name"
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            />
            <textarea
              placeholder="Write your opinion"
              rows={4}
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            ></textarea>
            <button className="w-full bg-green-800 hover:bg-green-900 text-white rounded-full py-3 font-medium transition">
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side */}
        <div className="flex flex-col gap-6">
          {/* User Stats */}
          <div className="bg-yellow-100 p-6 rounded-2xl shadow-md space-y-4">
            <p className="text-xl font-bold text-gray-900 text-center">
              Recent Users
            </p>
            <div className="flex justify-center -space-x-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
                <img
                  src={user1}
                  alt="user1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
                <img
                  src={user2}
                  alt="user2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
                <img
                  src={user3}
                  alt="user3"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-12 h-12 rounded-full bg-lime-100 border-2 border-white flex items-center justify-center text-black font-bold">
                9+
              </div>
            </div>

            <p className="text-lg font-semibold">25k+ Users</p>
            <div>
              <p className="text-sm text-gray-700 mb-1">Monthly user</p>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-green-700 h-3 rounded-full w-1/2"></div>
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg shadow text-center">
              <p className="text-sm text-gray-600">Total Balance</p>
              <p className="text-xl font-bold text-gray-900">23,576.00</p>
              <button className="text-xs text-green-600 mt-1 hover:underline">
                + Add Number
              </button>
            </div>
          </div>

          {/* Consultation */}
          <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center gap-3">
            <p className="font-medium text-gray-900">Call for consultation</p>
            <span className="text-gray-500">or</span>
            <button className="bg-yellow-300 text-gray-900 rounded-full px-6 py-2 font-medium hover:bg-yellow-400 transition">
              Let's connect
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
