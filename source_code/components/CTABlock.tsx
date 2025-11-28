const CTABlock = () => {
  return (
    <section className="section section-dark bg-gradient-to-r from-gray-900 to-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, var(--color-gold) 2px, transparent 2px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6">
            Get Procurement Intelligence Before You Commit Capital
          </h2>
          
          <div className="gold-line mx-auto mb-8"></div>
          
          <p className="text-xl leading-relaxed mb-8 opacity-90">
            Don't navigate inflated markets or unreliable vendors alone — partner with Curated Mining 
            to secure vetted hardware, structured contracts, and deployment oversight.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn btn-primary text-lg px-12 py-6">
              Request Procurement Brief
            </button>
            <button className="btn btn-secondary text-lg px-12 py-6">
              Schedule Strategy Call
            </button>
          </div>
          
          <div className="mt-12 grid-2 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-4xl gold-accent mb-3">📈</div>
              <h4 className="font-semibold mb-2">ROI Modeling</h4>
              <p className="text-sm opacity-80">Custom financial projections for your deployment</p>
            </div>
            <div className="text-center">
              <div className="text-4xl gold-accent mb-3">🔒</div>
              <h4 className="font-semibold mb-2">Vendor-Neutral</h4>
              <p className="text-sm opacity-80">Independent guidance aligned with your interests</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABlock;