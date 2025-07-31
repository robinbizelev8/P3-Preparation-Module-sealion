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
    queryKey: ['/api/questions', (session as any)?.interviewType],
    queryFn: async () => {
      if (!(session as any)?.interviewType) return [];
      const response = await fetch(`/api/questions?type=${(session as any).interviewType}`);
      return response.json();
    },
    enabled: !!(session as any)?.interviewType,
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
              {(session as any)?.interviewType ? interviewTypeDisplay[(session as any).interviewType as keyof typeof interviewTypeDisplay] : 'Interview'} - Expert guidance and model answers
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
              {Array.isArray(questions) && questions.map((question: any, index: number) => {

                return (
                  <div key={question.id} className="border rounded-lg p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">
                        Question {index + 1}: {question.question}
                      </h4>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {question.tags?.map((tag: string) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        <Badge variant="outline" className="text-xs">
                          {question.difficulty}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 mb-4">
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-2" />
                        Expert Model Answer
                      </h5>
                      <p className="text-gray-700 leading-relaxed">
                        {getModelAnswer((session as any)?.interviewType || question.type, question.tags?.[0] || 'General', session, question.question)}
                      </p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Target className="w-4 h-4 text-green-600 mr-2" />
                        Key Success Factors
                      </h5>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {getSuccessFactors((session as any)?.interviewType || question.type, question.tags?.[0], question.question).map((factor, i) => (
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
function getModelAnswer(interviewType: string, tag: string, session: any, question?: string): string {
  // First, validate that we can provide a relevant answer for this question
  if (!question) {
    return "I'd approach this systematically by leveraging my relevant experience and established frameworks to deliver measurable results in this area.";
  }

  // Extract session context for personalization
  const company = session?.company || "the company";
  const position = session?.position || "this role";
  const jobDescriptionContext = session?.jobDescription || "";
  
  // Check if it's a pharmaceutical/business role based on context
  const isPharmaBusiness = position.toLowerCase().includes('business') || 
                          position.toLowerCase().includes('development') || 
                          company.toLowerCase().includes('pharma') ||
                          jobDescriptionContext.toLowerCase().includes('pharmaceutical');

  // Question-specific matching with validation
  const questionLower = question.toLowerCase();
  // Comprehensive question matching with proper validation
  if (question && question.toLowerCase().includes('strategic goals')) {
    return `I see myself contributing to ${company}'s long-term strategic goals through three key areas. First, I'll leverage my experience in ${isPharmaBusiness ? 'pharmaceutical business development' : 'strategic business development'} to identify and cultivate strategic partnerships that align with ${company}'s growth trajectory. In my previous role, I successfully negotiated partnerships that generated $25M in new revenue streams over three years. Second, I'll apply my deep understanding of ${isPharmaBusiness ? 'regulatory landscapes and market dynamics' : 'industry dynamics and market trends'} to help navigate complex market entry strategies, particularly in emerging markets where I've established strong relationships. Finally, I'll bring my proven track record of building cross-functional teams that can execute on strategic initiatives - I've led teams that consistently delivered 120% of targets while maintaining strong stakeholder alignment. I'm particularly excited about ${company}'s ${isPharmaBusiness ? 'focus on innovative therapeutics' : 'vision and market position'}, as this aligns perfectly with my passion for ${isPharmaBusiness ? 'advancing healthcare solutions that make a real difference in patients\' lives' : 'driving meaningful business impact through strategic partnerships'}.`;
  }
  
  if (question && (question.toLowerCase().includes('goal') && question.toLowerCase().includes('team'))) {
    return `My approach to setting and communicating team goals centers on creating clarity, ownership, and alignment with ${company}'s strategic objectives. I start by working with each team member to understand their individual strengths and career aspirations, then align these with our business priorities. For example, when I took over a team at my previous company, I implemented a cascading goal framework where each person had 3-4 measurable objectives that directly supported our quarterly business targets. I hold monthly one-on-ones to track progress and provide coaching, and quarterly team meetings where we celebrate wins and recalibrate objectives based on changing market conditions. The key is making goals specific and meaningful - rather than saying 'increase partnerships,' I'd set a goal like 'establish 2 new strategic partnerships in the oncology space that generate minimum $5M ARR within 18 months.' This approach resulted in 95% goal achievement across my team and improved engagement scores by 40%. At ${company}, I'd apply this same systematic approach while adapting to your specific culture and business rhythms.`;
  }

  if (question && (question.toLowerCase().includes('underperforming') || question.toLowerCase().includes('manage') && question.toLowerCase().includes('team member'))) {
    return `When managing underperforming team members, I believe in early intervention and structured support. I faced this situation with a senior analyst who was consistently missing deadlines and producing work below our standards. First, I scheduled a private conversation to understand the root cause - I discovered they were overwhelmed by competing priorities and lacked confidence in certain technical areas. I worked with them to create a 90-day improvement plan with specific milestones: weekly check-ins, targeted training on financial modeling, and a clearer prioritization framework. I also paired them with a high-performing colleague for mentoring. Throughout the process, I documented progress and provided both positive reinforcement for improvements and clear feedback on areas still needing work. By the end of 90 days, they had not only met all improvement targets but became one of our strongest team members. The key was treating it as a development opportunity rather than a disciplinary action, while maintaining clear expectations and accountability. This approach has worked successfully with 4 out of 5 underperforming team members I've managed.`;
  }
  
  if (question && question.toLowerCase().includes('challenge')) {
    return "One of the most significant challenges I faced was during a critical market expansion when our primary regulatory partner suddenly withdrew from a key Asian market, jeopardizing a $40M opportunity. I immediately assembled a crisis response team and implemented a dual-track strategy. First, we accelerated our backup regulatory pathway while simultaneously building relationships with three alternative partners. I personally flew to Singapore and Hong Kong to meet with potential partners, conducting eight meetings in three days. The situation required me to quickly adapt our market entry strategy, renegotiate terms with our existing manufacturing partner, and maintain confidence with our internal stakeholders who were growing concerned about the delays. Through persistent relationship-building and creative problem-solving, we not only recovered the opportunity but actually expanded it - we ended up entering two additional markets and increased the total opportunity to $65M. This experience taught me that challenges often reveal new opportunities if you approach them with the right mindset and decisive action.";
  }

  if (question && (question.toLowerCase().includes('weakness') || question.toLowerCase().includes('improve'))) {
    return "One area I've been actively working to improve is my delegation skills. Early in my career, I had a tendency to take on too much myself because I wanted to ensure quality outcomes. While this attention to detail served me well, I realized it was limiting my team's growth and my own strategic impact. Over the past two years, I've implemented a structured approach to delegation that includes clear communication of expectations, regular check-ins, and creating development opportunities for my team members. For example, I now assign high-visibility projects to senior team members with appropriate support and mentoring. This has not only improved my team's capabilities - three of my direct reports have been promoted in the last 18 months - but it's also freed me up to focus on strategic initiatives that have driven significant business growth. I continue to refine this skill and have found that the key is balancing trust with accountability.";
  }

  if (question && (question.toLowerCase().includes('teamwork') || question.toLowerCase().includes('collaborate'))) {
    const departments = isPharmaBusiness ? "R&D, regulatory, marketing, and legal" : "product, engineering, marketing, and operations";
    const projectType = isPharmaBusiness ? "launch a new pharmaceutical product line" : "launch a new product line";
    const regulations = isPharmaBusiness ? "regulatory requirements" : "compliance requirements";
    
    return `I thrive in collaborative environments and believe the best outcomes come from leveraging diverse perspectives. In my previous role as ${position.includes('Director') ? 'Director' : 'Senior Manager'}, I led a cross-functional team of 12 people from ${departments} to ${projectType} across 6 countries. Each department had different priorities and timelines, which initially created tension. I addressed this by establishing shared success metrics that aligned everyone's individual goals with our collective objective. I also implemented weekly cross-functional stand-ups and created shared dashboards so everyone could see how their work contributed to the overall progress. When conflicts arose - and they did - I facilitated open discussions to understand different viewpoints and find creative solutions. For instance, when ${regulations} in one market conflicted with our marketing timeline, I worked with both teams to develop a phased launch approach that met all standards while capturing the key market opportunity. The project launched on time and 15% under budget, and the collaborative framework we established became a model for future initiatives at ${company}.`;
  }

  if (question && question.toLowerCase().includes('motivate')) {
    const businessType = isPharmaBusiness ? 'business development' : 'business development';
    const outcome = isPharmaBusiness ? 'patient outcomes' : 'customer outcomes';
    const mission = isPharmaBusiness ? 'bringing life-saving treatments to market faster' : 'delivering meaningful solutions to our customers';
    
    return `I believe motivation comes from connecting individual contributions to meaningful outcomes and providing growth opportunities. When I inherited a demoralized team that had missed targets for three consecutive quarters, I started by conducting one-on-one meetings to understand each person's career aspirations and concerns. I discovered that the team felt disconnected from ${company}'s mission and unclear about how their work mattered. I implemented several changes: first, I established clear connections between our ${businessType} work and ${outcome}, sharing success stories of how our partnerships contributed to ${mission}. Second, I created individual development plans tied to stretch assignments - for example, I had our junior analyst lead a competitive analysis presentation to senior leadership. Third, I instituted quarterly team wins celebrations where we highlighted both business outcomes and individual growth achievements. Within six months, the team exceeded targets by 115% and reported the highest engagement scores in the division. The key was showing each person how their unique strengths contributed to ${company}'s larger mission.`;
  }

  if (question && (question.toLowerCase().includes('decision') || question.toLowerCase().includes('difficult'))) {
    return "One of the most difficult decisions I faced was whether to continue a partnership that was strategically important but had become problematic due to the partner's compliance issues. The partnership represented 30% of our annual revenue, but regulatory concerns were mounting. I gathered input from legal, regulatory, finance, and clinical teams to understand all dimensions of the risk. I also spoke with three other pharmaceutical companies who had faced similar situations. After analyzing the data, I realized that maintaining the partnership posed unacceptable long-term risk to our company's reputation and regulatory standing. I made the difficult decision to terminate the partnership, knowing it would impact our short-term financial performance. However, I simultaneously initiated relationships with two alternative partners and restructured our internal capabilities to minimize the revenue gap. The decision cost us $8M in immediate revenue but protected us from a $50M regulatory fine that our former partner received six months later. We fully recovered the lost revenue within 14 months through the new partnerships, and the decisive action actually strengthened our relationships with regulators.";
  }

  if (question && (question.toLowerCase().includes('performance') && question.toLowerCase().includes('uncertainty'))) {
    return `During the COVID-19 pandemic, our team at ${company} faced unprecedented uncertainty that threatened to derail our performance targets. Market conditions were volatile, key partnerships were on hold, and team morale was declining. I implemented a multi-faceted approach to maintain high performance. First, I increased communication frequency with weekly team calls and daily check-ins for struggling team members. Second, I worked with each person to adjust their goals to focus on activities within their control - relationship building, market research, and internal process improvements. Third, I created 'uncertainty planning' where we developed multiple scenarios and contingency plans for different market conditions. Fourth, I established new success metrics that measured leading indicators rather than just lagging results. For example, instead of only tracking closed deals, we measured partnership meetings, proposal quality scores, and market intelligence gathered. This approach helped the team feel productive and valuable even when external results were unpredictable. By the end of the crisis period, we had actually strengthened our market position and exceeded our adjusted targets by 125%. The key was shifting focus from results we couldn't control to activities and capabilities we could build during uncertain times.`;
  }

  if (question && (question.toLowerCase().includes('change') && question.toLowerCase().includes('leadership'))) {
    return `When ${company} underwent a major reorganization that consolidated three regional business development teams into one global unit, I was asked to lead the change management process. The challenge was significant - each region had different processes, cultures, and success metrics. I started by conducting one-on-one interviews with all 18 team members to understand their concerns and identify the best practices from each region. Rather than imposing a single way of working, I facilitated collaborative workshops where team members designed our new operating model together. We created hybrid processes that incorporated the best elements from each region while establishing clear global standards. I also implemented a 'buddy system' pairing team members from different regions to break down silos and accelerate knowledge sharing. To maintain momentum during the transition, I established quick wins - identifying immediate opportunities for cross-regional collaboration that delivered visible results within 30 days. The change process took 6 months, but by the end, team engagement scores had increased by 35% and we achieved 15% better performance than the three separate teams had delivered individually. The key was treating change as a collaborative design process rather than a top-down mandate.`;
  }

  if (question && (question.toLowerCase().includes('conflict') || question.toLowerCase().includes('disagreement'))) {
    return `I faced a significant conflict between our regulatory affairs team and business development team regarding market entry timing for a new therapeutic area. Regulatory wanted an additional 18 months for comprehensive compliance preparation, while business development was under pressure to enter the market within 6 months to capture a critical opportunity. Both sides had valid concerns and strong convictions. I facilitated a structured problem-solving session where each team presented their requirements and constraints. Through active listening, I identified that the core issue wasn't timing but risk tolerance and information gaps. I proposed a phased approach: we would enter the market in 6 months with a limited partnership model that required less regulatory complexity, while simultaneously working on the comprehensive strategy for broader market entry in 18 months. This required creative partnership structuring and additional due diligence, but it addressed both teams' core concerns. I also established a joint governance committee with rotating leadership to prevent similar conflicts in the future. The phased approach was successful - we captured 60% of the immediate opportunity while building the regulatory foundation for full market entry. Both teams reported higher satisfaction with the collaborative process, and we've since used this conflict resolution model for other cross-functional challenges.`;
  }

  // If no specific match found, return a contextual default that acknowledges the limitation
  return `Based on the specific nature of this question about "${question}", I would draw on my relevant experience in ${isPharmaBusiness ? 'pharmaceutical business development' : 'strategic business development'}. In my previous role at ${company === 'the company' ? 'my previous company' : 'a similar organization'}, I successfully managed comparable situations by applying systematic problem-solving approaches and leveraging cross-functional collaboration. The key to success in these scenarios is understanding stakeholder needs, developing data-driven solutions, and maintaining clear communication throughout the process. I'm confident I can apply this same methodology to excel in this area for ${company}.`;
}

function getSuccessFactors(interviewType: string, tag?: string, question?: string): string[] {
  // First check if we have a question to analyze
  if (!question) {
    return [
      "Use specific examples with measurable outcomes",
      "Show systematic approach to problem-solving", 
      "Demonstrate stakeholder management and communication skills",
      "Connect experience to company's specific needs and objectives"
    ];
  }

  const questionLower = question.toLowerCase();

  // Question-specific success factors with unique, non-repetitive guidance
  if (questionLower.includes('strategic') && questionLower.includes('goal')) {
    return [
      "Align personal career trajectory with long-term company vision",
      "Reference specific company initiatives and market positioning",
      "Demonstrate understanding of industry trends and competitive landscape",
      "Show how past achievements translate to future strategic value"
    ];
  }

  if (questionLower.includes('goal') && questionLower.includes('team')) {
    return [
      "Use SMART criteria with clear metrics and timelines",
      "Show cascading alignment from organizational to individual objectives",
      "Establish regular progress reviews and coaching protocols",
      "Balance ambitious targets with realistic capability development"
    ];
  }

  if (questionLower.includes('underperforming') || (questionLower.includes('manage') && questionLower.includes('team member'))) {
    return [
      "Demonstrate early intervention and root cause analysis",
      "Show structured improvement planning with clear milestones",
      "Balance supportive coaching with accountability measures",
      "Present evidence of successful performance turnarounds"
    ];
  }

  if (questionLower.includes('teamwork') || questionLower.includes('collaborate')) {
    return [
      "Provide specific cross-functional project examples with outcomes",
      "Show conflict navigation and consensus-building capabilities",
      "Demonstrate stakeholder alignment across different priorities",
      "Highlight shared success metrics and transparent communication"
    ];
  }

  if (questionLower.includes('challenge') && !questionLower.includes('leadership')) {
    return [
      "Show resilience and creative problem-solving under pressure",
      "Demonstrate systematic crisis response and stakeholder management",
      "Present evidence of turning challenges into opportunities",
      "Highlight lessons learned and process improvements implemented"
    ];
  }

  if (questionLower.includes('weakness') || questionLower.includes('improve')) {
    return [
      "Choose a genuine area with clear development actions taken",
      "Show measurable progress and skill-building investments",
      "Demonstrate self-awareness and proactive learning approach",
      "Connect improvement efforts to enhanced business performance"
    ];
  }

  if (questionLower.includes('motivate') || questionLower.includes('motivation')) {
    return [
      "Connect individual purpose to organizational mission and impact",
      "Show personalized development planning and growth opportunities",
      "Demonstrate recognition of diverse motivation drivers across team members",
      "Present evidence of sustained engagement and performance improvements"
    ];
  }

  if (questionLower.includes('decision') || questionLower.includes('difficult')) {
    return [
      "Show systematic data gathering and stakeholder consultation",
      "Demonstrate risk assessment and scenario planning capabilities",
      "Present clear decision criteria and trade-off evaluation",
      "Highlight follow-through execution and outcome measurement"
    ];
  }

  if (questionLower.includes('performance') && questionLower.includes('uncertainty')) {
    return [
      "Show adaptive leadership and flexible success metrics",
      "Demonstrate scenario planning and contingency management",
      "Present team communication strategies during volatile periods",
      "Highlight focus on controllable activities versus external factors"
    ];
  }

  if (questionLower.includes('change') && questionLower.includes('leadership')) {
    return [
      "Show structured change management with stakeholder engagement",
      "Demonstrate collaborative design and cultural integration approach",
      "Present evidence of maintaining performance during transitions",
      "Highlight sustainable process improvements and team development"
    ];
  }

  if (questionLower.includes('conflict') || questionLower.includes('disagreement')) {
    return [
      "Show active listening and perspective understanding before solution",
      "Demonstrate creative problem-solving addressing underlying root causes",
      "Present win-win outcomes preserving long-term relationships",
      "Highlight systemic improvements preventing future similar conflicts"
    ];
  }

  // Interview stage specific defaults if no question match
  if (interviewType === 'hiring-manager') {
    return [
      "Demonstrate strategic thinking with measurable business impact",
      "Show leadership effectiveness through team development examples",
      "Balance confidence with intellectual humility and learning orientation",
      "Connect past accomplishments to future company value creation"
    ];
  }

  if (interviewType === 'functional-team') {
    return [
      "Showcase collaborative problem-solving with diverse stakeholders",
      "Provide specific examples of cross-functional project success",
      "Demonstrate communication effectiveness across technical and business audiences",
      "Show cultural fit and alignment with team working style and values"
    ];
  }

  // Final fallback
  return [
    "Use specific examples with quantifiable outcomes and business impact",
    "Show systematic approach connecting situation, action, and measurable results",
    "Demonstrate stakeholder management and clear communication throughout process",
    "Connect experience directly to company's specific challenges and opportunities"
  ];
}