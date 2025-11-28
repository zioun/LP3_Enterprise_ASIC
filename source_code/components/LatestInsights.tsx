const LatestInsights = () => {
  const insights = [
    {
      title: "Q4 2024 ASIC Market Analysis: Supply Chain Recovery",
      excerpt: "Deep dive into global ASIC availability, pricing trends, and delivery timelines for institutional buyers.",
      date: "December 15, 2024",
      category: "Market Analysis",
      image: "/images/antminer_s21_bitcoin_asic_mining_equipment_isolated.jpg"
    },
    {
      title: "Energy Contract Negotiation: Best Practices for Mining Operations",
      excerpt: "Strategic approaches to securing favorable power agreements and managing energy market volatility.",
      date: "December 10, 2024",
      category: "Energy Markets",
      image: "/images/industrial_bitcoin_mining_facility_warehouse_asic_racks.jpg"
    },
    {
      title: "Warranty Protection in ASIC Procurement: What Investors Need to Know",
      excerpt: "Essential guide to understanding, negotiating, and enforcing ASIC warranty terms for institutional deployments.",
      date: "December 5, 2024",
      category: "Procurement",
      image: "/images/containerized_bitcoin_mining_minebox_facility.jpg"
    }
  ];

  return (
    <section id="insights" className="section section-dark">
      <div className="container">
        <div className="text-center mb-12">
          <h2>Latest Insights</h2>
          <div className="gold-line mx-auto"></div>
          <p className="text-lg opacity-80 mt-4">
            Institutional-grade research and analysis from our team
          </p>
        </div>
        
        <div className="grid-3 gap-8 mb-12">
          {insights.map((insight, index) => (
            <article key={index} className="bg-gray-900/30 rounded-lg overflow-hidden border border-gray-800 hover:border-gold transition-colors group">
              <div className="relative overflow-hidden">
                <img 
                  src={insight.image} 
                  alt={insight.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-black px-3 py-1 text-xs font-semibold rounded">
                    {insight.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-sm opacity-70 mb-3">{insight.date}</div>
                <h3 className="text-xl font-semibold mb-3 line-clamp-2">{insight.title}</h3>
                <p className="opacity-80 mb-4 line-clamp-3">{insight.excerpt}</p>
                
                <button className="text-gold hover:text-white transition-colors font-semibold text-sm">
                  Read Full Article →
                </button>
              </div>
            </article>
          ))}
        </div>
        
        <div className="text-center">
          <button className="btn btn-secondary px-8 py-4">
            Read All Insights
          </button>
          
          <div className="mt-8 grid-2 gap-8 max-w-2xl mx-auto">
            <div className="text-center p-6 bg-gray-900/30 rounded-lg">
              <div className="text-3xl gold-accent mb-3">📊</div>
              <h4 className="font-semibold mb-2">Weekly Analysis</h4>
              <p className="text-sm opacity-80">Market updates and trend analysis</p>
            </div>
            <div className="text-center p-6 bg-gray-900/30 rounded-lg">
              <div className="text-3xl gold-accent mb-3">📜</div>
              <h4 className="font-semibold mb-2">Research Reports</h4>
              <p className="text-sm opacity-80">In-depth institutional research</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestInsights;