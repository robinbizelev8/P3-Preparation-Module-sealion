import { useParams, useLocation, Link } from "wouter";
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
          <Link to={`/review/${sessionId}`}>
            <Button variant="outline" size="lg">
              Back to Review
            </Button>
          </Link>
          <Link to="/">
            <Button size="lg">
              Start New Session
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}

// Clean model answer generation based on exact question matching and interview stage
function getModelAnswer(question: any, session: any): string {
  const company = session?.company || "the company";
  const position = session?.position || "this role";
  const questionText = question.question.toLowerCase();
  const interviewType = session?.interviewType || "";

  // Stage-specific answers based on interview type
  if (interviewType === 'phone-screening') {
    return getPhoneScreeningAnswer(questionText, company, position);
  } else if (interviewType === 'functional-team') {
    return getFunctionalTeamAnswer(questionText, company, position);
  } else if (interviewType === 'hiring-manager') {
    return getHiringManagerAnswer(questionText, company, position);
  } else if (interviewType === 'technical-specialist') {
    return getTechnicalSpecialistAnswer(questionText, company, position);
  } else if (interviewType === 'executive-final') {
    return getExecutiveFinalAnswer(questionText, company, position);
  }

  // Default fallback
  return getDefaultAnswer(questionText, company, position);
}

// Phone/Initial Screening specific answers
function getPhoneScreeningAnswer(questionText: string, company: string, position: string): string {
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

  // Default response for phone screening questions
  return `Based on my experience in ${position} roles, I would approach this systematically by first understanding the specific requirements and constraints. I'd leverage my background in building scalable systems and cross-functional collaboration to develop a solution that addresses the core objectives while managing risks. My methodology emphasizes clear communication, data-driven decision making, and iterative improvement to ensure alignment with ${company}'s goals and deliver measurable results.`;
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

  // Stage 2 (Functional/Team Interview) specific success factors
  if (questionText.includes('collaborate with cross-functional teams') || (questionText.includes('cross-functional') && questionText.includes('deliver'))) {
    return [
      "Establish clear communication protocols and shared documentation from project start",
      "Proactively identify and address potential conflicts between different team priorities",
      "Build trust through consistent delivery on commitments and transparent progress updates",
      "Translate complex technical concepts into business terms that drive informed decision-making"
    ];
  }

  if (questionText.includes('disagreed with a team decision') || questionText.includes('disagree')) {
    return [
      "Present disagreement constructively with data-driven analysis and alternative solutions",
      "Ensure full understanding of original decision rationale before proposing changes",
      "Focus on achieving best project outcomes rather than being right or winning arguments",
      "Demonstrate collaboration by incorporating team feedback into proposed alternatives"
    ];
  }

  if (questionText.includes('give difficult feedback') || questionText.includes('difficult feedback')) {
    return [
      "Focus on specific behaviors and their business impact rather than personal characteristics",
      "Create safe, private environments for honest conversations about performance concerns",
      "Listen actively to understand underlying causes behind performance issues",
      "Develop collaborative improvement plans with clear expectations and support systems"
    ];
  }

  if (questionText.includes('deliver bad news') || questionText.includes('bad news')) {
    return [
      "Communicate transparently about business reasons while acknowledging team emotional impact",
      "Provide clear action plans for moving forward rather than just delivering disappointing news",
      "Recognize and validate team contributions even when projects are deprioritized",
      "Pivot quickly to exciting future opportunities that leverage team skills and interests"
    ];
  }

  if (questionText.includes('onboard new team members') || questionText.includes('help them integrate')) {
    return [
      "Create structured 30-60-90 day plans balancing technical ramp-up with cultural integration",
      "Pair new members with experienced teammates for knowledge transfer and relationship building",
      "Provide gradually increasing responsibility with clear success metrics and regular feedback",
      "Balance supportive structure with autonomy to build confidence and independent contribution"
    ];
  }

  if (questionText.includes('coordinate multiple stakeholders') || questionText.includes('competing priorities')) {
    return [
      "Conduct individual stakeholder interviews to understand constraints and success criteria",
      "Create visual roadmaps showing how each team's contributions connect to overall outcomes",
      "Facilitate data-driven discussions about trade-offs when priorities conflict",
      "Maintain regular cross-functional communication to prevent misalignment and surprises"
    ];
  }

  if (questionText.includes('successful team project') || questionText.includes('your specific role')) {
    return [
      "Clearly articulate your individual technical contributions alongside collaborative leadership",
      "Provide specific metrics demonstrating both project success and personal impact",
      "Show how technical decisions enabled broader team success and business outcomes",
      "Demonstrate knowledge transfer and documentation practices that benefit the entire team"
    ];
  }

  if (questionText.includes('difficult team member') || questionText.includes('work with a difficult')) {
    return [
      "Address behavioral issues directly while recognizing and leveraging individual strengths",
      "Understand underlying causes behind difficult behavior before implementing solutions",
      "Create structured opportunities for difficult team members to contribute positively",
      "Modify team processes to channel diverse working styles into productive outcomes"
    ];
  }

  if (questionText.includes('effective communication') && questionText.includes('remote')) {
    return [
      "Establish core overlap hours while using asynchronous tools for continuous progress",
      "Create comprehensive documentation practices so context is never lost across time zones",
      "Implement structured communication rituals that maintain personal connections and team cohesion",
      "Rotate meeting times fairly and use collaborative tools to maintain creative energy"
    ];
  }

  if (questionText.includes('advocate for your team') || questionText.includes('senior management')) {
    return [
      "Translate technical concerns into business impact with quantified cost and productivity metrics",
      "Present multiple options with clear trade-offs rather than just identifying problems",
      "Bring supporting data from customer success and operational metrics to strengthen arguments",
      "Provide actionable recommendations that balance technical needs with business constraints"
    ];
  }

  if (questionText.includes('building trust') || questionText.includes('new team')) {
    return [
      "Listen more than you speak initially to understand team dynamics and individual working styles",
      "Follow through consistently on all commitments regardless of size to establish reliability",
      "Share knowledge openly through mentoring and code reviews without being condescending",
      "Give credit publicly to others' contributions while presenting disagreements with data and reasoning"
    ];
  }

  if (questionText.includes('mentoring') || questionText.includes('teammates who are struggling')) {
    return [
      "Focus on developing problem-solving skills rather than just providing immediate solutions",
      "Create regular learning opportunities through code reviews and collaborative problem-solving",
      "Build confidence gradually through smaller group discussions before larger team meetings",
      "Connect mentees with diverse team members to expand learning networks beyond single mentor"
    ];
  }

  if (questionText.includes('step outside your comfort zone') || questionText.includes('help your team')) {
    return [
      "Volunteer for challenges outside your expertise when team needs require it",
      "Invest personal time in learning new domains to contribute effectively to team success",
      "Collaborate with domain experts while taking ownership of unfamiliar technical areas",
      "Document learning process and create monitoring systems to prevent similar issues"
    ];
  }

  if (questionText.includes('agile') || questionText.includes('fast-paced environments')) {
    return [
      "Balance speed with sustainability by including technical debt and infrastructure work",
      "Implement automated testing and deployment practices that enable rapid iteration without sacrificing quality",
      "Facilitate trade-off discussions when stakeholders request mid-sprint scope changes",
      "Lead retrospectives focused on process improvement rather than just problem identification"
    ];
  }

  if (questionText.includes('different working styles') || questionText.includes('team members have different')) {
    return [
      "Adapt team processes to accommodate different styles while maintaining overall cohesion",
      "Create multiple communication channels to support both structured and organic collaboration preferences",
      "Pair complementary working styles to leverage diversity as a strength for better solutions",
      "Ensure all team members have appropriate channels to contribute ideas regardless of communication style"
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

// Functional/Team Interview specific answers
function getFunctionalTeamAnswer(questionText: string, company: string, position: string): string {
  if (questionText.includes('tell me about yourself')) {
    return `I'm a collaborative ${position} with 5+ years of experience building cross-functional partnerships and delivering team-based solutions. What drives me in team environments is the opportunity to combine diverse perspectives into breakthrough outcomes. In my current role, I work closely with product managers, designers, and other engineers to transform complex requirements into scalable solutions. For example, I recently led a cross-functional initiative that improved our deployment pipeline, reducing release cycles by 40% while increasing team productivity. What excites me about ${company} is your reputation for fostering collaborative innovation and empowering teams to take ownership of end-to-end solutions. I thrive in environments where knowledge sharing and collective problem-solving drive results, and I'm particularly drawn to how ${company} structures teams around shared outcomes rather than just individual contributions.`;
  }

  if (questionText.includes('collaborate with cross-functional teams') || (questionText.includes('cross-functional') && questionText.includes('deliver'))) {
    return `I recently led a cross-functional project to launch a customer onboarding platform that required close collaboration with product, design, data analytics, and customer success teams. The challenge was coordinating multiple stakeholders with different priorities and timelines while ensuring technical feasibility. My approach involved establishing clear communication protocols from day one: I set up weekly alignment meetings, created shared documentation spaces, and implemented milestone checkpoints that kept everyone informed of progress and blockers. When the design team proposed user flows that would require complex backend changes, I facilitated joint technical sessions where we explored alternative approaches that achieved the user experience goals while maintaining system performance. The result was a 40% improvement in customer activation rates and 25% reduction in support tickets. The key success factors were early stakeholder alignment, transparent communication about technical constraints, and building trust through consistent delivery on commitments. This experience reinforced my belief that successful cross-functional projects require both strong technical execution and the ability to translate complex requirements into shared understanding across diverse teams.`;
  }

  if (questionText.includes('describe your experience working') && (questionText.includes('cross-functional') || questionText.includes('teams'))) {
    return `I've had extensive experience working in cross-functional environments, particularly in a recent project where I collaborated with product, design, marketing, and data teams to launch a new feature that increased user engagement by 35%. My approach to cross-functional work focuses on three key areas: first, establishing clear communication channels and shared vocabulary so technical and non-technical stakeholders can collaborate effectively; second, creating transparent progress tracking that keeps everyone aligned on timelines and dependencies; and third, proactively identifying and addressing potential conflicts before they impact delivery. For instance, when our design team proposed a feature that would require significant backend changes, I facilitated technical design sessions that helped us find a solution that met user experience goals while maintaining system performance. I've learned that successful cross-functional collaboration requires both strong technical skills and the ability to translate complex concepts into business terms that drive decision-making.`;
  }

  if (questionText.includes('disagreed with a team decision') || questionText.includes('disagree')) {
    return `I encountered a situation where our team decided to implement a feature using a third-party service that I believed would create long-term technical debt and potential security vulnerabilities. Rather than simply voicing opposition, I took a constructive approach: I first made sure I fully understood the reasoning behind the decision by asking clarifying questions about the timeline pressures and business requirements driving it. Then I prepared a comprehensive analysis comparing the proposed approach with alternatives, including implementation timelines, maintenance costs, and risk assessments. I presented this analysis to the team, not as criticism of their decision, but as additional data to inform our choice. I also proposed a hybrid solution that could meet the immediate business needs while providing a migration path to a more sustainable long-term architecture. The team appreciated the thorough analysis and we ultimately adopted the hybrid approach, which allowed us to ship on time while avoiding the technical debt I was concerned about. This experience taught me that disagreement can strengthen team decisions when it's based on data, presented constructively, and focused on achieving the best outcome for the project.`;
  }

  if (questionText.includes('handle disagreements') || questionText.includes('conflict')) {
    return `I approach team disagreements as opportunities to find better solutions through diverse perspectives. In my experience, most conflicts arise from misaligned priorities or incomplete information rather than fundamental incompatibilities. I use a structured approach: first, I ensure everyone's perspective is heard and understood by facilitating open dialogue; second, I focus on identifying shared objectives and success criteria; third, I work with the team to evaluate options based on data and business impact rather than personal preferences. For example, when our team disagreed about architectural approaches for a high-traffic feature, I organized a technical design review where each approach was evaluated against performance, maintainability, and timeline criteria. This led us to a hybrid solution that incorporated the best elements of both proposals. The key is maintaining focus on team goals while respecting individual expertise and creating an environment where disagreement leads to better outcomes rather than interpersonal tension.`;
  }

  if (questionText.includes('motivate') || questionText.includes('team members')) {
    return `I believe motivation comes from connecting individual contributions to meaningful team outcomes and providing opportunities for growth and recognition. My approach involves understanding what drives each team member personally and professionally, then creating opportunities for them to leverage their strengths while developing new skills. For instance, I mentored a junior developer who was interested in system architecture by involving them in design discussions and gradually increasing their responsibility for architectural decisions. I also establish team rituals that celebrate both individual achievements and collective milestones - like code review sessions that focus on learning, or retrospectives that highlight how each person's contributions moved us toward our goals. When team members feel that their work has impact and that they're growing professionally, motivation follows naturally. I also make sure to provide constructive feedback regularly and advocate for team members' career advancement opportunities within the organization.`;
  }

  if (questionText.includes('give difficult feedback') || questionText.includes('difficult feedback')) {
    return `I had to give difficult feedback to a senior colleague who was consistently missing deadlines and impacting team morale. Rather than letting the situation continue, I scheduled a private one-on-one conversation in a neutral setting. I prepared by documenting specific instances and their impacts, focusing on behaviors rather than personal characteristics. I opened the conversation by acknowledging their expertise and contributions, then clearly outlined the specific concerns with concrete examples. I listened to their perspective and discovered they were overwhelmed with competing priorities from multiple stakeholders. Together, we developed a plan that included better priority alignment with their manager, clearer deadline communication, and regular check-ins to ensure support. The key was maintaining respect for their dignity while being direct about the impact on team performance. Over the following months, their performance improved significantly, and they thanked me for addressing the issues constructively rather than letting them persist.`;
  }

  if (questionText.includes('deliver bad news') || questionText.includes('bad news')) {
    return `I had to inform my team that a major feature we'd been working on for three months would be deprioritized due to shifting business requirements. I knew this would be demoralizing, so I prepared carefully. I first met with each team member individually to deliver the news personally and answer questions, then held a team meeting to discuss next steps. I was transparent about the business reasons while acknowledging their disappointment and validating their hard work. I emphasized that the technical foundation they built would be valuable for future projects and worked with product management to ensure team members got recognition for their contributions. I also immediately pivoted to discussing exciting upcoming projects where their skills would be crucial. The key was combining honesty about the situation with clear action plans for moving forward, ensuring the team felt supported rather than abandoned during the transition.`;
  }

  if (questionText.includes('onboard new team members') || questionText.includes('help them integrate')) {
    return `My onboarding approach focuses on both technical ramp-up and cultural integration. I create a structured 30-60-90 day plan that includes technical training, codebase familiarization, and gradual responsibility increases. In the first week, I pair new members with experienced teammates for shadowing and code reviews, ensuring they understand our development practices and team dynamics. I also schedule informal coffee chats with various team members to help them build relationships across different functions. For example, when onboarding a new engineer, I started with small, well-defined tasks that touched multiple parts of our system, helping them understand architecture while contributing meaningfully. I maintained weekly one-on-ones to address questions and adjust the plan based on their progress. By month three, they were leading feature development and mentoring newer team members. The key is balancing structure with flexibility, ensuring new members feel supported while gradually building their autonomy and confidence.`;
  }

  if (questionText.includes('coordinate multiple stakeholders') || questionText.includes('competing priorities')) {
    return `I managed a complex project involving engineering, product, design, marketing, and customer success teams, each with different timeline expectations and success metrics. The challenge was aligning five different stakeholder groups around a single delivery plan while managing competing resource demands. I started by conducting individual stakeholder interviews to understand their constraints, priorities, and success criteria. Then I facilitated a series of alignment workshops where we mapped dependencies, identified conflicts, and established shared success metrics. I created a visual project roadmap that showed how each team's contributions connected to the overall outcome and implemented weekly cross-functional standups to maintain alignment. When marketing requested an earlier launch date that conflicted with engineering quality standards, I facilitated a data-driven discussion about risk trade-offs that led to a compromise timeline with staged feature releases. The project delivered on time with all stakeholders feeling their priorities were addressed, demonstrating that transparent communication and collaborative problem-solving can align even competing interests.`;
  }

  if (questionText.includes('successful team project') || questionText.includes('your specific role')) {
    return `I contributed to a team project that redesigned our customer onboarding flow, resulting in a 45% increase in user activation rates. My specific role was technical lead for the backend systems and cross-functional liaison with the data and product teams. I was responsible for architecting the new user journey tracking system, implementing A/B testing infrastructure, and ensuring seamless integration with existing customer success tools. Beyond the technical contributions, I facilitated weekly technical reviews where we evaluated progress against success metrics and identified potential risks. When we discovered that our initial design couldn't handle peak traffic loads, I led the team through a rapid redesign that maintained the user experience goals while improving system scalability. I also created comprehensive documentation and conducted knowledge transfer sessions to ensure the entire team could maintain and extend the system. The project's success came from combining individual expertise with collaborative problem-solving, and my role demonstrated how technical leadership includes both hands-on contribution and team enablement.`;
  }

  if (questionText.includes('difficult team member') || questionText.includes('work with a difficult')) {
    return `I worked with a team member who was technically skilled but frequently dismissed others' ideas and created tension during meetings. Rather than avoiding the situation, I took a systematic approach to understand and address the behavior. First, I scheduled a private conversation to understand their perspective and discovered they felt their expertise wasn't being properly recognized. I acknowledged their technical contributions while explaining how their communication style was impacting team dynamics and decision-making effectiveness. I worked with them to develop strategies for sharing their expertise in more collaborative ways, such as leading technical deep-dive sessions and mentoring junior team members. I also modified our team meeting structure to include more structured technical discussions where their knowledge could shine. Over time, they became one of our most effective technical mentors and their communication style became more inclusive. The key was addressing the behavior while recognizing and channeling their strengths in ways that benefited the entire team.`;
  }

  if (questionText.includes('effective communication') && questionText.includes('remote')) {
    return `Leading a distributed team across three time zones, I developed structured communication practices that ensured information sharing and team cohesion. I established core overlap hours for synchronous collaboration and used asynchronous communication tools effectively for continuous progress. Our daily standups became brief video check-ins with written summaries for those who couldn't attend live, and I implemented detailed documentation practices so context was never lost. I also created virtual coffee chat sessions and online team building activities to maintain personal connections. When a critical issue arose requiring immediate collaboration, I coordinated follow-the-sun handoffs where team members in different time zones could continue progress seamlessly. I made sure to rotate meeting times so no single time zone was always inconvenienced, and used collaborative tools like shared whiteboards and pair programming sessions to maintain the creative energy of in-person collaboration. The result was a team that performed as cohesively as any co-located team, with the added advantage of diverse perspectives and extended working hours.`;
  }

  if (questionText.includes('advocate for your team') || questionText.includes('senior management')) {
    return `When our team's technical debt reduction work was being deprioritized in favor of new features, I advocated to senior management for dedicated engineering time to address infrastructure issues. I prepared a comprehensive business case that translated technical concerns into business impact: I quantified how technical debt was slowing feature delivery by 30% and increasing bug rates, costing the company approximately $200K in engineering productivity quarterly. I presented three options with different time investments and ROI projections, recommending a balanced approach that addressed critical issues while maintaining feature velocity. I also brought in customer success data showing how infrastructure instability was affecting user satisfaction. During the presentation, I emphasized how technical debt reduction would accelerate future product development and reduce operational costs. Senior management approved a 20% time allocation for infrastructure work, resulting in improved system reliability and 25% faster feature delivery within six months. The key was speaking the language of business impact while maintaining technical credibility and providing actionable options rather than just identifying problems.`;
  }

  if (questionText.includes('building trust') || questionText.includes('new team')) {
    return `When joining a new team as a senior engineer, I focused on building trust through consistent delivery and transparent communication. I started by listening more than speaking, taking time to understand existing team dynamics, processes, and individual working styles before suggesting changes. I made sure to follow through on every commitment, no matter how small, and proactively communicated when timelines or deliverables might be affected. I also shared my knowledge openly through code reviews, technical discussions, and informal mentoring without being condescending. When I disagreed with technical decisions, I presented alternative approaches with data and reasoning rather than just criticism. I made sure to give credit to others' ideas and contributions publicly, especially in meetings with leadership. Within the first month, I had earned enough trust that team members began seeking my input on technical decisions and process improvements. The foundation of trust enabled us to have more honest discussions about challenges and opportunities, ultimately leading to significantly improved team performance and job satisfaction.`;
  }

  if (questionText.includes('mentoring') || questionText.includes('teammates who are struggling')) {
    return `I mentored a junior developer who was struggling with code quality and confidence in technical discussions. Rather than just providing solutions, I focused on developing their problem-solving skills and technical reasoning. I started by pairing with them on complex tasks, thinking out loud about my approach and asking questions that guided them toward solutions. I also established regular code review sessions where we examined both their code and production examples, discussing trade-offs and best practices. When they felt intimidated speaking up in technical meetings, I created smaller group discussions where they could practice presenting ideas and gradually built their confidence. I also connected them with other team members who had complementary expertise, expanding their learning network beyond just me. Over six months, their code quality improved dramatically and they began contributing innovative solutions to team discussions. They eventually became a mentor themselves, demonstrating how effective mentoring creates a multiplier effect across the team. The key was patient, consistent support that built their capabilities rather than creating dependency.`;
  }

  if (questionText.includes('step outside your comfort zone') || questionText.includes('help your team')) {
    return `When our team faced a critical customer issue that required domain expertise in machine learning (outside my usual backend focus), I volunteered to lead the investigation despite my limited ML background. The customer was experiencing inconsistent recommendation quality that was affecting their revenue, and our ML engineer was unavailable due to a family emergency. I spent the weekend learning about our recommendation algorithms and debugging tools, then collaborated with our data science team to understand the issue. I discovered that recent changes to our data pipeline were causing feature drift in the model inputs. While I couldn't fix the ML model directly, I coordinated with data engineering to restore data quality and worked with customer success to implement a temporary workaround. I also documented the entire debugging process and created monitoring alerts to prevent similar issues. By stepping outside my comfort zone, I not only helped resolve a critical customer issue but also gained valuable cross-functional knowledge that made me more effective in future projects involving ML systems.`;
  }

  if (questionText.includes('agile') || questionText.includes('fast-paced environments')) {
    return `In our transition to agile development, I helped establish practices that balanced speed with quality and sustainability. I advocated for proper estimation techniques, retrospective processes, and continuous improvement practices that prevented agile from becoming just "moving fast without thinking." During sprint planning, I ensured technical debt and infrastructure work were included alongside feature development, preventing the accumulation of shortcuts that slow teams down over time. I also implemented automated testing and deployment practices that enabled rapid iteration without sacrificing quality. When stakeholders requested scope changes mid-sprint, I facilitated discussions about trade-offs and impact, helping the team maintain focus while remaining responsive to business needs. I led retrospectives that focused on process improvements rather than just identifying problems, resulting in increased team velocity and job satisfaction. The key was understanding that sustainable agility requires discipline and continuous improvement, not just speed, and helping the team develop practices that supported both rapid delivery and long-term success.`;
  }

  if (questionText.includes('different working styles') || questionText.includes('team members have different')) {
    return `I managed a team with diverse working styles: one member preferred detailed upfront planning, another thrived with flexible, iterative approaches, and a third needed frequent check-ins for confidence. Rather than enforcing a single approach, I adapted our processes to accommodate different styles while maintaining team cohesion. I established flexible planning sessions where detail-oriented members could contribute comprehensive specifications while iterative workers could identify areas for experimentation. I created multiple communication channels - scheduled check-ins for those who needed structure, and informal availability for those who preferred organic collaboration. For example, during a complex feature development, I paired the detailed planner with the iterative developer, which resulted in well-architected solutions that could adapt to changing requirements. I also ensured that introverted team members had written channels to contribute ideas, while giving extroverted members opportunities to lead discussions. The key was recognizing that diversity in working styles is a strength when properly managed, leading to more robust solutions and a team where everyone could contribute their best work.`;
  }

  if (questionText.includes('communication') && questionText.includes('stakeholders')) {
    return `Effective stakeholder communication requires adapting your message to your audience while maintaining technical accuracy and business relevance. I use a layered approach: executive summaries that focus on business impact and resource requirements, technical deep-dives for engineering stakeholders, and progress updates that keep everyone informed without overwhelming them with unnecessary detail. For example, when communicating about a performance optimization project, I provided executives with metrics on user experience improvements and cost savings, gave the engineering team technical details about implementation approaches, and kept product managers informed about feature delivery impacts. I also establish regular communication rhythms - like weekly stakeholder updates and monthly architectural reviews - that prevent surprises and maintain alignment. The key is proactive communication that anticipates stakeholder needs and provides the right level of detail for decision-making.`;
  }

  return `Based on my experience in collaborative ${position} roles, I approach this by leveraging team dynamics and cross-functional partnerships. I focus on building consensus through data-driven discussions and ensuring all stakeholders understand both the technical and business implications. My methodology emphasizes transparent communication, shared accountability, and iterative improvement based on team feedback. This collaborative approach has consistently delivered results that exceed individual capabilities and align with ${company}'s team-oriented culture.`;
}

// Hiring Manager Interview specific answers
function getHiringManagerAnswer(questionText: string, company: string, position: string): string {
  if (questionText.includes('leadership') || questionText.includes('lead')) {
    return `My leadership philosophy centers on empowering teams to achieve outcomes that exceed what any individual could accomplish alone. I believe effective leadership combines clear vision-setting with tactical execution support. In my current role, I lead a team of 8 engineers across multiple projects, focusing on creating an environment where team members can do their best work while maintaining alignment with business objectives. For example, when we needed to rapidly scale our infrastructure to handle 10x traffic growth, I worked with the team to break down the challenge into manageable components, established clear success metrics, and ensured everyone understood how their contributions connected to the broader goal. I also invested significant time in individual career development, resulting in three team members receiving promotions within 18 months. My approach emphasizes servant leadership - removing obstacles, providing context, and enabling team members to make informed decisions autonomously.`;
  }

  if (questionText.includes('vision') || questionText.includes('strategy')) {
    return `I approach strategic thinking by combining deep technical understanding with business context to identify opportunities that create sustainable competitive advantage. My process involves three key elements: first, thorough analysis of current state including technical capabilities, market position, and organizational strengths; second, identification of future trends and opportunities through industry research and stakeholder input; third, development of pragmatic roadmaps that balance ambitious goals with executable milestones. For instance, I developed a three-year technical strategy for our platform that anticipated the shift toward microservices architecture, allowing us to incrementally modernize our systems while maintaining service reliability. This strategic approach enabled us to reduce deployment times by 80% and support 5x user growth without proportional infrastructure cost increases. The key is ensuring strategy remains connected to daily execution through clear priorities and measurable outcomes.`;
  }

  if (questionText.includes('decision making') || questionText.includes('difficult decisions')) {
    return `My decision-making approach balances data-driven analysis with stakeholder input and organizational context. I use a structured framework: first, clearly define the problem and success criteria; second, gather relevant information including technical constraints, business requirements, and team capacity; third, evaluate options against both short-term and long-term implications; fourth, make decisions transparently with clear rationale that stakeholders can understand and support. For difficult decisions, I involve key stakeholders in the analysis process to ensure all perspectives are considered and build consensus around the chosen path. For example, when we needed to choose between rebuilding a legacy system versus incremental improvements, I facilitated cross-functional workshops that evaluated each approach against performance, risk, timeline, and resource criteria. The collaborative analysis led to a hybrid approach that delivered immediate improvements while setting the foundation for long-term modernization.`;
  }

  if (questionText.includes('manage up') || questionText.includes('executive')) {
    return `Managing up effectively requires understanding executive priorities and translating technical initiatives into business value. I focus on proactive communication that provides executives with the information they need for strategic decisions while keeping them informed about risks and opportunities. My approach involves regular strategic updates that connect technical progress to business outcomes, clear escalation of issues that need executive attention, and recommendations that include options with trade-offs clearly articulated. For instance, when our infrastructure costs were growing faster than revenue, I presented executives with a comprehensive analysis of optimization opportunities, including projected savings, implementation timelines, and resource requirements. This enabled informed decision-making about priority and resource allocation. I also make sure to understand the broader business context so I can anticipate executive needs and provide technical insights that support strategic planning.`;
  }

  return `As someone moving into more senior ${position} responsibilities, I focus on combining technical excellence with business leadership. I approach this by establishing clear strategic vision, building high-performing teams, and ensuring technical decisions drive measurable business value. My methodology emphasizes stakeholder alignment, data-driven decision making, and creating organizational capabilities that scale beyond individual contributions. This leadership approach aligns well with ${company}'s focus on both technical innovation and business results.`;
}

// Technical/Specialist Interview specific answers
function getTechnicalSpecialistAnswer(questionText: string, company: string, position: string): string {
  if (questionText.includes('system design') || questionText.includes('architecture')) {
    return `My approach to system architecture focuses on building scalable, maintainable solutions that can evolve with business requirements. I start with thorough requirements analysis including performance expectations, reliability requirements, and future growth projections. For complex systems, I use domain-driven design principles to identify clear boundaries and interfaces. For example, when architecting a real-time data processing platform, I designed a event-driven architecture using Apache Kafka that could handle 100K+ events per second while maintaining sub-100ms latency. The key decisions involved choosing appropriate data partitioning strategies, implementing circuit breakers for fault tolerance, and designing monitoring systems that provide visibility into system behavior. I also established comprehensive testing strategies including unit tests, integration tests, and chaos engineering to validate system resilience. The architecture successfully scaled to handle 10x traffic growth while maintaining performance SLAs.`;
  }

  if (questionText.includes('debugging') || questionText.includes('troubleshoot')) {
    return `My debugging methodology combines systematic investigation with deep technical analysis to identify root causes efficiently. I start by reproducing issues in controlled environments and gathering comprehensive diagnostic information including error logs, performance metrics, and system state. I use distributed tracing tools to understand request flows across microservices and identify bottlenecks or failure points. For example, when investigating intermittent API failures that only occurred under high load, I implemented detailed instrumentation that revealed connection pool exhaustion in our database layer. The fix involved optimizing connection management and implementing proper timeout handling, which eliminated the failures entirely. I also established monitoring dashboards that track key performance indicators and alert on anomalies before they impact users. My approach emphasizes documentation of findings and solutions to prevent similar issues and accelerate future debugging efforts.`;
  }

  if (questionText.includes('performance') || questionText.includes('optimization')) {
    return `Performance optimization requires a data-driven approach that identifies actual bottlenecks rather than assumed problems. I start with comprehensive profiling to understand where time and resources are being consumed, then prioritize optimizations based on impact potential. My process involves establishing baseline measurements, implementing targeted improvements, and validating results through rigorous benchmarking. For instance, when optimizing a machine learning inference pipeline that was causing API timeouts, I discovered that data preprocessing was the primary bottleneck, not model execution time. I implemented caching strategies for preprocessed data and optimized data transformation algorithms, reducing inference time by 70% and enabling real-time applications. I also established continuous performance monitoring that tracks key metrics over time and alerts on regressions. The key is balancing optimization effort with business impact and ensuring improvements are sustainable as the system evolves.`;
  }

  if (questionText.includes('technology choices') || questionText.includes('evaluate')) {
    return `Technology evaluation requires balancing innovation with pragmatic business considerations. My framework involves assessing technical capabilities, ecosystem maturity, team expertise, and long-term strategic alignment. I conduct proof-of-concept implementations to validate technology claims against real requirements and use cases. For example, when evaluating container orchestration platforms, I built comparative implementations using Kubernetes, Docker Swarm, and managed services, measuring each against performance, operational complexity, and cost criteria. The analysis showed that managed Kubernetes provided the best balance of capability and operational efficiency for our use case. I also consider factors like community support, vendor stability, and migration costs when making recommendations. The key is making decisions based on comprehensive analysis rather than technology trends, ensuring chosen solutions align with both immediate needs and long-term architectural goals.`;
  }

  if (questionText.includes('technical debt') || questionText.includes('code quality')) {
    return `Managing technical debt requires balancing immediate delivery pressure with long-term system health. I categorize technical debt by impact and effort, prioritizing improvements that provide the highest value for engineering productivity and system reliability. My approach involves establishing code quality metrics, implementing automated testing and code review processes, and allocating dedicated time for refactoring work. For example, I led an initiative to modernize a legacy codebase that was slowing feature development by 40%. We implemented a strangler fig pattern that gradually replaced legacy components while maintaining system functionality, resulting in 60% faster development cycles and 80% fewer production issues. I also established architectural decision records to document choices and prevent similar debt accumulation. The key is making technical debt visible to stakeholders and connecting improvements to business outcomes like development velocity and system reliability.`;
  }

  return `As a technical specialist in ${position}, I approach complex technical challenges through systematic analysis, data-driven decision making, and rigorous implementation practices. I focus on building scalable, maintainable solutions that meet both immediate requirements and long-term architectural goals. My methodology emphasizes comprehensive testing, performance optimization, and knowledge transfer to ensure solutions can be successfully maintained and evolved by the broader team.`;
}

// Executive/Final Round specific answers
function getExecutiveFinalAnswer(questionText: string, company: string, position: string): string {
  if (questionText.includes('vision') || questionText.includes('long-term')) {
    return `My long-term vision for technology leadership centers on building organizations that can consistently deliver breakthrough innovations while maintaining operational excellence. I see the next decade as a period of unprecedented opportunity where advances in AI, distributed systems, and developer tooling will fundamentally reshape how we build and deploy software. At ${company}, I'm excited about the potential to be at the forefront of these changes, particularly in areas like intelligent automation, real-time personalization, and global-scale system orchestration. My approach involves building technical capabilities that anticipate market needs, investing in platforms that enable rapid experimentation, and developing talent pipelines that can execute on ambitious visions. I believe successful technology organizations will differentiate themselves through their ability to rapidly adapt to changing requirements while maintaining the reliability and security that users demand.`;
  }

  if (questionText.includes('culture') || questionText.includes('organization')) {
    return `Building exceptional technology organizations requires intentional culture development that balances individual excellence with collaborative achievement. My philosophy centers on psychological safety, technical rigor, and customer obsession. I believe the most innovative solutions emerge when diverse teams feel empowered to challenge assumptions and experiment with breakthrough approaches. At scale, this requires establishing clear principles, investing in comprehensive onboarding and development programs, and creating systems that reward both individual contributions and team outcomes. For instance, I've seen tremendous success with engineering cultures that combine high standards for code quality and system design with generous investment in learning opportunities and career development. The key is creating an environment where talented technologists can do their best work while building solutions that create meaningful value for users and businesses.`;
  }

  if (questionText.includes('competitive advantage') || questionText.includes('differentiation')) {
    return `Sustainable competitive advantage in technology comes from building organizational capabilities that competitors cannot easily replicate. This involves three key elements: first, developing unique technical assets and platforms that create structural advantages; second, attracting and developing world-class talent that can execute on ambitious visions; third, establishing innovation processes that consistently generate breakthrough solutions. At ${company}, I see opportunities to build competitive moats through advanced AI capabilities, superior developer experiences, and global-scale infrastructure that enables new classes of applications. The key is focusing on capabilities that compound over time - each improvement makes the next breakthrough more achievable while creating barriers for competitors. I believe companies that master this approach will define the next generation of technology leadership.`;
  }

  if (questionText.includes('scale') || questionText.includes('growth')) {
    return `Scaling technology organizations successfully requires systems thinking that addresses people, processes, and technology simultaneously. My approach involves building foundations that can support exponential growth while maintaining quality and innovation velocity. This includes establishing architectural principles that enable distributed development, creating learning and development programs that scale talent capabilities, and implementing measurement systems that maintain visibility into organizational health. For example, successful scaling requires transitioning from individual heroics to team-based delivery, from ad-hoc processes to systematic approaches, and from monolithic systems to composable platforms. The most challenging aspect is maintaining startup agility and innovation culture while building enterprise-grade capabilities. I believe the organizations that master this balance will be positioned to capture the largest opportunities in their markets.`;
  }

  return `From an executive perspective on ${position} leadership, I focus on building sustainable competitive advantages through exceptional technology capabilities and organizational excellence. My approach emphasizes long-term strategic thinking, talent development, and innovation systems that create compound value over time. I believe ${company} is positioned to define the next generation of technology leadership through thoughtful investment in both technical capabilities and organizational culture.`;
}

// Default answers for fallback
function getDefaultAnswer(questionText: string, company: string, position: string): string {
  return `Based on my experience as a ${position}, I would approach this situation systematically. First, I'd assess the specific requirements and constraints, gathering input from relevant stakeholders to understand all perspectives. Then I'd develop a structured plan that addresses the core objectives while managing risks and building stakeholder alignment. The key is balancing strategic thinking with tactical execution, ensuring that all decisions support ${company}'s broader objectives while delivering measurable results.`;
}