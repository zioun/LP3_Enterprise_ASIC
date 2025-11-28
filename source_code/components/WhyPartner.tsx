const WhyPartner = () => {
  const benefits = [
    {
      icon: "🔍",
      title: "Verified Supplier Network",
      description: "Access to manufacturers and vetted distributors."
    },
    {
      icon: "🛡️",
      title: "Warranty Assurance",
      description: "Confirmed RMA terms and repair pathways."
    },
    {
      icon: "📦",
      title: "Shipping & Logistics Oversight",
      description: "Customs, insurance, and delivery tracking."
    },
    {
      icon: "⚙️",
      title: "Deployment Oversight",
      description: "From staging to firmware optimization."
    }
  ];

  return (
    <section id="procurement" className="section section-dark">
      <div className="container">
        <div className="text-center mb-12">
          <h2>Why Partner for Procurement</h2>
          <div className="gold-line mx-auto"></div>
        </div>
        
        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-xl leading-relaxed text-center opacity-90">
            ASIC procurement is one of the riskiest steps in mining investment — inflated pricing, 
            unreliable vendors, and hidden warranty gaps can destroy returns before machines ever power on.
          </p>
        </div>
        
        <div className="grid-4 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-6 bg-gray-900/30 rounded-lg border border-gray-800 hover:border-gold transition-colors">
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold mb-3 gold-accent">{benefit.title}</h3>
              <p className="opacity-80">{benefit.description}</p>
            </div>
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg opacity-90">
            We evaluate projects case by case, modeling ROI, warranty terms, and supply variables 
            to ensure procurement decisions align with long-term capital goals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyPartner;