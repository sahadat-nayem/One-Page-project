import React from 'react';

const Opportunities = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 py-16 font-sans">
            {/* Main Background Container */}
            <div 
                className="relative rounded-[2.5rem] overflow-hidden bg-cover bg-center min-h-[600px] flex items-center"
                style={{ 
                    backgroundImage: `url('https://i.ibb.co.com/p6SLBvgz/playtime-cheerful-loving-father-playing-colorful-blocks-with-his-little-son-boy-building-big-tower-s.jpg')`
                }}
            >
                {/* Content Card */}
                <div className="bg-white/95 backdrop-blur-sm m-6 md:m-12 p-8 md:p-12 rounded-[2rem] max-w-md shadow-xl opacity-95">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
                        Turning your real estate dreams true!
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base mb-8">
                        Have questions or ready to take the next step? Whether you're buying, selling, or just exploring options.
                    </p>

                    <button className="border border-gray-300 px-6 py-2 rounded-full text-sm font-medium hover:bg-black hover:text-white transition-all mb-12">
                        Get a Quote
                    </button>

                    {/* Features List */}
                    <div className="space-y-6">
                        {/* Item 1 */}
                        <div className="flex gap-4">
                            <span className="text-gray-300 font-semibold">01</span>
                            <div>
                                <h4 className="font-bold text-gray-900">Expert Local Knowledge</h4>
                                <p className="text-gray-500 text-sm mt-1">
                                    Our team of agents has extensive knowledge of the local real estate market.
                                </p>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Item 2 */}
                        <div className="flex gap-4">
                            <span className="text-gray-300 font-semibold">02</span>
                            <div>
                                <h4 className="font-bold text-gray-900">Hassle-Free Transactions</h4>
                            </div>
                        </div>

                        <hr className="border-gray-100" />

                        {/* Item 3 */}
                        <div className="flex gap-4">
                            <span className="text-gray-300 font-semibold">03</span>
                            <div>
                                <h4 className="font-bold text-gray-900">Comprehensive Support</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Opportunities;