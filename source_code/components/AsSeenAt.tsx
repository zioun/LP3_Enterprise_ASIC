const AsSeenAt = () => {
  const conferences = [
    {
      name: "Bitcoin Daily",
      description: "Speaking on institutional mining strategies",
      image: "/images/business_executive_bitcoin_conference_speaker.jpg"
    },
    {
      name: "Bitcoin 2024",
      description: "Presenting on ASIC procurement best practices",
      image: "/images/business_executive_bitcoin_conference_speaker.jpg"
    }
  ];

  return (
    <section className="section section-dark bg-gradient-to-b from-black to-gray-900">
      <div className="container">
        <div className="text-center mb-12">
          <h2>As Seen At</h2>
          <div className="gold-line mx-auto"></div>
          <p className="text-lg opacity-80 mt-4">
            Curated Mining regularly speaks at Bitcoin conferences worldwide
          </p>
        </div>
        
        <div className="grid-2 gap-12 max-w-5xl mx-auto">
          {conferences.map((conference, index) => (
            <div key={index} className="text-center">
              <div className="relative overflow-hidden rounded-lg mb-6 group">
                <img 
                  src={conference.image} 
                  alt={`Speaking at ${conference.name}`}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-white text-center">
                    <div className="text-4xl mb-2">🎤</div>
                    <p className="font-semibold">Watch Presentation</p>
                  </div>
                </div>
              </div>
              
              <h3 className="text-2xl font-semibold mb-3 gold-accent">{conference.name}</h3>
              <p className="opacity-80">{conference.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="grid-2 gap-8 max-w-2xl mx-auto">
            <div className="text-center p-6 bg-gray-900/30 rounded-lg">
              <div className="text-3xl gold-accent mb-3">🌐</div>
              <h4 className="font-semibold mb-2">Global Reach</h4>
              <p className="text-sm opacity-80">Speaking at top Bitcoin conferences worldwide</p>
            </div>
            <div className="text-center p-6 bg-gray-900/30 rounded-lg">
              <div className="text-3xl gold-accent mb-3">🏆</div>
              <h4 className="font-semibold mb-2">Industry Recognition</h4>
              <p className="text-sm opacity-80">Recognized thought leaders in institutional mining</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsSeenAt;