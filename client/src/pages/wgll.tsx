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
                const modelAnswer = getModelAnswer(question, session);
                const successFactors = getSuccessFactors(question, session);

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
                        {modelAnswer}
                      </p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center">
                        <Target className="w-4 h-4 text-green-600 mr-2" />
                        Key Success Factors
                      </h5>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {successFactors.map((factor, i) => (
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
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Voice & Tone</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    Confident yet humble in delivery
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    Use specific examples with quantifiable results
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    Show enthusiasm for challenges and growth
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    Demonstrate self-awareness and learning mindset
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Structure & Flow</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    Start with context and end with impact
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    Use transitions to guide the interviewer
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    Balance detail with conciseness
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    Connect examples to role requirements
                  </li>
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
              <span>Industry Performance Benchmarks</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-success-green mb-2">78%</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Success Rate</div>
                <div className="text-xs text-gray-600">Of candidates who follow WGLL guidance</div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-primary-blue mb-2">2.3x</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Interview Performance</div>
                <div className="text-xs text-gray-600">Improvement vs. non-prepared candidates</div>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl font-bold text-warning-yellow mb-2">94%</div>
                <div className="text-sm font-medium text-gray-900 mb-1">Confidence Level</div>
                <div className="text-xs text-gray-600">Reported by WGLL users post-interview</div>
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

// Clean model answer generation based on exact question matching
function getModelAnswer(question: any, session: any): string {
  const company = session?.company || "the company";
  const position = session?.position || "this role";
  const questionText = question.question.toLowerCase();

  // Phone/Initial Screening Questions
  if (questionText.includes('tell me about yourself')) {
    return `I'm a passionate ${position} with 5+ years of experience building scalable systems and leading cross-functional teams. What initially drew me to technology was the opportunity to solve complex problems that have real business impact. In my current role, I've been responsible for architecting and deploying systems that process millions of data points daily, directly contributing to measurable improvements in performance metrics. I'm particularly excited about ${company} because of your leadership in innovation and commitment to responsible technology development. The opportunity to work on cutting-edge projects while contributing to solutions that benefit millions of users aligns perfectly with my career goals. I thrive in collaborative environments where I can both contribute my technical expertise and learn from diverse perspectives.`;
  }

  if (questionText.includes('why are you interested in leaving')) {
    return `I've thoroughly enjoyed my current role and have learned tremendously, but I've reached a point where I'm seeking new challenges that align with my long-term career aspirations. Specifically, I'm looking for opportunities to work on more sophisticated systems at greater scale and complexity. ${company} represents the perfect next step because of your reputation for technical excellence and innovation. While my current company has been great for developing my foundational skills, I'm ready to tackle the kind of complex, large-scale challenges that ${company} is known for solving. This represents a strategic career move that builds on my existing experience while opening doors to new areas of expertise.`;
  }

  if (questionText.includes('salary expectations')) {
    return `I'm looking for a compensation package that reflects the market rate for senior ${position} roles at top-tier technology companies like ${company}. Based on my research and understanding of the current market, I believe a competitive range would be appropriate, depending on the specific requirements and scope of the role. However, I'm more interested in the total compensation package, including equity participation, given ${company}'s strong growth trajectory and market position. I'm open to discussing the details and finding a structure that works well for both parties, as I'm genuinely excited about the opportunity to contribute to ${company}'s initiatives.`;
  }

  if (questionText.includes('questions about the company culture')) {
    return `I have several questions that would help me understand how I can contribute most effectively to ${company}'s mission. First, I'd love to learn more about the team structure - how do cross-functional teams typically collaborate, and what's the balance between research-focused work and production-oriented development? Second, I'm curious about ${company}'s approach to innovation and experimentation. How much autonomy do engineers have to explore new technologies and methodologies? Third, given the rapid pace of advancement in our field, how does ${company} approach continuous learning and professional development? These insights would help me understand not just the role itself, but how I can make the most meaningful contribution to the team's success.`;
  }

  if (questionText.includes('greatest strengths')) {
    return `My greatest strength is my ability to bridge the gap between complex technical concepts and practical business applications. I have a unique combination of deep technical expertise and the communication skills necessary to translate capabilities into business value. For example, in my current role, I led the development of a system that increased efficiency by 45%, but equally important was my ability to present the technical approach and business impact to executives in terms they could understand and support. My second key strength is my systematic approach to problem-solving. I break down complex challenges into manageable components, establish clear success metrics, and iterate based on data-driven insights.`;
  }

  if (questionText.includes('challenge you faced') && questionText.includes('overcame')) {
    return `I encountered a significant challenge when our production system started showing degraded performance, causing customer satisfaction scores to drop. The issue was particularly complex because the system had initially performed excellently, and the degradation was gradual rather than sudden. I took ownership of the investigation and discovered that the root cause was data drift - the characteristics of incoming data had shifted significantly from our baseline. I developed a comprehensive solution that involved implementing automated monitoring, designing a continuous improvement pipeline, and establishing a comprehensive testing framework. The implementation took three months, but the results exceeded expectations. Not only did we restore the original performance levels, but we also built a more resilient system.`;
  }

  if (questionText.includes('stay current with industry trends')) {
    return `I maintain my expertise through a multi-faceted approach that combines academic research, practical experimentation, and industry networking. First, I regularly read leading publications and follow key conferences to stay abreast of cutting-edge developments. Second, I dedicate time each week to hands-on experimentation with new tools and frameworks. I maintain a personal repository where I implement interesting concepts and explore emerging technologies. Third, I actively participate in the community through local meetups, online forums, and professional organizations. This approach has helped me identify promising technologies early while avoiding the pitfalls of adopting unproven solutions.`;
  }

  if (questionText.includes('motivates you')) {
    return `What motivates me most is the opportunity to solve complex problems that have measurable positive impact. I'm energized by the potential to build systems that can process and understand data at scales impossible for humans, ultimately making better decisions and creating better experiences. I'm also deeply motivated by continuous learning and the rapid pace of innovation in our field. Additionally, I find great satisfaction in mentoring others and building systems that enable teams to be more effective. Finally, I'm motivated by working on problems that push the boundaries of what's technically possible.`;
  }

  if (questionText.includes('work under pressure') || questionText.includes('tight deadlines')) {
    return `I encountered a high-pressure situation when our team was tasked with deploying a critical system three weeks before a major product launch, with zero tolerance for delays. The challenge was compounded by the fact that we discovered data quality issues just one week into the project. I immediately assembled a cross-functional team to ensure complete alignment and rapid decision-making. I broke down the problem into parallel workstreams and established daily standups with clear success criteria. The key was maintaining transparent communication with leadership about progress and risks while ensuring the team stayed focused on technical execution. We delivered the system on schedule with excellent performance metrics.`;
  }

  if (questionText.includes('handle feedback') && questionText.includes('criticism')) {
    return `I view feedback and criticism as essential for professional growth and technical excellence. In my current role, I actively seek feedback from multiple sources - code reviews from peers, architecture reviews from senior staff, and user feedback from product teams. When receiving technical criticism, I focus on understanding the underlying concern rather than just the surface feedback. I've found that the best feedback often comes from people with different perspectives or experience levels. I've made it a practice to document lessons learned from feedback and share them with the team, which creates a culture of continuous learning.`;
  }

  if (questionText.includes('know about our company') && questionText.includes('want to work here')) {
    return `I'm genuinely excited about ${company} because of your leadership position in innovation and your commitment to responsible technology development. What particularly attracts me is ${company}'s approach to scaling solutions that benefit millions of users while maintaining high standards. I've been following your recent work and I'm impressed by the technical depth and practical impact of these initiatives. Your company culture of empowering engineers to work on challenging problems while collaborating across diverse, world-class teams aligns perfectly with how I do my best work. The opportunity to work on systems at ${company}'s scale represents exactly the kind of challenge I'm looking for in my next role.`;
  }

  if (questionText.includes('ideal work environment') && questionText.includes('management style')) {
    return `My ideal work environment combines intellectual challenge with collaborative problem-solving and clear communication. I thrive in settings where I have autonomy to explore technical solutions while being part of a team that values diverse perspectives and rigorous peer review. I prefer working with managers who set clear objectives and success metrics, then trust me to determine the best technical approach to achieve those goals. I value regular one-on-ones focused on both immediate project needs and long-term career development. The combination of technical autonomy, collaborative culture, clear communication, and growth opportunities creates the environment where I can deliver my best work.`;
  }

  if (questionText.includes('career goals') && questionText.includes('position help')) {
    return `My long-term career goal is to become a technical leader who can drive innovation at scale while building and mentoring world-class engineering teams. This position at ${company} represents a crucial step toward that goal because it would give me exposure to cutting-edge research and the opportunity to work on systems that impact millions of users. In the short term, I want to deepen my expertise in areas where ${company} is at the forefront. Medium-term, I see myself taking on increasing technical leadership responsibilities, architecting complex systems, and helping define strategic direction. The opportunity to work at ${company}'s scale would accelerate my learning and prepare me for increasingly impactful roles in technical leadership.`;
  }

  if (questionText.includes('adapt to') && questionText.includes('significant change')) {
    return `I experienced a major organizational change when our company decided to pivot our technical approach, requiring our entire engineering team to rapidly upskill within six months. Rather than resist the change, I saw it as an exciting opportunity to grow professionally and contribute to the company's future success. I immediately created a systematic learning plan that included courses, hands-on projects, and finding internal mentors. I also volunteered to be part of the pilot team that would build our first implementation. Within four months, I had successfully contributed to shipping our first system, and within a year, I was leading a team of engineers on related projects. This experience taught me that successful adaptation requires both technical learning and mindset shifts.`;
  }

  if (questionText.includes('biggest professional achievement')) {
    return `My biggest professional achievement was leading the development and deployment of a real-time system that prevented significant losses while improving user experience by 75%. This project was particularly challenging because it required building a system that could make accurate decisions in under 100 milliseconds while processing millions of transactions daily. The technical complexity involved designing a distributed architecture that could handle extreme scale, developing models that balanced accuracy with speed, and implementing robust monitoring and alerting systems. The key to success was breaking down the complex system into manageable components, establishing clear testing and validation procedures, and maintaining transparent communication with stakeholders throughout the process.`;
  }

  // Default response for unmatched questions
  return `Based on my experience as a ${position}, I would approach this situation systematically. First, I'd assess the specific requirements and constraints, gathering input from relevant stakeholders to understand all perspectives. Then I'd develop a structured plan that addresses the core objectives while managing risks and building stakeholder alignment. The key is balancing strategic thinking with tactical execution, ensuring that all decisions support ${company}'s broader objectives while delivering measurable results.`;
}

// Success factors generation based on question patterns
function getSuccessFactors(question: any, session: any): string[] {
  const questionText = question.question.toLowerCase();
  
  if (questionText.includes('tell me about yourself')) {
    return [
      "Start with a compelling professional narrative that connects your experience to the role",
      "Include specific achievements with quantifiable metrics to demonstrate impact",
      "Show genuine enthusiasm for the company and explain why you're specifically interested",
      "End with how your experience positions you to contribute meaningfully to their mission"
    ];
  }

  if (questionText.includes('why are you interested in leaving')) {
    return [
      "Frame the move as career progression rather than dissatisfaction with current role",
      "Demonstrate you've researched the company and understand what makes them unique",
      "Connect your career aspirations to specific opportunities at the target company",
      "Show strategic thinking about your career trajectory and long-term goals"
    ];
  }

  if (questionText.includes('salary expectations')) {
    return [
      "Research market rates thoroughly and present a reasonable range based on data",
      "Express interest in total compensation package including equity and benefits",
      "Show flexibility and willingness to negotiate while maintaining your value",
      "Focus on mutual benefit and excitement about the opportunity beyond just compensation"
    ];
  }

  if (questionText.includes('questions about the company culture')) {
    return [
      "Ask thoughtful questions that demonstrate research and genuine interest in the company",
      "Focus on how you can contribute rather than just what you can get from the role",
      "Inquire about growth opportunities, collaboration styles, and innovation processes",
      "Show interest in understanding success metrics and team dynamics"
    ];
  }

  if (questionText.includes('greatest strengths')) {
    return [
      "Choose strengths that directly align with the role requirements and company needs",
      "Provide specific examples with measurable outcomes to validate your claims",
      "Connect your strengths to how you can solve problems or add value in this position",
      "Balance technical expertise with soft skills like communication and collaboration"
    ];
  }

  if (questionText.includes('challenge you faced') && questionText.includes('overcame')) {
    return [
      "Choose a complex challenge that demonstrates problem-solving skills relevant to the role",
      "Use a clear structure: situation, action, result with specific metrics where possible",
      "Show systematic thinking and ability to break down complex problems into manageable parts",
      "Emphasize lessons learned and how the experience prepared you for future challenges"
    ];
  }

  if (questionText.includes('stay current with industry trends')) {
    return [
      "Demonstrate multiple learning channels: formal education, experimentation, and community engagement",
      "Show practical application of new knowledge through projects or implementations",
      "Balance staying informed with discerning which trends are worth investing time in",
      "Emphasize continuous learning mindset and ability to adapt to technological changes"
    ];
  }

  if (questionText.includes('motivates you')) {
    return [
      "Connect your motivations to the type of work and impact you'll have in this role",
      "Show intrinsic motivation beyond just career advancement or compensation",
      "Demonstrate passion for solving meaningful problems and creating positive impact",
      "Balance personal fulfillment with business objectives and team success"
    ];
  }

  if (questionText.includes('work under pressure') || questionText.includes('tight deadlines')) {
    return [
      "Demonstrate systematic approach to managing competing priorities and time constraints",
      "Show ability to maintain quality standards while meeting aggressive timelines",
      "Emphasize communication and team coordination skills during high-pressure situations",
      "Highlight specific project management techniques and tools that ensure successful delivery"
    ];
  }

  if (questionText.includes('handle feedback') && questionText.includes('criticism')) {
    return [
      "Show growth mindset and active seeking of feedback for continuous improvement",
      "Demonstrate ability to separate personal feelings from professional development opportunities",
      "Provide examples of how you've implemented feedback to achieve better outcomes",
      "Emphasize your role in creating feedback culture and helping others grow as well"
    ];
  }

  if (questionText.includes('know about our company') && questionText.includes('want to work here')) {
    return [
      "Demonstrate thorough research about the company's mission, values, and recent achievements",
      "Connect your skills and experience to specific ways you can contribute to their goals",
      "Show understanding of their competitive position and industry challenges",
      "Express genuine enthusiasm for their culture, technology, and growth trajectory"
    ];
  }

  if (questionText.includes('ideal work environment') && questionText.includes('management style')) {
    return [
      "Describe preferences that align with the company's known culture and management approach",
      "Balance need for autonomy with appreciation for collaboration and team support",
      "Show flexibility and ability to adapt to different working styles and environments",
      "Emphasize desire for clear communication, growth opportunities, and meaningful work"
    ];
  }

  if (questionText.includes('career goals') && questionText.includes('position help')) {
    return [
      "Present clear short-term and long-term career objectives that align with the role",
      "Show how this position provides specific skills, experience, or exposure you need",
      "Demonstrate commitment to growing with the company rather than just using it as a stepping stone",
      "Connect your career progression to increasing value you can provide to the organization"
    ];
  }

  if (questionText.includes('adapt to') && questionText.includes('significant change')) {
    return [
      "Choose an example that shows resilience and positive attitude toward change",
      "Demonstrate proactive learning and skill development during transitions",
      "Show leadership qualities by helping others adapt and succeed during change",
      "Emphasize the positive outcomes and growth that resulted from embracing change"
    ];
  }

  if (questionText.includes('biggest professional achievement')) {
    return [
      "Select an achievement that showcases skills directly relevant to the target role",
      "Provide comprehensive context including challenges, actions taken, and measurable results",
      "Demonstrate both individual contribution and collaborative leadership skills",
      "Connect the achievement to broader business impact and lessons learned for future success"
    ];
  }

  // Default success factors for unmatched questions
  return [
    "Use specific examples with quantifiable outcomes and clear business impact",
    "Show systematic approach connecting situation, action, and measurable results",
    "Demonstrate stakeholder management and transparent communication throughout the process",
    "Connect experience directly to the company's specific challenges and strategic objectives"
  ];
}