import sales from '../assets/sales-icon.png'
import totalsales from '../assets/total-sales.png'
import avgsale from '../assets/average-sale.png'
import factoring from '../assets/factoring-logo.png'
import dollar from '../assets/dollar-logo.png'
import user1 from '../assets/user1.jpg'
import user2 from '../assets/user2.jpg'
import user3 from '../assets/user3.jpg'
import secure from '../assets/secure-logo.png'
import cubyn from '../assets/cubyn.png'
import digits from '../assets/digits.png'
import bastion from '../assets/bastion.png'
import pipe from '../assets/pipe.png'
import ramp from '../assets/ramp.png'

const Content = () => {
    const companies = [
        { companyName: 'Cubyn', logo: cubyn },
        { companyName: 'Basiton', logo: bastion },
        { companyName: 'DIGITS', logo: digits },
        { companyName: 'Pipe', logo: pipe },
        { companyName: 'Ramp', logo: ramp }
    ];
    return (
        <div className="max-w-7xl mx-auto py-6 px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Sales Overview Card */}
                <div className="bg-green-100 py-20 px-10 rounded-lg border border-gray-200">
                    {/* Heading */}
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <img src={sales} alt="sales-icon" className="w-6 h-6" />
                        Sales overview from Previous Day
                    </h2>

                    {/* Sales Stats */}
                    <div className="mb-4 bg-white p-4 rounded-lg">
                        {/* Total Sales */}
                        <div className="flex items-center mb-4">
                            <p className="text-gray-700 text-sm flex items-center gap-2">
                                <img src={totalsales} alt="total sales icon" className="w-4 h-4" />
                                <span className="font-medium">Total sales :</span>
                                <span className="font-bold text-xl">$12,500</span>
                            </p>
                        </div>
                        <br /> <br />

                        {/* Bar Graph Section */}
                        <div className="relative">
                            {/* Highest sale card */}
                            <div className="absolute -top-14 left-32 z-10 bg-yellow-200 shadow-md rounded-lg w-24 h-20 flex items-center justify-center text-xs text-gray-700 font-medium text-center">
                                Highest sale <br /> $2,450
                            </div>

                            {/* Bar Graph */}
                            <div className="flex justify-between items-end h-40 space-x-2 z-50">
                                {[
                                    { day: "Sun", value: 70 },
                                    { day: "Mon", value: 60 },
                                    { day: "Tue", value: 90 },
                                    { day: "Wed", value: 70 },
                                    { day: "Thu", value: 130 },
                                    { day: "Fri", value: 60 },
                                    { day: "Sat", value: 90 },
                                ].map(({ day, value }) => {
                                    let barColor = "bg-green-50"; 
                                    if (day === "Fri") barColor = "bg-lime-200";
                                    if (day === "Thu") barColor = "bg-green-800";

                                    return (
                                        <div key={day} className="flex flex-col items-center justify-end relative">
                                            <div
                                                className={`w-6 rounded-t-md ${barColor}`}
                                                style={{ height: `${value}px` }}
                                            ></div>
                                            <span className="text-xs mt-1 text-gray-600">{day}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <br />

                    {/* Avg. Sale */}
                    <div className="flex items-center bg-lime-200 rounded-full mt-4 p-2">
                        <img src={avgsale} alt="" className="w-4" />
                        <p className="text-gray-700 text-md font-semibold">
                            Avg. sale: $104.16 / per transaction
                        </p>
                    </div>
                </div>

                {/* Factoring Amount Card */}
                <div className="bg-lime-100 py-10 px-8 rounded-lg border border-gray-200 max-w-md mx-auto space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <img src={factoring} alt="sales-icon" className="w-6 h-6" />
                        Factoring Possible Amount
                    </h2>

                    {/* Available Amount Card */}
                    <div className="bg-blue-50 w-40 h-32 rounded-xl shadow-lg flex flex-col justify-center items-center text-center mx-auto">
                        <span className="font-medium text-gray-800 text-sm mb-2">Available Amount</span>
                        <span className="text-2xl font-bold text-gray-800">$15,375 USD</span>
                    </div>

                    {/* Factored Amount Card */}
                    <div className="bg-blue-50 p-6 rounded-lg shadow-lg">
                        <div className="mb-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <span className="text-gray-700 text-sm font-medium">Factored Balance: </span>
                                    <span className="text-2xl font-bold text-gray-800 mt-1">$11,531.25</span>
                                </div>
                            </div>
                            <br /> <br />
                            <div className="flex text-sm text-gray-600 mb-2 font-semibold">
                                <img src={dollar} alt="" className="w-4" />
                                <p className="text-lg">
                                    Factored amount vs. remaining
                                </p>
                            </div>
                            <br />
                            <div className="relative h-4">
                                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600 rounded-full transition-all duration-500"
                                        style={{ width: '75%' }}
                                    ></div>
                                </div>

                                <div className="absolute -top-6 text-blue-700 font-bold text-lg" style={{ left: '75%' }}>
                                    <span className="-translate-x-1/2 inline-block">75%</span>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>

                {/* Secure Card */}
                <div className="bg-yellow-100 p-6 rounded-2xl shadow-lg max-w-sm mx-auto space-y-6">
                    <h2 className='flex text-xl font-bold'>
                        <img src={secure} alt="" className="w-4 " />
                        Secure & Streamlined Workflow
                    </h2>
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
                    <div className="flex w-auto h-24 justify-between items-center bg-white p-3 rounded-xl shadow-sm">
                        <span className="text-gray-800 font-medium">Total Balance</span>
                        <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold text-gray-800">$23,576</span>
                            <button className="text-blue-700 font-semibold text-sm hover:underline transition">+ Add</button>
                        </div>
                    </div>
                    <div className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 rounded-full bg-yellow-500 border-2 border-white overflow-hidden">
                                <img src={user3} alt="user3" className="w-full h-full object-cover" />
                            </div>
                            <span className="text-gray-800 font-medium">
                                Online <br />
                                <span className="text-gray-400 text-sm ">Tommy Restaurent</span>
                            </span>
                        </div>
                        <button className="bg-green-200 text-green-800 px-4 py-1 rounded-full text-sm font-medium hover:bg-blue-800 transition">
                            Confirm
                        </button>
                    </div>
                </div>

                {/* Trusted By Navbar */}
                <div className="bg-green-800 py-3 rounded-lg col-span-full">
                    <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-6">
                        <span className="text-white font-semibold text-xl mr-10">Trusted by <br /> Top Companies</span>


                        {companies.map(company => (
                            <span
                                key={company.companyName}
                                className="flex items-center text-white px-3 py-1 rounded-full text-xl font-medium gap-2 transition"
                            >
                                <img
                                    src={company.logo}
                                    alt={`${company.companyName} logo`}
                                    className="w-6 h-6"
                                />
                                {company.companyName}
                            </span>
                        ))}

                    </div>
                </div>                
            </div>
        </div>
    );
};

export default Content;
