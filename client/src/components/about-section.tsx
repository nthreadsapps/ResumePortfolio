export default function AboutSection() {
  const features = [
    {
      icon: "fas fa-brain",
      title: "AI & Innovation",
      description: "Leading AI-powered products with LLM integration, GenAI development, and intelligent automation solutions.",
    },
    {
      icon: "fas fa-shield-alt",
      title: "Cybersecurity",
      description: "Expert in fraud detection, VPN technologies, DNS filtering, and enterprise-grade security solutions.",
    },
    {
      icon: "fas fa-users",
      title: "Leadership",
      description: "Leading cross-functional teams of 18+ engineers, driving delivery excellence and strategic product outcomes.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" data-testid="about-title">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="about-subtitle">
            Passionate about building secure and impactful products scalable to millions of users
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-xl border border-border hover:shadow-lg transition-shadow"
              data-testid={`about-feature-${index}`}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <i className={`${feature.icon} text-2xl text-primary`}></i>
              </div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
