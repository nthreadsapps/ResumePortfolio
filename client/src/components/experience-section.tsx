export default function ExperienceSection() {
  const experiences = [
    {
      title: "Product Leader (Apps) & Regional R&D Teams Manager",
      company: "@ReasonLabs - Dubai",
      period: "Apr 2022 - Present",
      isCurrent: true,
      achievements: [
        "Scaled Mozo AI to millions of users with LLM integration",
        "Launched AI-driven cybersecurity suite",
        "Achieved ~35% faster releases, ~40% fewer bugs",
        "Migrated to Kotlin Multiplatform (70% maintenance reduction)",
      ],
      technologies: ["AI/ML", "Kotlin Multiplatform", "Cybersecurity", "VPN"],
    },
    {
      title: "Product & Engineering Manager",
      company: "@CSMS - Dubai",
      period: "Mar 2017 - Apr 2022 • 5 years",
      isCurrent: false,
      achievements: [
        "Built big data analytics platform (8.2B+ records)",
        "Led COVID19 DXB app: 6M+ downloads, 2.5M MAU",
        "Shortlisted for Crown Prince Award",
        "Managed 16+ engineers across multiple projects",
      ],
      technologies: ["Elasticsearch", "Kibana", "Big Data", "Mobile Apps"],
    },
    {
      title: "Lead Mobile Apps & Games",
      company: "@Alpha Squared Labs - Lahore, Pakistan",
      period: "Mar 2014 - Mar 2017 • 3 years",
      isCurrent: false,
      achievements: [
        "Led team of 12, delivered 20+ apps and games",
        "Contributed to startups that raised investments",
        'Featured on "Idea Croron Ka" (Shark Tank)',
        "Full-stack mobile development leadership",
      ],
      technologies: ["Mobile Development", "Game Development", "Team Leadership"],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" data-testid="experience-title">Professional Journey</h2>
          <p className="text-xl text-muted-foreground" data-testid="experience-subtitle">
            Over 13 years of progressive leadership and technical excellence
          </p>
        </div>
        
        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <div
              key={index}
              className="experience-card bg-background p-8 rounded-xl border border-border hover:shadow-lg"
              data-testid={`experience-card-${index}`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-semibold mb-2">{experience.title}</h3>
                  <p className="text-primary font-medium mb-2">{experience.company}</p>
                  <p className="text-muted-foreground">{experience.period}</p>
                </div>
                {experience.isCurrent && (
                  <div className="mt-4 lg:mt-0">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      Current Role
                    </span>
                  </div>
                )}
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">Key Achievements:</h4>
                  <ul className="text-muted-foreground space-y-1">
                    {experience.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex} data-testid={`achievement-${index}-${achievementIndex}`}>
                        • {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-foreground">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-accent text-accent-foreground rounded text-xs"
                        data-testid={`tech-${index}-${techIndex}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
