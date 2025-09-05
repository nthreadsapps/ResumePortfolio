export default function ProjectsSection() {
  const projects = [
    {
      title: "Mozo AI - Identity Protection",
      description: "LLM-powered identity protection suite with advanced scam detection and Siri-based AI assistant for millions of users.",
      icon: "fas fa-shield-alt",
      gradient: "from-primary to-blue-500",
      technologies: ["AI/ML", "LLM", "iOS", "Security"],
    },
    {
      title: "Family Keeper - Parental Control",
      description: "AI-driven parental monitoring solution with real-time location tracking, geofencing, and encrypted communications.",
      icon: "fas fa-users",
      gradient: "from-green-500 to-blue-500",
      technologies: ["AI", "Geofencing", "Mobile", "Encryption"],
    },
    {
      title: "RAV VPN - Ultra Fast & Secure",
      description: "Scalable VPN application supporting global user bases with advanced encryption and optimized latency routing.",
      icon: "fas fa-globe",
      gradient: "from-purple-500 to-pink-500",
      technologies: ["VPN", "Networking", "Security", "Global Scale"],
    },
    {
      title: "COVID19 - DXB Smart Apps",
      description: "Award-winning healthcare platform with 6M+ downloads, real-time health passes, and video consultations.",
      icon: "fas fa-heartbeat",
      gradient: "from-blue-500 to-cyan-500",
      technologies: ["Healthcare", "6M+ Users", "Award Winner", "Real-time"],
    },
    {
      title: "Esefni - Dubai Ambulance",
      description: "Mission-critical platform connecting certified volunteers and dispatchers for Dubai Corporation of Ambulance Services.",
      icon: "fas fa-ambulance",
      gradient: "from-red-500 to-orange-500",
      technologies: ["Emergency", "Critical Systems", "Government", "Real-time"],
    },
    {
      title: "Fusion Command & Control",
      description: "Big data analytics platform handling billions of records with Elasticsearch, delivering intelligence insights for enterprises.",
      icon: "fas fa-chart-line",
      gradient: "from-indigo-500 to-purple-500",
      technologies: ["Big Data", "Analytics", "Elasticsearch", "Enterprise"],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" data-testid="projects-title">Featured Projects</h2>
          <p className="text-xl text-muted-foreground" data-testid="projects-subtitle">
            Impactful solutions serving millions of users worldwide
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card bg-card p-8 rounded-xl border border-border"
              data-testid={`project-card-${index}`}
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center mb-6`}>
                <i className={`${project.icon} text-2xl text-white`}></i>
              </div>
              
              <h3 className="text-xl font-semibold mb-4" data-testid={`project-title-${index}`}>
                {project.title}
              </h3>
              
              <p className="text-muted-foreground mb-6" data-testid={`project-description-${index}`}>
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs"
                    data-testid={`project-tech-${index}-${techIndex}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <button
                className="text-primary hover:text-primary/80 font-medium"
                data-testid={`project-learn-more-${index}`}
              >
                Learn More <i className="fas fa-arrow-right ml-1"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
