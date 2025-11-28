const FacilityTours = () => {
  return (
    <section 
      className="section relative overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(/images/industrial_bitcoin_mining_facility_aerial_view.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6 text-white">
            Request a Private Tour of a Mining Facility
          </h2>
          
          <div className="gold-line mx-auto mb-8"></div>
          
          <p className="text-xl leading-relaxed mb-8 text-white opacity-90">
            See institutional-grade mining in action. Tours available at vetted facilities across North America.
          </p>
          
          <div className="bg-black/80 backdrop-blur-sm rounded-lg p-8 mb-8 border border-gold/30">
            <div className="grid-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-4xl gold-accent mb-3">🏢</div>
                <h4 className="font-semibold mb-2 text-white">Facility Infrastructure</h4>
                <p className="text-sm opacity-80 text-white">Tour cooling systems, power distribution, and security</p>
              </div>
              <div className="text-center">
                <div className="text-4xl gold-accent mb-3">⚙️</div>
                <h4 className="font-semibold mb-2 text-white">ASIC Operations</h4>
                <p className="text-sm opacity-80 text-white">See mining hardware in live production environment</p>
              </div>
              <div className="text-center">
                <div className="text-4xl gold-accent mb-3">📋</div>
                <h4 className="font-semibold mb-2 text-white">Due Diligence</h4>
                <p className="text-sm opacity-80 text-white">Review operational metrics and SLA performance</p>
              </div>
            </div>
            
            <button className="btn btn-primary text-lg px-12 py-6">
              Request a Facility Tour
            </button>
          </div>
          
          <div className="grid-2 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl gold-accent mb-2">🌍</div>
              <h5 className="font-semibold text-white">North America</h5>
              <p className="text-sm opacity-70 text-white">Multiple facility locations available</p>
            </div>
            <div className="text-center">
              <div className="text-2xl gold-accent mb-2">🔒</div>
              <h5 className="font-semibold text-white">Private & Secure</h5>
              <p className="text-sm opacity-70 text-white">Confidential tours for serious investors</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilityTours;