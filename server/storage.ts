import { type Session, type Question, type Response, type WgllContent, type InsertSession, type InsertQuestion, type InsertResponse, type InsertWgllContent, type InterviewType, type STARGuidance } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Session management
  getSession(id: string): Promise<Session | undefined>;
  createSession(session: InsertSession): Promise<Session>;
  updateSession(id: string, updates: Partial<Session>): Promise<Session>;
  
  // Question management
  getQuestionsByType(type: InterviewType): Promise<Question[]>;
  getQuestion(id: string): Promise<Question | undefined>;
  createQuestion(question: InsertQuestion): Promise<Question>;
  
  // Response management
  getResponsesBySession(sessionId: string): Promise<Response[]>;
  createResponse(response: InsertResponse): Promise<Response>;
  updateResponse(id: string, updates: Partial<Response>): Promise<Response>;
  
  // WGLL content
  getWgllContent(questionId: string): Promise<WgllContent | undefined>;
  createWgllContent(content: InsertWgllContent): Promise<WgllContent>;
}

export class MemStorage implements IStorage {
  private sessions: Map<string, Session>;
  private questions: Map<string, Question>;
  private responses: Map<string, Response>;
  private wgllContent: Map<string, WgllContent>;

  constructor() {
    this.sessions = new Map();
    this.questions = new Map();
    this.responses = new Map();
    this.wgllContent = new Map();
    this.seedQuestions();
  }

  private seedQuestions() {
    const technicalQuestions: InsertQuestion[] = [
      {
        type: 'technical',
        question: 'Tell me about a challenging technical project you led. How did you approach the technical architecture decisions and what was the outcome?',
        tags: ['Technical Leadership', 'Problem Solving', 'Architecture'],
        difficulty: 'hard',
        starGuidance: {
          situation: 'Set the technical context and challenges',
          task: 'Define your technical responsibilities',
          action: 'Describe technical decisions and implementation',
          result: 'Share measurable outcomes and impact'
        } as STARGuidance
      },
      {
        type: 'technical',
        question: 'Describe a time when you had to optimize system performance. What was your approach and what metrics improved?',
        tags: ['Performance Optimization', 'System Design', 'Metrics'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'Explain the performance bottleneck or issue',
          task: 'Your role in addressing the performance problem',
          action: 'Specific optimization techniques and tools used',
          result: 'Quantifiable performance improvements achieved'
        } as STARGuidance
      },
      {
        type: 'technical',
        question: 'How do you approach debugging a complex production issue that affects multiple systems?',
        tags: ['Debugging', 'System Integration', 'Problem Solving'],
        difficulty: 'hard',
        starGuidance: {
          situation: 'Describe the production issue and its impact',
          task: 'Your responsibility in resolving the issue',
          action: 'Step-by-step debugging methodology',
          result: 'Resolution outcome and prevention measures'
        } as STARGuidance
      }
    ];

    const behavioralQuestions: InsertQuestion[] = [
      {
        type: 'behavioral',
        question: 'Tell me about a time when you had to work with a difficult team member. How did you handle the situation?',
        tags: ['Team Collaboration', 'Conflict Resolution', 'Communication'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'Describe the team dynamics and challenges',
          task: 'Your role in improving the working relationship',
          action: 'Specific steps taken to address the situation',
          result: 'Outcome and improved team effectiveness'
        } as STARGuidance
      },
      {
        type: 'behavioral',
        question: 'Describe a situation where you had to meet a tight deadline with limited resources.',
        tags: ['Time Management', 'Resource Management', 'Prioritization'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'Context of the deadline and resource constraints',
          task: 'What needed to be accomplished',
          action: 'How you managed time and resources effectively',
          result: 'Whether you met the deadline and lessons learned'
        } as STARGuidance
      }
    ];

    // Seed technical questions
    technicalQuestions.forEach(q => {
      const id = randomUUID();
      this.questions.set(id, { ...q, id });
    });

    // Seed behavioral questions
    behavioralQuestions.forEach(q => {
      const id = randomUUID();
      this.questions.set(id, { ...q, id });
    });
  }

  async getSession(id: string): Promise<Session | undefined> {
    return this.sessions.get(id);
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const id = randomUUID();
    const session: Session = {
      ...insertSession,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.sessions.set(id, session);
    return session;
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session> {
    const session = this.sessions.get(id);
    if (!session) throw new Error('Session not found');
    
    const updatedSession = {
      ...session,
      ...updates,
      updatedAt: new Date(),
    };
    this.sessions.set(id, updatedSession);
    return updatedSession;
  }

  async getQuestionsByType(type: InterviewType): Promise<Question[]> {
    return Array.from(this.questions.values()).filter(q => q.type === type);
  }

  async getQuestion(id: string): Promise<Question | undefined> {
    return this.questions.get(id);
  }

  async createQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const id = randomUUID();
    const question: Question = { ...insertQuestion, id };
    this.questions.set(id, question);
    return question;
  }

  async getResponsesBySession(sessionId: string): Promise<Response[]> {
    return Array.from(this.responses.values()).filter(r => r.sessionId === sessionId);
  }

  async createResponse(insertResponse: InsertResponse): Promise<Response> {
    const id = randomUUID();
    const response: Response = {
      ...insertResponse,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.responses.set(id, response);
    return response;
  }

  async updateResponse(id: string, updates: Partial<Response>): Promise<Response> {
    const response = this.responses.get(id);
    if (!response) throw new Error('Response not found');
    
    const updatedResponse = {
      ...response,
      ...updates,
      updatedAt: new Date(),
    };
    this.responses.set(id, updatedResponse);
    return updatedResponse;
  }

  async getWgllContent(questionId: string): Promise<WgllContent | undefined> {
    return Array.from(this.wgllContent.values()).find(w => w.questionId === questionId);
  }

  async createWgllContent(insertWgllContent: InsertWgllContent): Promise<WgllContent> {
    const id = randomUUID();
    const content: WgllContent = { ...insertWgllContent, id };
    this.wgllContent.set(id, content);
    return content;
  }
}

export const storage = new MemStorage();
