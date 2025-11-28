const AboutUs = () => {
  return (
    <section id="about" className="section section-dark">
      <div className="container">
        <div className="text-center mb-12">
          <h2>Who We Are</h2>
          <div className="gold-line mx-auto"></div>
        </div>
        
        <div className="grid-2 gap-12 items-center max-w-6xl mx-auto mb-12">
          <div>
            <p className="text-lg leading-relaxed mb-6 opacity-90">
              Curated Mining is led by <strong className="gold-accent">Matty Ice</strong> and{' '}
              <strong className="gold-accent">John Drew</strong>, two veterans in the Bitcoin mining 
              and institutional infrastructure space.
            </p>
            
            <div className="space-y-6">
              <div className="border-l-4 border-gold pl-6">
                <h4 className="text-xl font-semibold mb-2 gold-accent">Matty Ice</h4>
                <p className="opacity-80">
                  Brings over a decade of experience in multi-megawatt facility oversight, 
                  ASIC procurement, and ROI modeling.
                </p>
              </div>
              
              <div className="border-l-4 border-gold pl-6">
                <h4 className="text-xl font-semibold mb-2 gold-accent">John Drew</h4>
                <p className="opacity-80">
                  Through his leadership at Consensus Protocol, specializes in energy negotiations, 
                  governance frameworks, and investor protection.
                </p>
              </div>
            </div>
            
            <p className="text-lg leading-relaxed mt-8 opacity-90">
              Together, they form a vendor-neutral partnership that aligns with high-net-worth 
              investors and institutions to protect capital and deliver clarity.
            </p>
          </div>
          
          <div className="text-center">
            <img 
              src="/images/professional-business-executives-leadership-portrait.jpg" 
              alt="Matty Ice and John Drew - Curated Mining Leadership"
              className="section-image max-w-md mx-auto rounded-lg shadow-2xl"
              style={{ filter: 'drop-shadow(0 20px 40px rgba(212, 175, 55, 0.2))' }}
            />
            <p className="text-sm opacity-70 mt-4">Matty Ice & John Drew, Curated Mining</p>
          </div>
        </div>
        
        <div className="grid-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center p-6 bg-gray-900/30 rounded-lg border border-gray-800">
            <div className="text-4xl gold-accent mb-4">💼</div>
            <h4 className="font-semibold mb-3">Institutional Experience</h4>
            <p className="opacity-80">Decades of combined experience in institutional-grade mining operations</p>
          </div>
          
          <div className="text-center p-6 bg-gray-900/30 rounded-lg border border-gray-800">
            <div className="text-4xl gold-accent mb-4">🤝</div>
            <h4 className="font-semibold mb-3">Vendor-Neutral</h4>
            <p className="opacity-80">Independent guidance with no hardware sales or hidden commissions</p>
          </div>
          
          <div className="text-center p-6 bg-gray-900/30 rounded-lg border border-gray-800">
            <div className="text-4xl gold-accent mb-4">🎯</div>
            <h4 className="font-semibold mb-3">Capital Protection</h4>
            <p className="opacity-80">Focused on protecting and growing institutional capital through diligent oversight</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;