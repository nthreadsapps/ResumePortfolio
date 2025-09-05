export default function Footer() {
  return (
    <footer className="py-8 bg-background border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-muted-foreground mb-4 md:mb-0" data-testid="footer-copyright">
            © 2024 Nauman Zubair. All rights reserved.
          </div>
          <div className="text-muted-foreground" data-testid="footer-tech">
            Built with modern web technologies
          </div>
        </div>
      </div>
    </footer>
  );
}
