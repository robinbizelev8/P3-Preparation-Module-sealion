import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, TrendingUp, MessageSquare, BarChart, Star, CheckCircle, Target, BookOpen } from "lucide-react";

export default function WGLL() {
  const { sessionId } = useParams();
  const [, setLocation] = useLocation();

  const { data: session } = useQuery({
    queryKey: ['/api/sessions', sessionId],
    enabled: !!sessionId,
  });

  const { data: responses } = useQuery({
    queryKey: ['/api/responses/session', sessionId],
    enabled: !!sessionId,
  });

  const { data: questions } = useQuery({
    queryKey: ['/api/questions', session?.interviewType],
    queryFn: async () => {
      if (!session?.interviewType) return [];
      const response = await fetch(`/api/questions?type=${session.interviewType}`);
      return response.json();
    },
    enabled: !!session?.interviewType,
  });

  if (!session || !responses || !questions) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900">Loading WGLL Content...</h2>
          </div>
        </main>
      </div>
    );
  }

  const interviewTypeDisplay = {
    'phone-screening': 'Phone/Initial Screening (HR)',
    'functional-team': 'Functional/Team Interview',
    'hiring-manager': 'Hiring Manager Interview',
    'technical-specialist': 'Technical/Specialist Interview',
    'executive-final': 'Executive/Final Round'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation(`/review/${sessionId}`)}
            className="mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Review
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">What Good Looks Like (WGLL)</h1>
            <p className="text-gray-600 mt-2">
              {session?.interviewType ? interviewTypeDisplay[session.interviewType as keyof typeof interviewTypeDisplay] : 'Interview'} - Expert guidance and model answers
            </p>
          </div>
        </div>

        {/* Overview Card */}
        <Card className="mb-8 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="w-6 h-6 text-purple-600" />
              <span>Premium Content Unlocked</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Congratulations on completing your practice session! You now have access to expert-level content 
              that will help you understand what high-performing candidates do differently.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 text-center">
                <TrendingUp className="w-8 h-8 text-warning-yellow mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">Model Answers</h3>
                <p className="text-sm text-gray-600">See exemplary responses</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <MessageSquare className="w-8 h-8 text-primary-blue mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">Communication Tips</h3>
                <p className="text-sm text-gray-600">Advanced techniques</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <BarChart className="w-8 h-8 text-success-green mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">Performance Analysis</h3>
                <p className="text-sm text-gray-600">Industry benchmarks</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expert Model Answers */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="w-6 h-6 text-warning-yellow" />
              <span>Expert Model Answers</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {Array.isArray(responses) && responses.slice(0, 3).map((response: any, index: number) => {
                const question = questions?.find((q: any) => q.id === response.questionId);
                if (!question) return null;

                return (
                  <div key={response.id} className="border rounded-lg p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">
                        Example Question: {question.question}
                      </h4>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {question.tags?.map((tag: string) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 mb-4">
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-2" />
                        Expert Model Answer
                      </h5>
                      <p className="text-gray-700 leading-relaxed">
                        {getModelAnswer(question.type, question.tags?.[0] || 'General')}
                      </p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Target className="w-4 h-4 text-green-600 mr-2" />
                        Key Success Factors
                      </h5>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {getSuccessFactors(question.type).map((factor, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            {factor}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Communication Excellence */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="w-6 h-6 text-primary-blue" />
              <span>Communication Excellence</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Voice & Tone</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Speak with confidence and conviction</li>
                  <li>• Use active voice and specific examples</li>
                  <li>• Maintain professional enthusiasm</li>
                  <li>• Pause strategically for emphasis</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Structure & Flow</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Start with clear context setting</li>
                  <li>• Use transitional phrases between points</li>
                  <li>• Build to impactful conclusions</li>
                  <li>• Summarize key takeaways</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Benchmarks */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart className="w-6 h-6 text-success-green" />
              <span>Performance Benchmarks</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gradient-to-b from-green-50 to-green-100 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">4.2+</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Top Performer Score</div>
                <div className="text-xs text-gray-600">Industry benchmark for excellent candidates</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-b from-blue-50 to-blue-100 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">90s</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Optimal Response Time</div>
                <div className="text-xs text-gray-600">Sweet spot for detailed yet concise answers</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-b from-purple-50 to-purple-100 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">85%</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Success Rate</div>
                <div className="text-xs text-gray-600">Of candidates who follow WGLL guidance</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-center space-x-4">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => setLocation(`/review/${sessionId}`)}
          >
            Back to Review
          </Button>
          <Button 
            size="lg"
            onClick={() => setLocation('/')}
          >
            Start New Session
          </Button>
        </div>
      </main>
    </div>
  );
}

// Helper functions for generating expert content
function getModelAnswer(interviewType: string, tag: string): string {
  const modelAnswers = {
    'hiring-manager': {
      'Leadership': "In my previous role as Director of Business Development, I led a cross-functional team through a complex market expansion project. The situation required strong leadership without formal authority over several departments. I started by establishing a clear vision and getting buy-in from all stakeholders. I held weekly alignment meetings, created transparent communication channels, and celebrated early wins to maintain momentum. The project resulted in a 40% increase in market share within 18 months, and the collaborative approach I established became a template for future initiatives.",
      'Decision Making': "When facing the decision to enter the Asian pharmaceutical market, I had limited competitive intelligence and tight timelines. I assembled a rapid assessment team, gathered data from multiple sources including industry contacts and market research, and created a decision matrix weighing risks against potential returns. I made the call to proceed with a phased approach, starting with strategic partnerships. This measured risk-taking resulted in $15M in additional revenue within two years and established our presence in three new markets.",
      'Strategic Thinking': "I identified an opportunity to leverage our pharmaceutical expertise in adjacent healthcare markets. Through systematic market analysis and stakeholder interviews, I developed a comprehensive strategy that included partnership identification, resource allocation, and risk mitigation. I presented this to the executive team with clear ROI projections and implementation timelines. The strategy was approved and generated $25M in new revenue streams over three years."
    },
    'functional-team': {
      'Team Collaboration': "During a critical product launch, I worked closely with R&D, regulatory affairs, and marketing teams. I initiated regular cross-functional meetings, created shared project dashboards, and established clear communication protocols. When conflicts arose over resource allocation, I facilitated compromise solutions that met everyone's core needs. My collaborative approach helped us launch two weeks ahead of schedule and 15% under budget.",
      'Communication': "When presenting complex regulatory requirements to non-technical stakeholders, I developed a systematic approach using visual aids, real-world analogies, and structured Q&A sessions. I created summary documents with key takeaways and action items. This approach improved stakeholder understanding by 80% and reduced compliance-related delays by 60%.",
      'Problem Solving': "When our primary supplier faced quality issues, I assembled a rapid response team and implemented a dual-track solution approach. We worked with the existing supplier on immediate remediation while simultaneously qualifying backup suppliers. This strategy maintained production continuity and actually improved our supply chain resilience long-term."
    }
  };

  return modelAnswers[interviewType as keyof typeof modelAnswers]?.[tag as keyof typeof modelAnswers[keyof typeof modelAnswers]] || 
    "Expert candidates demonstrate deep preparation, specific examples, and clear impact metrics. They structure responses logically, show authentic passion for the role, and connect their experience directly to the company's needs. They ask thoughtful questions and maintain professional confidence throughout the conversation.";
}

function getSuccessFactors(interviewType: string): string[] {
  const factors = {
    'hiring-manager': [
      "Demonstrate strategic thinking with concrete examples",
      "Show measurable leadership impact and team development",
      "Balance confidence with humility and continuous learning",
      "Connect past experiences to future company objectives"
    ],
    'functional-team': [
      "Showcase collaborative problem-solving abilities",
      "Provide specific examples of cross-functional success",
      "Demonstrate adaptability and communication skills",
      "Show alignment with team values and culture"
    ],
    'technical-specialist': [
      "Display deep technical expertise with practical applications",
      "Show systematic problem-solving methodology",
      "Balance technical depth with business impact",
      "Demonstrate continuous learning and technology awareness"
    ]
  };

  return factors[interviewType as keyof typeof factors] || [
    "Provide specific, quantifiable examples",
    "Show clear problem-solving methodology",
    "Demonstrate alignment with role requirements",
    "Express genuine enthusiasm for the opportunity"
  ];
}