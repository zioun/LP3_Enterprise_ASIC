const YouTubeSection = () => {
  return (
    <section className="section section-gold">
      <div className="container">
        <div className="text-center mb-12">
          <h2>Institutional-Grade Insights in Video Form</h2>
          <div className="gold-line mx-auto" style={{ backgroundColor: 'var(--color-black)' }}></div>
        </div>
        
        <div className="grid-2 gap-12 items-center max-w-6xl mx-auto">
          <div>
            <div className="bg-black/10 rounded-lg p-8 aspect-video flex items-center justify-center">
              {/* YouTube Video Placeholder */}
              <div className="text-center">
                <div className="text-6xl mb-4 opacity-50">🎥</div>
                <h4 className="text-xl font-semibold mb-3">Latest Video Content</h4>
                <p className="opacity-80 mb-4">
                  "How to Vet ASIC Suppliers and Avoid Costly Procurement Mistakes"
                </p>
                <button className="bg-black text-gold px-6 py-3 rounded hover:bg-gray-800 transition-colors">
                  Watch Video
                </button>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              In this episode, Matty Ice explains how to vet ASIC suppliers and avoid costly procurement mistakes.
            </h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="text-xl">✓</div>
                <p>Supplier due diligence frameworks</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-xl">✓</div>
                <p>Warranty verification processes</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-xl">✓</div>
                <p>Hidden cost identification</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-xl">✓</div>
                <p>Contract negotiation strategies</p>
              </div>
            </div>
            
            <button className="btn bg-black text-gold border-none hover:bg-gray-800 px-8 py-4">
              Explore Our Channel
            </button>
            
            <div className="mt-8 p-6 bg-black/10 rounded-lg">
              <div className="grid-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl mb-2">📺</div>
                  <h5 className="font-semibold">Weekly Content</h5>
                  <p className="text-sm opacity-80">New insights every week</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">🎯</div>
                  <h5 className="font-semibold">Institutional Focus</h5>
                  <p className="text-sm opacity-80">Content for serious investors</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YouTubeSection;