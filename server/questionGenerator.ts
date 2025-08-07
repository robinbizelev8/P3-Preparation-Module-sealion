import { generateWithBedrock } from './bedrock';
import type { Question, InterviewType, STARGuidance } from '@shared/schema';

// Stage-specific context and objectives
const STAGE_CONTEXTS = {
  'phone-screening': {
    objective: 'Initial screening to assess basic qualifications, cultural fit, and mutual interest',
    focus: 'Basic qualifications, motivation, salary expectations, availability, company knowledge',
    evaluator: 'HR representative or recruiter',
    duration: '15-30 minutes',
    tone: 'Conversational and welcoming'
  },
  'functional-team': {
    objective: 'Assess team collaboration, role-specific skills, and day-to-day work capabilities',
    focus: 'Team dynamics, collaboration skills, role-specific competencies, work style, problem-solving approach',
    evaluator: 'Direct team members and potential colleagues',
    duration: '45-60 minutes',
    tone: 'Collaborative and practical'
  },
  'hiring-manager': {
    objective: 'Evaluate leadership potential, strategic thinking, and long-term fit with team goals',
    focus: 'Leadership experience, strategic thinking, team management, goal alignment, decision-making',
    evaluator: 'Direct manager or department head',
    duration: '45-60 minutes',
    tone: 'Strategic and leadership-focused'
  },
  'subject-matter-expertise': {
    objective: 'Deep dive into technical/functional expertise and specialized knowledge for the role',
    focus: 'Technical skills, domain expertise, problem-solving methodology, industry knowledge, specialized tools',
    evaluator: 'Technical experts, senior specialists, or domain leads',
    duration: '60-90 minutes',
    tone: 'Technical and in-depth'
  },
  'executive-final': {
    objective: 'Final assessment of cultural fit, vision alignment, and senior-level decision making',
    focus: 'Cultural alignment, company vision, senior-level thinking, organizational impact, long-term potential',
    evaluator: 'C-level executives, senior leadership',
    duration: '30-45 minutes',
    tone: 'Strategic and visionary'
  }
};

// Industry-specific contexts
const INDUSTRY_CONTEXTS: Record<string, {
  commonTechnologies: string;
  challenges: string;
  trends: string;
}> = {
  'technology': {
    commonTechnologies: 'cloud platforms, programming languages, development frameworks, databases, APIs',
    challenges: 'scalability, security, performance optimization, technical debt, innovation',
    trends: 'AI/ML, microservices, DevOps, cloud-native architecture'
  },
  'finance': {
    commonTechnologies: 'trading systems, risk management platforms, regulatory reporting, data analytics',
    challenges: 'regulatory compliance, risk management, data accuracy, security, fraud prevention',
    trends: 'fintech innovation, blockchain, algorithmic trading, digital banking'
  },
  'healthcare': {
    commonTechnologies: 'EHR systems, medical devices, diagnostic tools, patient management systems',
    challenges: 'HIPAA compliance, patient safety, data interoperability, regulatory approval',
    trends: 'telemedicine, AI diagnostics, digital health, interoperability standards'
  },
  'retail': {
    commonTechnologies: 'e-commerce platforms, inventory management, POS systems, supply chain tools',
    challenges: 'seasonal demand, supply chain optimization, customer experience, omnichannel integration',
    trends: 'personalization, mobile commerce, sustainability, supply chain transparency'
  },
  'aviation': {
    commonTechnologies: 'flight management systems, air traffic control, maintenance tracking, passenger systems',
    challenges: 'safety regulations, operational efficiency, passenger experience, maintenance optimization',
    trends: 'sustainable aviation, digital transformation, predictive maintenance, passenger technology'
  },
  'pharmaceutical': {
    commonTechnologies: 'clinical trial management, drug discovery platforms, regulatory systems, manufacturing',
    challenges: 'regulatory compliance, clinical trial efficiency, drug safety, manufacturing quality',
    trends: 'personalized medicine, AI drug discovery, digital therapeutics, real-world evidence'
  }
};

// Detect industry from company name and job description
function detectIndustry(company: string, jobDescription?: string): string {
  const companyLower = company.toLowerCase();
  const jdLower = jobDescription?.toLowerCase() || '';
  const combinedText = `${companyLower} ${jdLower}`;

  // Aviation/Airport
  if (combinedText.includes('airport') || combinedText.includes('aviation') || 
      combinedText.includes('airline') || combinedText.includes('changi')) {
    return 'aviation';
  }
  
  // Healthcare/Medical
  if (combinedText.includes('health') || combinedText.includes('medical') || 
      combinedText.includes('hospital') || combinedText.includes('pharma')) {
    return 'healthcare';
  }
  
  // Finance/Banking
  if (combinedText.includes('bank') || combinedText.includes('financial') || 
      combinedText.includes('investment') || combinedText.includes('trading')) {
    return 'finance';
  }
  
  // Retail/E-commerce
  if (combinedText.includes('retail') || combinedText.includes('ecommerce') || 
      combinedText.includes('shopping') || combinedText.includes('store')) {
    return 'retail';
  }
  
  // Pharmaceutical
  if (combinedText.includes('pharmaceutical') || combinedText.includes('drug') || 
      combinedText.includes('clinical') || combinedText.includes('biotech')) {
    return 'pharmaceutical';
  }
  
  // Default to technology
  return 'technology';
}

