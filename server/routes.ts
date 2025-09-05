import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import path from "path";
import fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, message } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ 
          message: "Name, email, and message are required" 
        });
      }

      // In a production app, you would:
      // 1. Save to database
      // 2. Send email notification
      // 3. Potentially send auto-response email
      
      console.log("Contact form submission:", { name, email, message });
      
      res.json({ 
        message: "Message sent successfully" 
      });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ 
        message: "Failed to send message" 
      });
    }
  });

  // Resume download endpoint
  app.get("/api/download-resume", async (req, res) => {
    try {
      // In a production app, you would have the actual PDF file
      // For now, we'll serve the PDF file from the attached assets
      const resumePath = path.join(process.cwd(), "attached_assets", "Nauman_Zubair_Product_Engineering_Manager_1756996240012.pdf");
      
      if (fs.existsSync(resumePath)) {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="Nauman_Zubair_Resume.pdf"');
        
        const fileStream = fs.createReadStream(resumePath);
        fileStream.pipe(res);
      } else {
        // Fallback: return a JSON response indicating the resume is not available
        res.status(404).json({
          message: "Resume file not found. Please contact nauman.zubair@gmail.com directly."
        });
      }
    } catch (error) {
      console.error("Resume download error:", error);
      res.status(500).json({
        message: "Failed to download resume"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
