import React, { useState } from "react";

const Homeowner = () => {
  // কোন প্রশ্নটি খোলা থাকবে তা ট্র্যাক করার জন্য স্টেট
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How long does it take to buy or sell a property?",
      answer:
        "The time it takes to buy or sell a property depends on several factors, including market conditions, property type, and the buyer's/seller's readiness. On average, it takes 1 to 3 months from listing a property to closing a sale.",
    },
    {
      question: "What fees are involved in buying or selling a home?",
      answer:
        "Common fees include agent commissions, closing costs, legal fees, and inspection charges. These vary depending on the location and transaction type.",
    },
    {
      question: "How is the value of my home determined?",
      answer:
        "Home value is determined through a professional appraisal, market analysis of comparable properties, and consideration of unique features and local market trends.",
    },
    {
      question: "Can I get assistance with financing a property purchase?",
      answer:
        "Yes, we work with several mortgage partners to help you find the best financing options that fit your budget and credit profile.",
    },
    {
      question:
        "What are the benefits of hiring a property management service?",
      answer:
        "Property management handles tenant screening, maintenance, and rent collection, ensuring a hassle-free experience for property owners.",
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className=" bg-white px-10 pt-20 lg:relative lg:bottom-20 rounded-2xl max-w-full">
      <div className="max-w-4xl mx-auto px-4 py-20 font-sans text-cente">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-normal text-gray-900 mb-16">
          Hear from Our Happy Homeowners
        </h2>

        {/* Accordion Container */}
        <div className="space-y-4 text-left">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#F8F8F7] rounded-2xl overflow-hidden transition-all duration-300"
            >
              {/* Question Header */}
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between p-6 md:p-8 focus:outline-none"
              >
                <span className="text-lg md:text-xl font-medium text-gray-800">
                  {faq.question}
                </span>
                <span
                  className={`text-2xl transform transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}
                >
                  ⌄
                </span>
              </button>

              {/* Answer Content */}
              <div
                className={`px-6 md:px-8 transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "max-h-60 pb-8 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-500 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Homeowner;
