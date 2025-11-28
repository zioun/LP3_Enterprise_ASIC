const MarketSupply = () => {
  const supplyData = [
    {
      model: "Antminer S21",
      leadTime: "3–4 weeks",
      priceRange: "$2,500–$3,200",
      warranty: "6–12 months"
    },
    {
      model: "Antminer S21 XP",
      leadTime: "4–6 weeks",
      priceRange: "$4,000–$5,000",
      warranty: "12 months+"
    }
  ];

  return (
    <section className="section section-dark">
      <div className="container">
        <div className="text-center mb-12">
          <h2>Current Market Supply Status</h2>
          <div className="gold-line mx-auto"></div>
          <p className="text-lg opacity-80 mt-4">Sample Educational Snapshot (non-promotional)</p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Typical Lead Time</th>
                  <th>Price Range (Educational)</th>
                  <th>Warranty Window</th>
                </tr>
              </thead>
              <tbody>
                {supplyData.map((item, index) => (
                  <tr key={index}>
                    <td className="font-semibold">{item.model}</td>
                    <td>{item.leadTime}</td>
                    <td>{item.priceRange}</td>
                    <td>{item.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-8 p-6 bg-gray-900/50 rounded-lg border-l-4 border-gold">
            <p className="text-sm opacity-70">
              <strong>Note:</strong> Prices and lead times are indicative only and subject to market conditions. 
              Educational content only, not a sales offer.
            </p>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <img 
            src="/images/antminer_s21_bitcoin_asic_mining_equipment_isolated.jpg" 
            alt="Antminer S21 ASIC Mining Equipment"
            className="section-image max-w-md mx-auto rounded-lg shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default MarketSupply;