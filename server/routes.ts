import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSessionSchema, insertResponseSchema, insertJobDescriptionSchema } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs/promises";
import express from "express";

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve uploaded files
  app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
  // Session routes
  app.post("/api/sessions", async (req, res) => {
    try {
      const sessionData = insertSessionSchema.parse(req.body);
      const session = await storage.createSession(sessionData);
      res.json(session);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : "Invalid session data" });
    }
  });

  app.get("/api/sessions/:id", async (req, res) => {
    try {
      const session = await storage.getSession(req.params.id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch session" });
    }
  });

  app.patch("/api/sessions/:id", async (req, res) => {
    try {
      const updates = req.body;
      const session = await storage.updateSession(req.params.id, updates);
      res.json(session);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : "Failed to update session" });
    }
  });

  // Question routes
  app.get("/api/questions", async (req, res) => {
    try {
      const type = req.query.type as string;
      if (!type) {
        return res.status(400).json({ error: "Question type is required" });
      }
      const questions = await storage.getQuestionsByType(type as any);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch questions" });
    }
  });

  app.get("/api/questions/:id", async (req, res) => {
    try {
      const question = await storage.getQuestion(req.params.id);
      if (!question) {
        return res.status(404).json({ error: "Question not found" });
      }
      res.json(question);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch question" });
    }
  });

  // Response routes
  app.post("/api/responses", async (req, res) => {
    try {
      const responseData = insertResponseSchema.parse(req.body);
      
      // Generate AI feedback (simulated for now)
      const feedback = await generateFeedback(responseData.responseText || '');
      const responseWithFeedback = {
        ...responseData,
        feedback
      };
      
      const response = await storage.createResponse(responseWithFeedback);
      res.json(response);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : "Invalid response data" });
    }
  });

  app.get("/api/responses/session/:sessionId", async (req, res) => {
    try {
      const responses = await storage.getResponsesBySession(req.params.sessionId);
      res.json(responses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch responses" });
    }
  });

  app.patch("/api/responses/:id", async (req, res) => {
    try {
      const updates = req.body;
      
      // Regenerate feedback if response text changed
      if (updates.responseText) {
        updates.feedback = await generateFeedback(updates.responseText);
      }
      
      const response = await storage.updateResponse(req.params.id, updates);
      res.json(response);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : "Failed to update response" });
    }
  });

  // WGLL content routes
  app.get("/api/wgll/:questionId", async (req, res) => {
    try {
      const content = await storage.getWgllContent(req.params.questionId);
      if (!content) {
        return res.status(404).json({ error: "WGLL content not found" });
      }
      res.json(content);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch WGLL content" });
    }
  });

  // Configure multer for file uploads
  const upload = multer({
    storage: multer.diskStorage({
      destination: async (req, file, cb) => {
        const uploadDir = path.join(process.cwd(), 'uploads');
        try {
          await fs.access(uploadDir);
        } catch {
          await fs.mkdir(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
      },
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `jd-${uniqueSuffix}${path.extname(file.originalname)}`);
      }
    }),
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (req, file, cb) => {
      // Accept only PDF and text files
      if (file.mimetype === 'application/pdf' || 
          file.mimetype === 'text/plain' || 
          file.mimetype === 'application/msword' ||
          file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        cb(null, true);
      } else {
        cb(new Error('Only PDF, TXT, DOC, and DOCX files are allowed'));
      }
    }
  });

  // Job Description upload endpoint
  app.post("/api/job-descriptions", upload.single('jobDescription'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const userId = req.body.userId || 'user-1'; // In production, get from authentication
      const fileUrl = `/uploads/${req.file.filename}`;
      
      // Extract text from the uploaded file (simplified implementation)
      let extractedText = '';
      try {
        if (req.file.mimetype === 'text/plain') {
          extractedText = await fs.readFile(req.file.path, 'utf-8');
        } else {
          // For PDF/DOC files, in production you'd use libraries like pdf-parse or mammoth
          extractedText = `Uploaded file: ${req.file.originalname}. Text extraction requires additional processing.`;
        }
      } catch (error) {
        console.log('Text extraction failed:', error);
        extractedText = `File uploaded successfully. Text extraction pending.`;
      }

      const jobDescriptionData = {
        userId,
        fileName: req.file.originalname,
        fileUrl,
        extractedText,
        fileSize: req.file.size,
        mimeType: req.file.mimetype,
      };

      const jobDescription = await storage.createJobDescription(jobDescriptionData);
      res.json(jobDescription);
    } catch (error) {
      res.status(400).json({ error: error instanceof Error ? error.message : "File upload failed" });
    }
  });

  // Get job descriptions for a user
  app.get("/api/job-descriptions/user/:userId", async (req, res) => {
    try {
      const jobDescriptions = await storage.getJobDescriptionsByUser(req.params.userId);
      res.json(jobDescriptions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch job descriptions" });
    }
  });

  // Get specific job description
  app.get("/api/job-descriptions/:id", async (req, res) => {
    try {
      const jobDescription = await storage.getJobDescription(req.params.id);
      if (!jobDescription) {
        return res.status(404).json({ error: "Job description not found" });
      }
      res.json(jobDescription);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch job description" });
    }
  });

  // Delete job description
  app.delete("/api/job-descriptions/:id", async (req, res) => {
    try {
      const jobDescription = await storage.getJobDescription(req.params.id);
      if (!jobDescription) {
        return res.status(404).json({ error: "Job description not found" });
      }

      // Delete the file from disk
      try {
        const filePath = path.join(process.cwd(), 'uploads', path.basename(jobDescription.fileUrl));
        await fs.unlink(filePath);
      } catch (error) {
        console.log('Failed to delete file:', error);
      }

      await storage.deleteJobDescription(req.params.id);
      res.json({ message: "Job description deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete job description" });
    }
  });

  // Note: Static file serving for uploads is handled in index.ts

  // AI feedback generation endpoint
  app.post("/api/feedback", async (req, res) => {
    try {
      const { responseText } = req.body;
      if (!responseText) {
        return res.status(400).json({ error: "Response text is required" });
      }
      
      const feedback = await generateFeedback(responseText);
      res.json({ feedback });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate feedback" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// AI feedback generation function
async function generateFeedback(responseText: string) {
  // This is a simplified feedback generation system
  // In production, this would integrate with AWS Bedrock or similar AI service
  
  const feedback = {
    overall: '',
    items: [] as Array<{ type: 'positive' | 'improvement', message: string }>,
    starCompliance: {
      situation: false,
      task: false,
      action: false,
      result: false
    },
    score: 0
  };

  // Simple keyword analysis for STAR framework
  const lowerText = responseText.toLowerCase();
  
  // Situation detection
  if (lowerText.includes('situation') || lowerText.includes('context') || lowerText.includes('challenge') || lowerText.includes('problem')) {
    feedback.starCompliance.situation = true;
    feedback.items.push({
      type: 'positive',
      message: 'Clear technical situation and context'
    });
  }

  // Task detection
  if (lowerText.includes('responsible') || lowerText.includes('task') || lowerText.includes('role') || lowerText.includes('needed')) {
    feedback.starCompliance.task = true;
    feedback.items.push({
      type: 'positive',
      message: 'Well-defined responsibilities and tasks'
    });
  }

  // Action detection
  if (lowerText.includes('implemented') || lowerText.includes('designed') || lowerText.includes('created') || lowerText.includes('developed')) {
    feedback.starCompliance.action = true;
    feedback.items.push({
      type: 'positive',
      message: 'Detailed description of actions taken'
    });
  }

  // Result detection
  if (lowerText.includes('result') || lowerText.includes('outcome') || lowerText.includes('improved') || lowerText.includes('%') || lowerText.includes('increase') || lowerText.includes('reduce')) {
    feedback.starCompliance.result = true;
    feedback.items.push({
      type: 'positive',
      message: 'Specific measurable outcomes included'
    });
  }

  // Calculate score based on STAR compliance
  const starCount = Object.values(feedback.starCompliance).filter(Boolean).length;
  feedback.score = Math.round((starCount / 4) * 5);

  // General feedback
  if (starCount >= 3) {
    feedback.overall = 'Great structure! Your response follows STAR well.';
  } else if (starCount >= 2) {
    feedback.overall = 'Good start! Consider adding more STAR framework elements.';
  } else {
    feedback.overall = 'Your response could benefit from following the STAR framework more closely.';
  }

  // Add improvement suggestions
  if (!feedback.starCompliance.situation) {
    feedback.items.push({
      type: 'improvement',
      message: 'Consider adding more context about the situation or challenge'
    });
  }

  if (!feedback.starCompliance.result) {
    feedback.items.push({
      type: 'improvement',
      message: 'Include specific metrics or measurable outcomes'
    });
  }

  if (responseText.length < 100) {
    feedback.items.push({
      type: 'improvement',
      message: 'Consider providing more detailed examples and explanations'
    });
  }

  // Always add stakeholder communication suggestion for technical questions
  feedback.items.push({
    type: 'improvement',
    message: 'Consider adding more details about stakeholder communication'
  });

  return feedback;
}
