const Newsletter = () => {
  return (
    <section className="section section-gold">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6">The Curated Mining Intelligence Brief</h2>
          
          <div className="gold-line mx-auto mb-8" style={{ backgroundColor: 'var(--color-black)' }}></div>
          
          <p className="text-xl leading-relaxed mb-8">
            Exclusive Institutional-Grade Insights — Delivered Before the Market Moves.
          </p>
          
          <p className="text-lg mb-8 opacity-90">
            Every month, Curated Mining publishes a confidential research brief on procurement trends, 
            ROI drivers, and energy market shifts. These are institutional perspectives — not retail hype.
          </p>
          
          <div className="bg-black/10 rounded-lg p-8 mb-8">
            <div className="grid-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl mb-2">📊</div>
                <h4 className="font-semibold mb-1">Market Analysis</h4>
                <p className="text-sm opacity-80">ASIC pricing trends & supply chain insights</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">⚡</div>
                <h4 className="font-semibold mb-1">Energy Markets</h4>
                <p className="text-sm opacity-80">Power cost forecasts & regulatory updates</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🎯</div>
                <h4 className="font-semibold mb-1">ROI Drivers</h4>
                <p className="text-sm opacity-80">Deployment strategies & profitability models</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded bg-white/90 text-black placeholder-gray-600 border-none outline-none"
              />
              <button className="btn bg-black text-gold border-none hover:bg-gray-800 px-8">
                Join the Intelligence Brief
              </button>
            </div>
          </div>
          
          <p className="text-sm opacity-70">
            Trusted by family offices, institutional investors, and mining operators worldwide.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;