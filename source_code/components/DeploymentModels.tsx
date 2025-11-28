const DeploymentModels = () => {
  const models = [
    {
      title: "Hosting Facility Deployments",
      description: "Scalable, SLA-backed integration.",
      image: "/images/industrial_bitcoin_mining_facility_warehouse_asic_racks.jpg"
    },
    {
      title: "Containerized Data Centers",
      description: "Portable solutions for rapid or remote deployments.",
      image: "/images/containerized_bitcoin_mining_minebox_facility.jpg"
    },
    {
      title: "On-Site Fleet Builds",
      description: "Large-scale installations with governance and oversight.",
      image: "/images/industrial_bitcoin_mining_facility_aerial_view.jpg"
    }
  ];

  return (
    <section className="section section-gold">
      <div className="container">
        <div className="text-center mb-12">
          <h2>Deployment Models</h2>
          <div className="gold-line mx-auto" style={{ backgroundColor: 'var(--color-black)' }}></div>
          <p className="text-xl mt-4">Tailored to Capital Size and Strategy</p>
        </div>
        
        <div className="grid-3 mb-12">
          {models.map((model, index) => (
            <div key={index} className="bg-black/10 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
              <img 
                src={model.image} 
                alt={model.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">{model.title}</h3>
                <p className="opacity-80">{model.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <p className="text-lg max-w-4xl mx-auto">
            Every model is vetted for uptime, warranty compliance, and long-term ROI protection.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DeploymentModels;