export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Product & Strategy",
      icon: "fas fa-strategy",
      skills: ["Product Roadmaps", "KPI Ownership", "Market Research", "A/B Testing", "Customer Journey"],
    },
    {
      title: "AI/ML & Security",
      icon: "fas fa-robot",
      skills: ["LLM Integration", "GenAI Products", "RAG Pipelines", "Fraud Detection", "VPN/DNS"],
    },
    {
      title: "Delivery & Ops",
      icon: "fas fa-cogs",
      skills: ["Scrum/Agile", "CI/CD", "Jira", "Observability", "Release Optimization"],
    },
    {
      title: "Platforms & Tech",
      icon: "fas fa-mobile-alt",
      skills: ["Mobile (iOS/Android)", "Kotlin Multiplatform", "AWS/GCP/Azure", "Microservices", "Elasticsearch"],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" data-testid="skills-title">Core Skills</h2>
          <p className="text-xl text-muted-foreground" data-testid="skills-subtitle">
            Comprehensive expertise across product strategy, engineering, and leadership
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="space-y-4" data-testid={`skill-category-${categoryIndex}`}>
              <h3 className="text-xl font-semibold text-primary flex items-center">
                <i className={`${category.icon} mr-2`}></i>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="skill-tag px-3 py-2 bg-card border border-border rounded-lg text-sm hover:border-primary cursor-pointer"
                    data-testid={`skill-tag-${categoryIndex}-${skillIndex}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
