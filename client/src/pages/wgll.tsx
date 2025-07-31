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
                        {getModelAnswer(session?.interviewType || question.type, question.tags?.[0] || 'General', session, question.question)}
                      </p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Target className="w-4 h-4 text-green-600 mr-2" />
                        Key Success Factors
                      </h5>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {getSuccessFactors(session?.interviewType || question.type, question.tags?.[0], question.question).map((factor, i) => (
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
  const modelAnswers = {
    'hiring-manager': {
      'Leadership': "In my previous role as Director of Business Development, I led a cross-functional team through a complex market expansion project. The situation required strong leadership without formal authority over several departments. I started by establishing a clear vision and getting buy-in from all stakeholders. I held weekly alignment meetings, created transparent communication channels, and celebrated early wins to maintain momentum. The project resulted in a 40% increase in market share within 18 months, and the collaborative approach I established became a template for future initiatives.",
      'Decision Making': "When facing the decision to enter the Asian pharmaceutical market, I had limited competitive intelligence and tight timelines. I assembled a rapid assessment team, gathered data from multiple sources including industry contacts and market research, and created a decision matrix weighing risks against potential returns. I made the call to proceed with a phased approach, starting with strategic partnerships. This measured risk-taking resulted in $15M in additional revenue within two years and established our presence in three new markets.",
      'Strategic Thinking': "I identified an opportunity to leverage our pharmaceutical expertise in adjacent healthcare markets. Through systematic market analysis and stakeholder interviews, I developed a comprehensive strategy that included partnership identification, resource allocation, and risk mitigation. I presented this to the executive team with clear ROI projections and implementation timelines. The strategy was approved and generated $25M in new revenue streams over three years.",
      'Project Management': "As Business Development Director, I managed a $50M partnership negotiation that involved multiple stakeholders across three countries. I created a detailed project plan with clear milestones, risk mitigation strategies, and stakeholder communication protocols. Despite regulatory challenges and changing market conditions, I successfully closed the deal 6 weeks ahead of schedule, resulting in immediate market access and projected revenue of $120M over five years.",
      'Change Management': "When our company underwent a major organizational restructure, I was tasked with integrating two business development teams with different cultures and processes. I conducted individual interviews to understand concerns, facilitated team-building sessions, and established new collaborative workflows. Within 3 months, the integrated team achieved 130% of their combined targets and reported higher job satisfaction scores than before the merger."
    },
    'functional-team': {
      'Team Collaboration': "During a critical product launch, I worked closely with R&D, regulatory affairs, and marketing teams. I initiated regular cross-functional meetings, created shared project dashboards, and established clear communication protocols. When conflicts arose over resource allocation, I facilitated compromise solutions that met everyone's core needs. My collaborative approach helped us launch two weeks ahead of schedule and 15% under budget.",
      'Communication': "When presenting complex regulatory requirements to non-technical stakeholders, I developed a systematic approach using visual aids, real-world analogies, and structured Q&A sessions. I created summary documents with key takeaways and action items. This approach improved stakeholder understanding by 80% and reduced compliance-related delays by 60%.",
      'Problem Solving': "When our primary supplier faced quality issues, I assembled a rapid response team and implemented a dual-track solution approach. We worked with the existing supplier on immediate remediation while simultaneously qualifying backup suppliers. This strategy maintained production continuity and actually improved our supply chain resilience long-term.",
      'Adaptability': "During the COVID-19 pandemic, our traditional face-to-face business development model became impossible. I quickly pivoted to virtual engagement strategies, developed new digital presentation formats, and created remote relationship-building protocols. Not only did we maintain existing partnerships, but we actually expanded our client base by 25% by reaching previously inaccessible international markets.",
      'Cross-Functional': "Leading a pharmaceutical market entry project, I coordinated between regulatory affairs, clinical research, marketing, and legal teams. Each group had different timelines and priorities. I created a master project timeline that balanced all requirements, established weekly cross-functional updates, and developed escalation protocols for conflicts. The project launched successfully across 8 countries simultaneously."
    }
  };

  // Try to get a specific answer based on interview type and tag
  const typeAnswers = modelAnswers[interviewType as keyof typeof modelAnswers];
  if (typeAnswers && typeof typeAnswers === 'object') {
    const specificAnswer = typeAnswers[tag as keyof typeof typeAnswers];
    if (specificAnswer) return specificAnswer;
  }

  // Extract session context for personalization
  const company = session?.company || "your company";
  const position = session?.position || "this role";
  const jobDescriptionContext = session?.jobDescription || "";
  
  // Check if it's a pharmaceutical/business role based on context
  const isPharmaBusiness = position.toLowerCase().includes('business') || 
                          position.toLowerCase().includes('development') || 
                          company.toLowerCase().includes('pharma') ||
                          jobDescriptionContext.toLowerCase().includes('pharmaceutical');

  // Generate contextual answer based on the question content and session data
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

  // Default professional response with session context
  const industryType = isPharmaBusiness ? 'pharmaceutical business development' : 'strategic business development';
  const roleLevel = position.toLowerCase().includes('director') ? 'Director' : position.toLowerCase().includes('manager') ? 'Manager' : 'Senior Professional';
  
  return `I'd approach this by drawing on my specific experience in ${industryType}. For example, in my previous role as ${roleLevel}, I successfully led initiatives that generated measurable business impact through strategic partnerships and cross-functional collaboration. The situation required me to navigate complex stakeholder relationships and deliver results under challenging timelines, which resulted in significant revenue growth and operational improvements. I believe this experience directly translates to ${company}'s needs because it demonstrates my ability to drive results in ${isPharmaBusiness ? 'highly regulated pharmaceutical environments' : 'complex business environments'}. What excites me most about this opportunity at ${company} is the chance to apply my proven track record to ${isPharmaBusiness ? 'advance healthcare solutions that make a real difference' : 'drive meaningful business growth'}, and I'm confident I can deliver similar results by leveraging my strategic approach and collaborative leadership style.`;
}

function getSuccessFactors(interviewType: string, tag?: string, question?: string): string[] {
  const factors = {
    'hiring-manager': {
      'Leadership': [
        "Demonstrate clear vision setting and team inspiration",
        "Show measurable impact on team performance and growth",
        "Balance authority with collaborative decision-making",
        "Provide specific examples of leading through challenges"
      ],
      'Decision Making': [
        "Present structured decision-making framework",
        "Show ability to make tough calls with incomplete information",
        "Demonstrate stakeholder consultation and buy-in processes",
        "Highlight measurable outcomes and lessons learned"
      ],
      'Strategic Thinking': [
        "Connect tactical decisions to broader business objectives",
        "Show market awareness and competitive intelligence",
        "Demonstrate long-term planning and resource allocation",
        "Present data-driven strategic recommendations"
      ],
      'default': [
        "Demonstrate strategic thinking with concrete examples",
        "Show measurable leadership impact and team development",
        "Balance confidence with humility and continuous learning",
        "Connect past experiences to future company objectives"
      ]
    },
    'functional-team': {
      'Team Collaboration': [
        "Show specific examples of successful cross-functional projects",
        "Demonstrate conflict resolution and consensus building",
        "Highlight communication skills across different stakeholders",
        "Present measurable team performance improvements"
      ],
      'Communication': [
        "Demonstrate clear, concise presentation skills",
        "Show ability to tailor messages to different audiences",
        "Highlight active listening and feedback incorporation",
        "Present examples of complex information simplification"
      ],
      'Problem Solving': [
        "Show systematic approach to problem identification",
        "Demonstrate creative solution development",
        "Highlight stakeholder engagement in problem-solving",
        "Present measurable problem resolution outcomes"
      ],
      'default': [
        "Showcase collaborative problem-solving abilities",
        "Provide specific examples of cross-functional success",
        "Demonstrate adaptability and communication skills",
        "Show alignment with team values and culture"
      ]
    }
  };

  const interviewFactors = factors[interviewType as keyof typeof factors];
  if (interviewFactors && typeof interviewFactors === 'object') {
    const specificFactors = interviewFactors[tag as keyof typeof interviewFactors];
    if (specificFactors && Array.isArray(specificFactors)) return specificFactors;
    
    const defaultFactors = interviewFactors['default'];
    if (defaultFactors && Array.isArray(defaultFactors)) return defaultFactors;
  }
  
  // Generate unique factors based on question content and tag
  if (question && question.toLowerCase().includes('goal') && question.toLowerCase().includes('team')) {
    return [
      "Use SMART criteria (Specific, Measurable, Achievable, Relevant, Time-bound)",
      "Connect team goals to organizational strategic objectives", 
      "Establish regular check-in cadence and progress tracking systems",
      "Balance stretch targets with achievable milestones for motivation"
    ];
  }
  
  if (question && (question.toLowerCase().includes('underperforming') || question.toLowerCase().includes('manage') && question.toLowerCase().includes('team member'))) {
    return [
      "Demonstrate strategic thinking with concrete examples",
      "Show measurable leadership impact and team development",
      "Balance confidence with humility and continuous learning",
      "Present clear coaching methodology and development plans"
    ];
  }
  
  if (question && question.toLowerCase().includes('collaborate')) {
    return [
      "Showcase collaborative problem-solving abilities",
      "Provide specific examples of cross-functional success", 
      "Demonstrate adaptability and communication skills",
      "Show alignment with team values and culture"
    ];
  }
  
  if (question && question.toLowerCase().includes('agile')) {
    return [
      "Highlight experience with agile methodologies and frameworks",
      "Show adaptability to changing priorities and fast-paced environments",
      "Demonstrate effective stakeholder communication in dynamic settings",
      "Present examples of delivering value incrementally under tight timelines"
    ];
  }

  if (question && (question.toLowerCase().includes('performance') && question.toLowerCase().includes('uncertainty'))) {
    return [
      "Demonstrate crisis leadership and proactive communication strategies",
      "Show ability to adapt success metrics and focus areas during volatility",
      "Present scenario planning and contingency management examples",
      "Highlight team motivation techniques during challenging periods"
    ];
  }

  if (question && (question.toLowerCase().includes('change') && question.toLowerCase().includes('leadership'))) {
    return [
      "Show structured change management approach with stakeholder engagement",
      "Demonstrate collaborative design and consensus-building skills",
      "Present examples of maintaining performance during transitions",
      "Highlight cultural integration and team development capabilities"
    ];
  }

  if (question && (question.toLowerCase().includes('conflict') || question.toLowerCase().includes('disagreement'))) {
    return [
      "Demonstrate active listening and perspective-taking abilities",
      "Show creative problem-solving that addresses underlying concerns",
      "Present structured conflict resolution methodology",
      "Highlight long-term relationship preservation and system improvements"
    ];
  }
  
  if (tag === 'Strategic Vision') {
    return [
      "Connect personal vision to company's long-term objectives",
      "Demonstrate understanding of market dynamics and trends",
      "Show ability to think beyond immediate responsibilities",
      "Present specific examples of strategic contributions"
    ];
  }
  
  if (tag === 'Leadership') {
    return [
      "Provide measurable examples of team performance improvement",
      "Demonstrate ability to inspire and motivate others",
      "Show experience managing through challenges and change",
      "Highlight development of team members and succession planning"
    ];
  }
  
  if (tag === 'Decision Making') {
    return [
      "Present structured approach to complex decision-making",
      "Show ability to gather and analyze relevant information",
      "Demonstrate stakeholder consultation and buy-in processes",
      "Highlight measurable outcomes and lessons learned"
    ];
  }
  
  if (tag === 'Communication') {
    return [
      "Use clear, structured storytelling with concrete examples",
      "Demonstrate active listening and stakeholder management skills",
      "Show ability to tailor communication style to different audiences",
      "Present evidence of successful cross-functional collaboration"
    ];
  }
  
  if (tag === 'Team Management') {
    return [
      "Show systematic approach to goal setting and performance tracking",
      "Demonstrate coaching and development capabilities",
      "Present examples of building high-performing team culture",
      "Highlight experience with performance improvement and succession planning"
    ];
  }
  
  return [
    "Provide specific, quantifiable examples with clear metrics",
    "Show systematic approach to problem identification and resolution",
    "Demonstrate direct alignment with role requirements and company needs", 
    "Express authentic enthusiasm backed by research and preparation"
  ];
}