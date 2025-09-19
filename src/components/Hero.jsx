import fast from '../assets/paid-fast.png'
const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-white-600 to-blue-800 text-black py-12 px-6">
      <div className="max-w-4xl mx-auto text-center ">
        <h2 className="btn bg-green-100 rounded-full w-64 text-xl font-medium mb-2 mx-auto">Fast, secure, hassle-free</h2>
        <h1 className="text-4xl font-bold mb-4">
          Get Paid Faster <span className="inline-block transform translate-y-1">
            <img src={fast} alt="" className="w-20" />
            </span> Instant Cash for Businesses!
        </h1>
        <p className="text-base max-w-2xl mx-auto mb-6 leading-relaxed">
          Stop waiting months for credit card payments. CASA helps business owners access cash instantly by converting card transactions into immediate funds.
        </p>
        <button className="bg-green-700 text-white px-6 py-2 rounded-full text-base font-semibold">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Hero;