const Testimonials = () => {
  const testimonials = [
    {
      quote: "Diligence-first. No hype, just clarity.",
      author: "Family Office CIO",
      role: "Chief Investment Officer"
    },
    {
      quote: "Operational oversight that reduced real risk.",
      author: "Private Investor",
      role: "High-Net-Worth Individual"
    },
    {
      quote: "Independent, aligned, and professional. Exactly what we needed.",
      author: "Institutional Fund Manager",
      role: "Investment Management"
    }
  ];

  return (
    <section className="section section-dark">
      <div className="container">
        <div className="text-center mb-12">
          <h2>What Our Partners Say</h2>
          <div className="gold-line mx-auto"></div>
        </div>
        
        <div className="grid-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-900/30 rounded-lg p-8 border border-gray-800 hover:border-gold transition-colors">
              <div className="mb-6">
                <svg className="w-8 h-8 text-gold mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                </svg>
                <blockquote className="text-lg italic leading-relaxed mb-4">
                  "{testimonial.quote}"
                </blockquote>
              </div>
              <div className="border-t border-gray-700 pt-4">
                <div className="font-semibold text-gold">{testimonial.author}</div>
                <div className="text-sm opacity-70">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg opacity-80 max-w-3xl mx-auto">
            Our partners value independence, transparency, and results. We don't sell hardware — 
            we provide the oversight and expertise that protects your capital.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;