// Generate questions using AI based on context
export async function generateDynamicQuestions(
  interviewType: InterviewType,
  position: string,
  company: string,
  jobDescription?: string,
  questionCount: number = 12
): Promise<Question[]> {
  try {
    const industry = detectIndustry(company, jobDescription);
    const stageContext = STAGE_CONTEXTS[interviewType];
    const industryContext = INDUSTRY_CONTEXTS[industry];
    
    const jdContext = jobDescription 
      ? `Job Description Context: ${jobDescription.substring(0, 1500)}...`
      : '';

    const prompt = `Generate ${questionCount} highly relevant interview questions for a ${interviewType} interview stage.

CONTEXT:
Position: ${position}
Company: ${company}
Industry: ${industry}
Interview Stage: ${interviewType}
${jdContext}

STAGE REQUIREMENTS:
Objective: ${stageContext.objective}
Focus Areas: ${stageContext.focus}
Evaluator: ${stageContext.evaluator}
Duration: ${stageContext.duration}
Tone: ${stageContext.tone}

INDUSTRY CONTEXT:
Common Technologies: ${industryContext.commonTechnologies}
Key Challenges: ${industryContext.challenges}
Current Trends: ${industryContext.trends}

INSTRUCTIONS:
1. Generate questions that are specific to the ${interviewType} stage objectives
2. Ensure questions are relevant to ${position} role at ${company}
3. Incorporate ${industry} industry context and challenges
4. Make questions behavioral (STAR method compatible)
5. Mix difficulty levels: 40% medium, 40% hard, 20% easy
6. Include company-specific and industry-specific scenarios where possible
7. Ensure questions assess the key competencies for this interview stage

Return ONLY a JSON array with this exact structure:
[
  {
    "question": "specific question text",
    "tags": ["tag1", "tag2", "tag3"],
    "difficulty": "easy|medium|hard",
    "starGuidance": {
      "situation": "guidance for situation component",
      "task": "guidance for task component", 
      "action": "guidance for action component",
      "result": "guidance for result component"
    }
  }
]

Generate questions that feel authentic to real ${interviewType} interviews at ${company} in the ${industry} industry.`;

    const response = await generateWithBedrock(prompt);
    
    // Clean up response and parse JSON
    let cleanResponse = response.content.trim();
    if (cleanResponse.startsWith('```json')) {
      cleanResponse = cleanResponse.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    }
    
    const generatedQuestions = JSON.parse(cleanResponse);
    
    // Convert to proper Question format with IDs
    const questions: Question[] = generatedQuestions.map((q: any) => ({
      id: `gen-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: interviewType,
      question: q.question,
      tags: q.tags || [],
      difficulty: q.difficulty || 'medium',
      starGuidance: q.starGuidance || {}
    }));
    
    console.log(`Generated ${questions.length} dynamic questions for ${interviewType} stage`);
    return questions;
    
  } catch (error) {
    console.error('Dynamic question generation failed:', error);
    
    // Fallback to basic questions based on stage
    return generateFallbackQuestions(interviewType, position, company, questionCount);
  }
}

// Fallback questions when AI generation fails
function generateFallbackQuestions(
  interviewType: InterviewType,
  position: string,
  company: string,
  questionCount: number
): Question[] {
  const baseQuestions = {
    'phone-screening': [
      'Tell me about yourself and what interests you about this role.',
      'Why are you interested in working at this company?',
      'What are your salary expectations?',
      'When could you start if offered the position?'
    ],
    'functional-team': [
      'Describe your experience working in cross-functional teams.',
      'How do you handle conflicting priorities from different stakeholders?',
      'Tell me about a challenging project you completed as part of a team.',
      'How do you communicate complex information to non-technical colleagues?'
    ],
    'hiring-manager': [
      'Describe your leadership style and how you motivate team members.',
      'Tell me about a time you had to make a difficult decision with limited information.',
      'How do you handle underperforming team members?',
      'Describe a time you had to manage competing priorities and tight deadlines.'
    ],
    'subject-matter-expertise': [
      'Walk me through your approach to solving complex technical problems.',
      'Describe a time you had to learn a new technology quickly.',
      'Tell me about a challenging technical project you led from start to finish.',
      'How do you stay current with industry trends and best practices?'
    ],
    'executive-final': [
      'How do you align your work with the broader company vision and strategy?',
      'Describe a time you drove significant organizational change.',
      'Tell me about your long-term career goals and how this role fits.',
      'How would you contribute to our company culture and values?'
    ]
  };

  const questions = baseQuestions[interviewType] || baseQuestions['functional-team'];
  
  return questions.slice(0, questionCount).map((q, index) => ({
    id: `fallback-${Date.now()}-${index}`,
    type: interviewType,
    question: q,
    tags: ['General', position.split(' ')[0], 'Behavioral'],
    difficulty: index % 3 === 0 ? 'easy' : index % 3 === 1 ? 'medium' : 'hard',
    starGuidance: {
      situation: 'Describe the context and background of your example',
      task: 'Explain your specific role and responsibility',
      action: 'Detail the specific steps you took',
      result: 'Share the measurable outcomes and impact'
    }
  }));
}

// Enhanced question generation for job description integration
export async function enhanceQuestionWithContext(
  baseQuestion: string,
  position: string,
  company: string,
  jobDescription?: string
): Promise<string> {
  if (!jobDescription) return baseQuestion;

  const industry = detectIndustry(company, jobDescription);
  const industryContext = INDUSTRY_CONTEXTS[industry];

  const prompt = `Enhance this interview question by incorporating specific context from the job description while maintaining the original question's intent.

Base Question: "${baseQuestion}"

Position: ${position}
Company: ${company}
Industry: ${industry}
Job Description: ${jobDescription.substring(0, 1000)}...

Industry Context:
- Technologies: ${industryContext.commonTechnologies}
- Challenges: ${industryContext.challenges}
- Trends: ${industryContext.trends}

Instructions:
1. Keep the core question structure and intent
2. Add 1-2 specific details from the job description (technologies, responsibilities, or requirements)
3. Make it feel natural and relevant to the specific role
4. Ensure it remains answerable even if the candidate hasn't worked at this exact company
5. If the job description doesn't relate to the question, return the original question

Return only the enhanced question text, no additional formatting or explanation.`;

  try {
    const response = await generateWithBedrock(prompt);
    return response.content.trim();
  } catch (error) {
    console.log('Question enhancement failed, using original:', error);
    return baseQuestion;
  }
}