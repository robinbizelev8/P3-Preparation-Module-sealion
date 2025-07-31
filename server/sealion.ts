// Sea Lion API integration for AI-powered feedback
const SEA_LION_API_URL = "https://api.sea-lion.ai/v1/chat/completions";
const SEA_LION_API_KEY = process.env.SEA_LION_API_KEY || "";

interface FeedbackRequest {
  questionText: string;
  responseText: string;
  interviewStage: string;
  jobDescription?: string;
  position?: string;
  company?: string;
}

interface FeedbackResponse {
  overall: string;
  items: Array<{ type: 'positive' | 'improvement', message: string }>;
  starCompliance: {
    situation: boolean;
    task: boolean;
    action: boolean;
    result: boolean;
  };
  score: number;
  evaluationScores: {
    technicalDepth: number;
    problemSolving: number;
    communication: number;
    leadershipImpact: number;
    resultsFocused: number;
  };
  suggestions: string[];
}

export async function generateAIFeedback(request: FeedbackRequest): Promise<FeedbackResponse> {
  const {
    questionText,
    responseText,
    interviewStage,
    jobDescription,
    position,
    company
  } = request;

  // Build context-aware prompt
  const prompt = `You are an expert interview coach providing detailed feedback on interview responses. 
Analyze the candidate's response using the STAR framework (Situation, Task, Action, Result) and provide constructive feedback.

Interview Context:
- Stage: ${interviewStage}
- Position: ${position || 'Not specified'}
- Company: ${company || 'Not specified'}
${jobDescription ? `- Job Description: ${jobDescription.substring(0, 500)}...` : ''}

Question: "${questionText}"

Candidate's Response: "${responseText}"

Please analyze this response and provide detailed feedback in the following JSON format:
{
  "overall": "Brief overall assessment (2-3 sentences)",
  "items": [
    {"type": "positive", "message": "Specific positive aspect"},
    {"type": "improvement", "message": "Specific area for improvement"}
  ],
  "starCompliance": {
    "situation": boolean,
    "task": boolean, 
    "action": boolean,
    "result": boolean
  },
  "score": number (1-10),
  "evaluationScores": {
    "technicalDepth": number (1-5),
    "problemSolving": number (1-5),
    "communication": number (1-5),
    "leadershipImpact": number (1-5),
    "resultsFocused": number (1-5)
  },
  "suggestions": ["Specific actionable suggestion 1", "Specific actionable suggestion 2"]
}

Return only the JSON object, no additional text.`;

  try {
    const response = await fetch(SEA_LION_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SEA_LION_API_KEY}`
      },
      body: JSON.stringify({
        model: "aisingapore/Gemma-SEA-LION-v3-9B-IT",
        messages: [
          {
            role: "system",
            content: "You are an expert interview coach providing detailed feedback on interview responses. Analyze responses using the STAR framework and provide constructive feedback in JSON format only."
          },
          {
            role: "user", 
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.3
      })
    });

    if (!response.ok) {
      throw new Error(`Sea Lion API error: ${response.status} ${response.statusText}`);
    }

    const responseData = await response.json();
    const aiResponse = responseData.choices[0]?.message?.content || "";
    
    try {
      // Clean up the AI response (remove markdown code blocks if present)
      let cleanResponse = aiResponse.trim();
      if (cleanResponse.startsWith('```json')) {
        cleanResponse = cleanResponse.replace(/```json\s*/, '').replace(/\s*```$/, '');
      } else if (cleanResponse.startsWith('```')) {
        cleanResponse = cleanResponse.replace(/```\s*/, '').replace(/\s*```$/, '');
      }
      
      // Try to parse as JSON
      const feedback = JSON.parse(cleanResponse);
      
      // Validate and ensure all required fields
      const evaluationScores = feedback.evaluationScores || {};
      
      // Generate basic evaluation scores if not provided by AI
      const baseScore = Math.min(Math.max(feedback.score || 5, 1), 10);
      const normalizedScore = Math.ceil(baseScore / 2); // Convert 1-10 to 1-5 scale
      
      return {
        overall: feedback.overall || "Response analyzed successfully.",
        items: Array.isArray(feedback.items) ? feedback.items : [],
        starCompliance: {
          situation: feedback.starCompliance?.situation || false,
          task: feedback.starCompliance?.task || false,
          action: feedback.starCompliance?.action || false,
          result: feedback.starCompliance?.result || false
        },
        score: baseScore,
        evaluationScores: {
          technicalDepth: evaluationScores.technicalDepth || normalizedScore,
          problemSolving: evaluationScores.problemSolving || normalizedScore,
          communication: evaluationScores.communication || normalizedScore,
          leadershipImpact: evaluationScores.leadershipImpact || normalizedScore,
          resultsFocused: evaluationScores.resultsFocused || normalizedScore
        },
        suggestions: Array.isArray(feedback.suggestions) ? feedback.suggestions : []
      };
    } catch (parseError) {
      // Fallback if JSON parsing fails
      console.warn("Failed to parse AI response as JSON, using fallback format");
      return generateFallbackFeedback(responseText, aiResponse);
    }

  } catch (error) {
    console.error("Error generating AI feedback:", error);
    
    // Provide meaningful error feedback instead of failing silently
    return {
      overall: "Unable to generate AI feedback at this time. Please try again later.",
      items: [
        {
          type: "improvement",
          message: "AI feedback service temporarily unavailable. Your response has been saved."
        }
      ],
      starCompliance: {
        situation: false,
        task: false,
        action: false,
        result: false
      },
      score: 5,
      evaluationScores: {
        technicalDepth: 3,
        problemSolving: 3,
        communication: 3,
        leadershipImpact: 3,
        resultsFocused: 3
      },
      suggestions: [
        "Try recording your response again",
        "Ensure you address all parts of the question",
        "Consider using the STAR framework for structured responses"
      ]
    };
  }
}

