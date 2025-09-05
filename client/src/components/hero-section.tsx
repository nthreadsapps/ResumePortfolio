import { Button } from "@/components/ui/button";
import profileImage from "@assets/7_1757059802066.png";

export default function HeroSection() {
  const handleDownloadResume = () => {
    // Create a link to download the resume
    const link = document.createElement('a');
    link.href = '/api/download-resume';
    link.download = 'Nauman_Zubair_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section id="home" className="pt-20 pb-16 bg-gradient-to-br from-background to-secondary">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 animate-fade-in-up">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6" data-testid="hero-badge">
              <i className="fas fa-code mr-2"></i>Senior Product & Engineering Leader
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6" data-testid="hero-title">
              <span className="gradient-text">Nauman</span><br />
              <span className="text-foreground">Zubair</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed" data-testid="hero-description">
              13+ years driving AI-powered, cybersecurity, and mobile-first products. 
              Expert in product strategy, delivery excellence, and cross-functional leadership.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleDownloadResume}
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                data-testid="download-resume-button"
              >
                <i className="fas fa-download mr-2"></i>Download Resume
              </Button>
              <Button
                variant="outline"
                onClick={scrollToContact}
                className="border border-border px-8 py-4 rounded-lg font-semibold hover:bg-accent transition-colors"
                data-testid="contact-button"
              >
                <i className="fas fa-envelope mr-2"></i>Get In Touch
              </Button>
            </div>
            
            <div className="flex space-x-6 mt-8">
              <a
                href="mailto:nauman.zubair@gmail.com"
                className="text-2xl text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-email"
              >
                <i className="fas fa-envelope"></i>
              </a>
              <a
                href="https://linkedin.com/in/naumanzubair"
                className="text-2xl text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-linkedin"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://be.net/naumanzubair"
                className="text-2xl text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-behance"
              >
                <i className="fab fa-behance"></i>
              </a>
              <a
                href="https://github.com/naumanzubair"
                className="text-2xl text-muted-foreground hover:text-primary transition-colors"
                data-testid="social-github"
              >
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <img
                  src={profileImage}
                  alt="Nauman Zubair - Professional headshot"
                  className="w-full h-full object-cover"
                  data-testid="profile-image"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg">
                <i className="fas fa-rocket"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
