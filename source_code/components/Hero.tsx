const Hero = () => {
  return (
    <section className="section min-h-screen flex items-center bg-black relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/images/industrial_bitcoin_mining_facility_asic_racks_warehouse.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>
      
      <div className="container relative z-10">
        <div className="grid-2 items-center gap-8">
          <div className="fade-in">
            <h1 className="mb-4">
              Enterprise ASIC Procurement{' '}
              <span className="gold-accent">— With Curated Oversight</span>
            </h1>
            
            <div className="gold-line"></div>
            
            <p className="subheadline mb-8">
              Curated Mining partners with high-net-worth investors and institutions to secure vetted ASIC supply, 
              warranty protection, and deployment strategies — leveraging a trusted global network of suppliers 
              without hidden markups or vendor bias.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn btn-primary">
                Request Procurement Brief
              </button>
              <button className="btn btn-secondary">
                Schedule Consultation
              </button>
            </div>
          </div>
          
          <div className="text-center">
            <img 
              src="/images/premium_bitcoin_mining_ebook_cover_institutional.jpg" 
              alt="Enterprise ASIC Procurement Brief"
              className="hero-image max-w-md mx-auto shadow-2xl"
              style={{ filter: 'drop-shadow(0 20px 40px rgba(212, 175, 55, 0.3))' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;