function generateFallbackFeedback(responseText: string, aiResponse: string): FeedbackResponse {
  // Basic analysis when JSON parsing fails
  const wordCount = responseText.trim().split(/\s+/).length;
  const lowerText = responseText.toLowerCase();
  
  // Simple STAR detection
  const starCompliance = {
    situation: lowerText.includes('situation') || lowerText.includes('context') || lowerText.includes('background'),
    task: lowerText.includes('task') || lowerText.includes('objective') || lowerText.includes('goal'),
    action: lowerText.includes('action') || lowerText.includes('did') || lowerText.includes('implemented'),
    result: lowerText.includes('result') || lowerText.includes('outcome') || lowerText.includes('impact')
  };

  const starScore = Object.values(starCompliance).filter(Boolean).length;
  const lengthScore = Math.min(wordCount / 50, 4); // Up to 4 points for length
  const totalScore = Math.round((starScore + lengthScore) * 1.2);

  return {
    overall: aiResponse.substring(0, 200) + "...",
    items: [
      {
        type: wordCount > 30 ? "positive" : "improvement",
        message: wordCount > 30 ? "Good response length" : "Consider providing more detail"
      },
      {
        type: starScore >= 2 ? "positive" : "improvement", 
        message: starScore >= 2 ? "Shows good structure" : "Try using the STAR framework"
      }
    ],
    starCompliance,
    score: Math.min(Math.max(totalScore, 1), 10),
    evaluationScores: {
      technicalDepth: Math.min(Math.max(starScore, 1), 5),
      problemSolving: Math.min(Math.max(lengthScore, 1), 5),
      communication: Math.min(Math.max(wordCount / 20, 1), 5),
      leadershipImpact: Math.min(Math.max(starScore, 1), 5),
      resultsFocused: Math.min(Math.max(starScore, 1), 5)
    },
    suggestions: [
      "Structure your response using STAR framework",
      "Provide specific examples and metrics",
      "Practice articulating your thought process clearly"
    ]
  };
}

// Enhanced feedback for job description context
export async function generateContextualFeedback(
  request: FeedbackRequest & { jobDescriptionText?: string }
): Promise<FeedbackResponse> {
  if (request.jobDescriptionText) {
    // Enhanced prompt with job description context
    const enhancedRequest = {
      ...request,
      jobDescription: request.jobDescriptionText
    };
    
    return generateAIFeedback(enhancedRequest);
  }
  
  return generateAIFeedback(request);
}