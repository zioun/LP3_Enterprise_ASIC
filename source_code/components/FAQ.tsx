import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);
  
  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqItems: FAQItem[] = [
    {
      question: "Why not just buy ASICs directly from a distributor?",
      answer: "Direct purchases often expose investors to inflated pricing, unreliable warranties, and hidden logistics risks. As your partner, we ensure suppliers are vetted, warranties are enforceable, and shipments are insured — protecting your capital at every step."
    },
    {
      question: "Do you sell or resell ASICs?",
      answer: "No. We don't sell hardware or take markups. We are your partner, ensuring independence and alignment with your goals. Vendors get zero commission from us."
    },
    {
      question: "How do you evaluate suppliers?",
      answer: "Each supplier is checked for solvency, delivery history, warranty terms, and operational capacity. We validate institutional references and confirm manufacturer relationships."
    },
    {
      question: "What models are currently viable for institutional deployment?",
      answer: "Antminer S21 and S21 XP dominate current procurement due to efficiency and availability. We model procurement decisions around ROI scenarios, energy pricing, and refresh cycles."
    },
    {
      question: "How do warranties and repairs work?",
      answer: "We review supplier and manufacturer RMA policies, including spare parts ratios, turnaround times, and replacement clauses, to ensure clear repair pathways."
    },
    {
      question: "Can you oversee deployment after procurement?",
      answer: "Yes. We manage delivery, staging, firmware optimization, and hosting integration to ensure smooth deployment, uptime, and ROI visibility."
    }
  ];

  return (
    <section className="section section-dark">
      <div className="container">
        <div className="text-center mb-12">
          <h2>FAQ — Hardware Procurement Partnerships</h2>
          <div className="gold-line mx-auto"></div>
          <p className="text-lg opacity-80 mt-4">
            Common questions about our procurement partnership approach
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {faqItems.map((item, index) => (
            <div key={index} className="mb-4 border border-gray-800 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleItem(index)}
                className="w-full text-left p-6 bg-gray-900/30 hover:bg-gray-900/50 transition-colors flex items-center justify-between"
              >
                <h3 className="text-lg font-semibold pr-4">{item.question}</h3>
                <div 
                  className={`text-gold text-2xl transform transition-transform duration-300 ${
                    openItems.includes(index) ? 'rotate-45' : 'rotate-0'
                  }`}
                >
                  +
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openItems.includes(index) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 border-t border-gray-800">
                  <p className="leading-relaxed opacity-90">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg opacity-80 mb-6">
            Still have questions about our procurement partnership approach?
          </p>
          <button className="btn btn-primary px-8 py-4">
            Schedule a Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;