import secure from '../assets/secure-logo.png'
import total from '../assets/total-sales.png'
import adyen from '../assets/adyen.png'
import axway from '../assets/axway.png'
import michael from '../assets/user1.jpg'
import sarah from '../assets/user3.jpg'

const WhyCasa = () => {

  const testimonials = [
    {
      stars: 5,
      logo: adyen,
      quote: "Game-Changer for My Business!",
      text: "CASA has completely transformed my cash flow. As a restaurant owner, waiting for credit card payments used to be a struggle. Now, I get my funds within 24 hours, allowing me to pay suppliers and staff on time. The process is seamless, and the transparency in pricing is a huge plus!",
      name: "Michael R",
      role: "Restaurant Owner",
      dp : michael, 
    },
    {
      stars: 5,
      logo: axway,
      quote: "Fast, Reliable, and Stress-Free!",
      text: "CASA has completely transformed my cash flow. As a restaurant owner, waiting for credit card payments used to be a struggle. Now, I get my funds within 24 hours, allowing me to pay suppliers and staff on time. The process is seamless, and the transparency in pricing is a huge plus!",
      name: "Sarah M.",
      role: "Café Owner",
      dp: sarah, 
    },
  ];

  const topUsers = [
    { name: "Alice", amount: "$20,000", discount: "12%" },
    { name: "Bob", amount: "$15,000", discount: "10%" },
    { name: "Charlie", amount: "$10,000", discount: "8%" },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* Section 1: Why CASA Stands Out */}
        <div className="text-center space-y-4">
          <p className="btn bg-green-100 mx-auto w-64 rounded-full text-green-800 font-semibold text-md">Why CASA Different</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Why CASA Stands Out from the Rest</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Empowering businesses with faster cash access, CASA provides a secure, fast, and flexible solution to get early payments for credit card sales.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col lg:flex-row gap-8">

          {/* Left Card: Stats */}
          <div className="bg-green-100 p-6 rounded-xl flex-1">
            <div className="bg-white rounded-lg my-auto p-4 text-gray-700 mb-4 flex flex-row gap-4">
              <div className='my-auto bg-lime-300 w-6 h-6 rounded-full'>
                <img src={secure} alt="" />
              </div>
              <div >
                <h4 className="font-semibold text-lg mb-1">Receive Money from Card</h4>
                <p className="text-sm">Cash Deposited Within 24 Hours</p>
              </div>
            </div>

            <div className="my-6 bg-white p-4 rounded-md">
              <p className="flex gap-1 text-gray-800 font-semibold mb-1">
                <img src={total} alt="" className='w-6 h-6' />
                <span className='text-gray-500 text-xl'>Total sales: </span>
                <span className='text-black text-xl space-x-6'> $12,500 </span>
              </p>
              <div className="relative">
                {/* Highest sale card (square box) */}
                <div className="absolute -top-14 left-72 z-10 bg-yellow-200 shadow-md rounded-lg w-24 h-20 flex items-center justify-center text-xs text-gray-700 font-medium text-center">
                  Highest sale <br /> $2,450
                </div>

                {/* Bar Graph */}
                <div className="flex justify-around items-end h-40 space-x-1 z-50">
                  {[
                    { day: "Sun", value: 70 },
                    { day: "Mon", value: 60 },
                    { day: "Tue", value: 90 },
                    { day: "Wed", value: 70 },
                    { day: "Thu", value: 130 },
                    { day: "Fri", value: 60 },
                    { day: "Sat", value: 90 },
                  ].map(({ day, value }) => {
                    let barColor = "bg-green-200"; // default
                    if (day === "Fri") barColor = "bg-lime-300";
                    if (day === "Thu") barColor = "bg-green-800";

                    return (
                      <div key={day} className="flex flex-col items-center justify-end relative">
                        <div
                          className={`w-6 rounded-t-md ${barColor}`}
                          style={{ height: `${value}px` }}
                        ></div>
                        <span className="text-xs mt-2 text-gray-600">{day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Benefits */}
          <div className="flex-1 space-y-4">
            <p className="font-semibold text-gray-800 text-lg">CASA offers instant, flexible funding from card transactions.</p>
            <p className="text-gray-600 text-sm">
              CASA stands out by offering fast, flexible, and transparent funding for business owners who need immediate cash flow from credit card transactions. Here's what makes us unique:
            </p>
            <ul className="space-y-2">
              {[
                "Instant Cash, No Waiting",
                "No Hidden Fees, No Surprises",
                "Seamless POS & Payment Processor",
                "Secure & Compliant Transactions"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center space-x-3">
                  <img src={total} alt="" />
                  <span className="text-black font-semibold text-xl">{item}</span>
                </li>
              ))}
            </ul>
            <button className="mt-4 bg-green-700 text-white px-6 py-2 rounded-full hover:bg-green-800 transition">
              Become a Member
            </button>
          </div>
        </div>

        {/* Section 2: Testimonials */}
        <div className="text-center space-y-4">
          <p className="text-green-500 font-medium text-sm">Reviews</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Hear What Customers Say <br /> About CASA!</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Trusted by Thousands of Business Owners. See what our satisfied customers have to say about CASA.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 space-y-4">
              <div className="flex items-center space-x-2">
                {Array(t.stars).fill(0).map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
                <span className="font-bold text-gray-800">
                  <img src={t.logo} alt="" />
                </span>
              </div>
              <p className="font-semibold text-gray-800">{t.quote}</p>
              <p className="text-gray-600 text-sm">{t.text}</p>
              <div className="flex items-center space-x-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-white">
                  <img src={t.dp} alt="" className='rounded-full' />
                </div>
                <div className="text-left">
                  <p className="text-gray-800 font-medium">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyCasa;
