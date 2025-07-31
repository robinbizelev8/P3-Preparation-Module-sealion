import { type Session, type Question, type Response, type WgllContent, type JobDescription, type InsertSession, type InsertQuestion, type InsertResponse, type InsertWgllContent, type InsertJobDescription, type InterviewType, type STARGuidance, sessions, questions, responses, wgllContent, jobDescriptions } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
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
  getResponseById(id: string): Promise<Response | undefined>;
  createResponse(response: InsertResponse): Promise<Response>;
  updateResponse(id: string, updates: Partial<Response>): Promise<Response>;
  
  // WGLL content
  getWgllContent(questionId: string): Promise<WgllContent | undefined>;
  createWgllContent(content: InsertWgllContent): Promise<WgllContent>;
  
  // Job Description management
  getJobDescription(id: string): Promise<JobDescription | undefined>;
  getJobDescriptionsByUser(userId: string): Promise<JobDescription[]>;
  createJobDescription(jobDescription: InsertJobDescription): Promise<JobDescription>;
  deleteJobDescription(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  private seedingPromise: Promise<void>;

  constructor() {
    this.seedingPromise = this.seedQuestions();
  }

  private async ensureSeeded() {
    await this.seedingPromise;
  }

  private async seedQuestions() {
    // Stage 1: Phone/Initial Screening (HR)
    const phoneScreeningQuestions: InsertQuestion[] = [
      {
        type: 'phone-screening',
        question: 'Tell me about yourself and what interests you about this role.',
        tags: ['Personal Introduction', 'Role Interest', 'Communication'],
        difficulty: 'easy',
        starGuidance: {
          situation: 'Your current professional background and context',
          task: 'What you\'re looking to achieve in your next role',
          action: 'How your experience aligns with this opportunity',
          result: 'The value you can bring to the organization'
        } as STARGuidance
      },
      {
        type: 'phone-screening',
        question: 'Why are you interested in leaving your current position?',
        tags: ['Career Motivation', 'Professional Growth', 'Change Management'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'Your current role and what\'s driving the change',
          task: 'Professional goals you want to achieve',
          action: 'Steps you\'ve taken to evaluate this decision',
          result: 'How this opportunity fits your career progression'
        } as STARGuidance
      },
      {
        type: 'phone-screening',
        question: 'What are your salary expectations for this role?',
        tags: ['Compensation', 'Negotiation', 'Market Awareness'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'Your research on market rates and role scope',
          task: 'Balancing fair compensation with opportunity value',
          action: 'How you arrived at your expectation range',
          result: 'Flexibility and factors that matter most to you'
        } as STARGuidance
      },
      {
        type: 'phone-screening',
        question: 'Do you have any questions about the company culture or this position?',
        tags: ['Company Research', 'Culture Fit', 'Engagement'],
        difficulty: 'easy',
        starGuidance: {
          situation: 'What you\'ve learned about the company so far',
          task: 'Understanding key aspects important to your success',
          action: 'Specific questions that show your genuine interest',
          result: 'How the answers will influence your decision'
        } as STARGuidance
      }
    ];

    // Stage 2: Functional/Team Interview
    const functionalTeamQuestions: InsertQuestion[] = [
      {
        type: 'functional-team',
        question: 'Describe a time when you had to collaborate with cross-functional teams to deliver a project.',
        tags: ['Cross-functional Collaboration', 'Project Delivery', 'Stakeholder Management'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'The project scope and teams involved',
          task: 'Your role and responsibilities in the collaboration',
          action: 'How you facilitated communication and alignment',
          result: 'Project outcome and what you learned about teamwork'
        } as STARGuidance
      },
      {
        type: 'functional-team',
        question: 'Tell me about a time when you disagreed with a team decision. How did you handle it?',
        tags: ['Conflict Resolution', 'Team Dynamics', 'Advocacy'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'The decision context and your concerns',
          task: 'Balancing team harmony with voicing your perspective',
          action: 'How you presented your viewpoint constructively',
          result: 'The final outcome and impact on team relationships'
        } as STARGuidance
      },
      {
        type: 'functional-team',
        question: 'How do you typically approach mentoring or helping teammates who are struggling?',
        tags: ['Mentoring', 'Team Support', 'Knowledge Sharing'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'A specific instance when a teammate needed support',
          task: 'Your approach to identifying and addressing their needs',
          action: 'Specific mentoring techniques and resources you provided',
          result: 'The teammate\'s improvement and your learning from the experience'
        } as STARGuidance
      },
      {
        type: 'functional-team',
        question: 'Describe your experience working in agile or fast-paced environments.',
        tags: ['Agile Methodology', 'Adaptability', 'Process Improvement'],
        difficulty: 'easy',
        starGuidance: {
          situation: 'The agile environment and its specific challenges',
          task: 'Your role in the agile process and team dynamics',
          action: 'How you adapted and contributed to process improvements',
          result: 'Outcomes achieved and personal growth in agile practices'
        } as STARGuidance
      }
    ];

    // Stage 3: Hiring Manager Interview
    const hiringManagerQuestions: InsertQuestion[] = [
      {
        type: 'hiring-manager',
        question: 'Tell me about a time when you had to lead a project or initiative with limited authority.',
        tags: ['Leadership', 'Influence', 'Project Management'],
        difficulty: 'hard',
        starGuidance: {
          situation: 'The project context and authority limitations you faced',
          task: 'What needed to be accomplished without formal power',
          action: 'How you influenced and motivated others to contribute',
          result: 'Project success and what you learned about leadership'
        } as STARGuidance
      },
      {
        type: 'hiring-manager',
        question: 'Describe a situation where you had to make a difficult decision with incomplete information.',
        tags: ['Decision Making', 'Risk Management', 'Strategic Thinking'],
        difficulty: 'hard',
        starGuidance: {
          situation: 'The decision context and information gaps',
          task: 'The importance and urgency of making the decision',
          action: 'Your decision-making process and risk mitigation',
          result: 'The outcome and lessons learned about decision-making'
        } as STARGuidance
      },
      {
        type: 'hiring-manager',
        question: 'How do you prioritize your work when everything seems urgent?',
        tags: ['Prioritization', 'Time Management', 'Strategic Focus'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'A time when you faced competing urgent priorities',
          task: 'The challenge of determining what truly mattered most',
          action: 'Your framework for prioritization and stakeholder communication',
          result: 'How your approach led to successful outcomes'
        } as STARGuidance
      },
      {
        type: 'hiring-manager',
        question: 'Tell me about a time when you identified and drove a process improvement.',
        tags: ['Process Improvement', 'Innovation', 'Change Management'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'The inefficient process you identified',
          task: 'Your role in recognizing and addressing the problem',
          action: 'How you developed and implemented the improvement',
          result: 'Measurable impact and adoption across the organization'
        } as STARGuidance
      }
    ];

    // Stage 4: Technical/Specialist Interview
    const technicalSpecialistQuestions: InsertQuestion[] = [
      {
        type: 'technical-specialist',
        question: 'Walk me through your approach to solving a complex technical problem from start to finish.',
        tags: ['Problem Solving', 'Technical Analysis', 'Methodology'],
        difficulty: 'hard',
        starGuidance: {
          situation: 'A specific complex technical challenge you faced',
          task: 'Your responsibility for finding the solution',
          action: 'Your systematic approach and technical techniques used',
          result: 'The solution\'s effectiveness and broader technical impact'
        } as STARGuidance
      },
      {
        type: 'technical-specialist',
        question: 'Describe a time when you had to learn a new technology quickly to meet project requirements.',
        tags: ['Learning Agility', 'Technology Adoption', 'Self-Development'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'The project need and unfamiliar technology involved',
          task: 'The timeline and depth of knowledge required',
          action: 'Your learning strategy and knowledge acquisition process',
          result: 'How quickly you became productive and project success'
        } as STARGuidance
      },
      {
        type: 'technical-specialist',
        question: 'Tell me about a time when you had to debug a critical system failure.',
        tags: ['Debugging', 'System Analysis', 'Incident Response'],
        difficulty: 'hard',
        starGuidance: {
          situation: 'The system failure and its business impact',
          task: 'Your role in the incident response and investigation',
          action: 'Your debugging methodology and tools used',
          result: 'Resolution time and measures taken to prevent recurrence'
        } as STARGuidance
      },
      {
        type: 'technical-specialist',
        question: 'How do you ensure code quality and maintainability in your projects?',
        tags: ['Code Quality', 'Best Practices', 'Technical Standards'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'A project where code quality was particularly important',
          task: 'Your responsibility for maintaining high standards',
          action: 'Specific practices, tools, and processes you implemented',
          result: 'Long-term benefits and impact on team productivity'
        } as STARGuidance
      }
    ];

    // Stage 5: Executive/Final Round
    const executiveFinalQuestions: InsertQuestion[] = [
      {
        type: 'executive-final',
        question: 'How do you see yourself contributing to our company\'s long-term strategic goals?',
        tags: ['Strategic Vision', 'Company Alignment', 'Long-term Impact'],
        difficulty: 'hard',
        starGuidance: {
          situation: 'Your understanding of the company\'s strategic direction',
          task: 'Identifying where you can make the most significant impact',
          action: 'Specific contributions and initiatives you would drive',
          result: 'Expected outcomes and value creation for the organization'
        } as STARGuidance
      },
      {
        type: 'executive-final',
        question: 'Describe a time when you influenced a major business decision or change.',
        tags: ['Business Impact', 'Influence', 'Strategic Thinking'],
        difficulty: 'hard',
        starGuidance: {
          situation: 'The business context and decision point',
          task: 'Your role in shaping the decision or change',
          action: 'How you built consensus and drove the initiative',
          result: 'Business impact and lessons learned about organizational influence'
        } as STARGuidance
      },
      {
        type: 'executive-final',
        question: 'What questions do you have about our company culture and leadership philosophy?',
        tags: ['Cultural Alignment', 'Leadership Style', 'Mutual Fit'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'Your observations about the company culture so far',
          task: 'Understanding how you\'ll thrive in this environment',
          action: 'Thoughtful questions that demonstrate cultural awareness',
          result: 'How the answers will influence your commitment and approach'
        } as STARGuidance
      },
      {
        type: 'executive-final',
        question: 'Where do you see your career in the next 3-5 years, and how does this role fit?',
        tags: ['Career Vision', 'Growth Planning', 'Mutual Investment'],
        difficulty: 'medium',
        starGuidance: {
          situation: 'Your current career trajectory and aspirations',
          task: 'Aligning personal growth with organizational needs',
          action: 'How this role accelerates your development',
          result: 'Mutual benefits and long-term value creation'
        } as STARGuidance
      }
    ];

    // Seed all question types
    await this.seedQuestionsToDatabase([
      ...phoneScreeningQuestions,
      ...functionalTeamQuestions, 
      ...hiringManagerQuestions,
      ...technicalSpecialistQuestions, 
      ...executiveFinalQuestions
    ]);
  }

  private async seedQuestionsToDatabase(questionList: InsertQuestion[]) {
    try {
      // Check if questions already exist to avoid duplicates
      const existingQuestions = await db.select().from(questions).limit(1);
      if (existingQuestions.length > 0) {
        return; // Questions already seeded
      }

      // Insert all questions
      await db.insert(questions).values(questionList);
    } catch (error) {
      console.log('Questions may already be seeded:', error);
    }
  }

  async getSession(id: string): Promise<Session | undefined> {
    const [session] = await db.select().from(sessions).where(eq(sessions.id, id));
    return session || undefined;
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const [session] = await db
      .insert(sessions)
      .values(insertSession)
      .returning();
    return session;
  }

  async updateSession(id: string, updates: Partial<Session>): Promise<Session> {
    const [session] = await db
      .update(sessions)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(sessions.id, id))
      .returning();
    
    if (!session) throw new Error('Session not found');
    return session;
  }

  async getQuestionsByType(type: InterviewType): Promise<Question[]> {
    await this.ensureSeeded();
    return await db.select().from(questions).where(eq(questions.type, type));
  }

  async getQuestion(id: string): Promise<Question | undefined> {
    const [question] = await db.select().from(questions).where(eq(questions.id, id));
    return question || undefined;
  }

  async createQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const [question] = await db
      .insert(questions)
      .values(insertQuestion)
      .returning();
    return question;
  }

  async getResponsesBySession(sessionId: string): Promise<Response[]> {
    return await db.select().from(responses).where(eq(responses.sessionId, sessionId));
  }

  async getResponseById(id: string): Promise<Response | undefined> {
    const [response] = await db.select().from(responses).where(eq(responses.id, id));
    return response || undefined;
  }

  async createResponse(insertResponse: InsertResponse): Promise<Response> {
    const [response] = await db
      .insert(responses)
      .values(insertResponse)
      .returning();
    return response;
  }

  async updateResponse(id: string, updates: Partial<Response>): Promise<Response> {
    const [response] = await db
      .update(responses)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(responses.id, id))
      .returning();
    
    if (!response) throw new Error('Response not found');
    return response;
  }

  async getWgllContent(questionId: string): Promise<WgllContent | undefined> {
    const [content] = await db.select().from(wgllContent).where(eq(wgllContent.questionId, questionId));
    return content || undefined;
  }

  async createWgllContent(insertWgllContent: InsertWgllContent): Promise<WgllContent> {
    const [content] = await db
      .insert(wgllContent)
      .values(insertWgllContent)
      .returning();
    return content;
  }

  async getJobDescription(id: string): Promise<JobDescription | undefined> {
    const [jobDescription] = await db.select().from(jobDescriptions).where(eq(jobDescriptions.id, id));
    return jobDescription || undefined;
  }

  async getJobDescriptionsByUser(userId: string): Promise<JobDescription[]> {
    return await db.select().from(jobDescriptions).where(eq(jobDescriptions.userId, userId));
  }

  async createJobDescription(insertJobDescription: InsertJobDescription): Promise<JobDescription> {
    const [jobDescription] = await db
      .insert(jobDescriptions)
      .values(insertJobDescription)
      .returning();
    return jobDescription;
  }

  async deleteJobDescription(id: string): Promise<void> {
    await db.delete(jobDescriptions).where(eq(jobDescriptions.id, id));
  }
}

export const storage = new DatabaseStorage();
