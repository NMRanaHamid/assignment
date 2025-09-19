import cashnote from "../assets/cashnote.png";
import cash from "../assets/cash.png";
import payout from "../assets/payout.png";

const AboutCasa = () => {
  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
        <div className="lg:w-1/3">
          <h2 className="bg-lime-200 w-fit px-6 py-2 rounded-full text-lg font-bold text-gray-900 mb-3">
            About Casa Service
          </h2>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
            Revolutionizing Cash Flow for Business Owners!
          </h3>
        </div>

        <div className="lg:w-2/3">
          <div className="p-6 bg-white rounded-lg shadow">
            <p className="text-gray-700 mb-4 leading-relaxed">
              Empowering businesses with faster cash access, CASA provides a
              secure, fast, and flexible solution to get early payments for
              credit card sales.
            </p>
            <button className="bg-green-800 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-green-900">
              Join Now
            </button>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg shadow">
          <h4 className="font-semibold text-xl text-gray-800 mb-2">
            Secure and Instant Cash Advances
          </h4>
          <img src={cashnote} alt="cashnote" className="w-10 mb-3" />
          <p className="text-gray-700 leading-relaxed text-sm">
            No more waiting weeks—convert daily credit card transactions into
            cash within 24 hours to keep your business running smoothly.
          </p>
        </div>

        <div className="bg-blue-50 p-6 rounded-lg shadow">
          <h4 className="font-semibold text-xl text-gray-800 mb-2">
            Transparent and Fair Pricing Process
          </h4>
          <img src={cash} alt="cash" className="w-10 mb-3" />
          <p className="text-gray-700 leading-relaxed text-sm">
            No Hidden Fees, No Surprises. Enjoy clear, upfront pricing with
            flexible funding options, so you always know what to expect.
          </p>
        </div>

        <div className="bg-green-800 text-white p-6 rounded-lg shadow">
          <h4 className="font-semibold text-xl mb-2">
            Flexible and Secure Payout Options
          </h4>
          <img src={payout} alt="payout" className="w-10 mb-3" />
          <p className="leading-relaxed text-sm">
            We offer flexible and easy payout options tailored to your needs,
            ensuring quick access to your funds. Choose from multiple payment
            methods.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutCasa;
