import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Star, CheckCircle, BarChart, Lightbulb } from "lucide-react";

export default function WGLL() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const [, setLocation] = useLocation();

  const { data: session } = useQuery({
    queryKey: [`/api/sessions/${sessionId}`],
    enabled: !!sessionId,
  });

  const { data: questions } = useQuery({
    queryKey: ["/api/questions", session?.interviewStage],
    queryFn: () => {
      if (!session?.interviewStage) return Promise.resolve([]);
      return fetch(`/api/questions?type=${session.interviewStage}`).then(res => res.json());
    },
    enabled: !!session?.interviewStage,
  });

  const { data: responses } = useQuery({
    queryKey: [`/api/responses/session/${sessionId}`],
    enabled: !!sessionId,
  });

  if (!session || !questions || !responses) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-blue to-secondary-purple flex items-center justify-center">
        <div className="text-white text-lg">Loading expert guidance...</div>
      </div>
    );
  }

  // Use all questions for the session's interview stage
  const sessionQuestions = questions || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-blue to-secondary-purple">
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center text-white mb-8">
          <h1 className="text-4xl font-bold mb-4">What Good Looks Like (WGLL)</h1>
          <p className="text-xl opacity-90">Expert Model Answers & Success Strategies</p>
          <div className="mt-4 flex items-center justify-center space-x-4">
            <Badge variant="secondary" className="text-lg py-2 px-4">
              {session.interviewStage.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} Interview
            </Badge>
            <Badge variant="outline" className="text-white border-white text-lg py-2 px-4">
              {session.company}
            </Badge>
          </div>
        </div>

        {/* Interview Excellence Framework */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart className="w-6 h-6 text-success-green" />
              <span>Interview Excellence Framework</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3 text-center">Preparation Strategy</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Study model answers for your interview type</li>
                  <li>• Practice with company-specific context</li>
                  <li>• Review success factors before interviews</li>
                  <li>• Prepare quantifiable examples and metrics</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3 text-center">Response Framework</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Start with context and end with impact</li>
                  <li>• Include specific methodologies and tools</li>
                  <li>• Demonstrate systematic problem-solving</li>
                  <li>• Connect to business outcomes</li>
                </ul>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3 text-center">Continuous Improvement</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Practice responses with timing</li>
                  <li>• Record yourself and review delivery</li>
                  <li>• Adapt examples for different companies</li>
                  <li>• Seek feedback from practice sessions</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expert Model Answers */}
        <div className="space-y-6">
          {sessionQuestions.map((question, index) => {
            const modelAnswer = getModelAnswer(question, session);
            const successFactors = getSuccessFactors(question, session);

            return (
              <Card key={question.id} className="overflow-hidden">
                <CardHeader className="bg-gray-50">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary-blue text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg text-gray-900 mb-2">
                        {question.question}
                      </CardTitle>
                      <div className="flex flex-wrap gap-2">
                        {question.tags?.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        <Badge variant="outline" className="text-xs">
                          {question.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  {/* Expert Model Answer */}
                  <div className="mb-6">
                    <h4 className="flex items-center text-lg font-semibold text-gray-900 mb-3">
                      <Star className="w-5 h-5 text-warning-yellow mr-2" />
                      Expert Model Answer
                    </h4>
                    <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-primary-blue">
                      <p className="text-gray-800 leading-relaxed whitespace-pre-line">
                        {modelAnswer}
                      </p>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {/* Key Success Factors */}
                  <div>
                    <h4 className="flex items-center text-lg font-semibold text-gray-900 mb-3">
                      <CheckCircle className="w-5 h-5 text-success-green mr-2" />
                      Key Success Factors
                    </h4>
                    <div className="bg-green-50 rounded-lg p-4 border-l-4 border-success-green">
                      <ul className="space-y-2">
                        {successFactors.map((factor, factorIndex) => (
                          <li key={factorIndex} className="flex items-start space-x-3 text-gray-800">
                            <CheckCircle className="w-5 h-5 text-success-green mt-0.5 flex-shrink-0" />
                            <span className="leading-relaxed">{factor}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center space-x-4 mt-8">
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

// Universal model answer generation - no industry-specific context
function getModelAnswer(question: any, session: any): string {
  const company = session?.company || "the company";
  const questionText = question.question.toLowerCase();

  // Technical-Specialist Question Patterns
  if (questionText.includes('integrate') && (questionText.includes('systems') || questionText.includes('apis'))) {
    return `I led a complex integration project where ${company} needed to connect our core business system with three external partner APIs - a payment processor, CRM platform, and analytics service. The challenge was that each system used different authentication protocols (OAuth 2.0, API keys, and SAML), had varying rate limits, and required different data formats. I started by mapping the data flow requirements and designing a middleware layer using Node.js and Express that could handle all three integrations seamlessly. I implemented retry logic with exponential backoff for handling rate limits, created comprehensive error logging to track integration failures, and built a monitoring dashboard to visualize system health in real-time. For data consistency, I designed idempotent operations and implemented transaction rollback capabilities. The most complex part was handling the payment reconciliation process where financial data needed to be synchronized across all three systems while maintaining strict security and audit requirements. I also created comprehensive API documentation and established automated testing for all integration points. The project took 4 months and now processes over 10,000 transactions daily with 99.8% uptime, reducing manual data entry by 85% and improving order processing time by 60%.`;
  }

  if (questionText.includes('technical documentation') && questionText.includes('knowledge sharing')) {
    return `I developed a comprehensive technical documentation strategy for ${company}'s core technology platform that needed to serve multiple audiences - developers, product managers, sales engineers, and external partners. I started by conducting a documentation audit and discovered that our existing docs were fragmented across wikis, code comments, and individual README files, making knowledge transfer extremely difficult. I implemented a three-tier documentation architecture: first, interactive API documentation using Swagger/OpenAPI that auto-generated from our codebase; second, comprehensive architectural decision records (ADRs) that explained the 'why' behind technical choices; and third, practical tutorials and runbooks for common operations. For knowledge sharing, I established weekly 'Tech Talks' where team members presented deep dives on specific systems or technologies, and I created a 'Technical Rotation' program where developers spent time with different teams to understand cross-functional requirements. I also implemented documentation-as-code practices where docs lived alongside the codebase and were reviewed as part of our pull request process. The key innovation was creating 'Documentation Champions' in each team who were responsible for maintaining their area's documentation quality. Within 6 months, our new developer onboarding time dropped from 3 weeks to 5 days, customer integration time reduced by 50%, and our internal knowledge sharing survey scores improved from 3.2/5 to 4.7/5. The system now serves as the model for documentation practices across ${company}.`;
  }

  if (questionText.includes('complex technical problem') && questionText.includes('solving')) {
    return `I solved a critical performance issue with ${company}'s data processing pipeline that was causing 8-hour delays in customer reports and threatening our SLA commitments. The system was processing 100GB of customer data nightly, but execution time had gradually increased from 2 hours to 10+ hours over six months. Other team members had tried optimizing individual queries and adding more servers, but the issue persisted. I took a systematic approach, starting with comprehensive profiling using application performance monitoring (APM) tools to identify bottlenecks. I discovered the root cause wasn't the database queries themselves, but a memory leak in our Python data transformation scripts that was causing garbage collection pauses and eventually system swapping. The leak was triggered by a third-party library that wasn't properly releasing memory when processing large file datasets. I implemented a solution that involved: first, rewriting the memory-intensive operations to use streaming processing instead of loading entire datasets into memory; second, implementing proper connection pooling and resource cleanup; and third, adding memory usage monitoring with automatic circuit breakers that would restart processing workers before memory exhaustion. I also created a comprehensive test suite that simulated production data volumes to catch similar issues in the future. The fix reduced processing time to 90 minutes while handling 40% more data volume, and we haven't had a performance issue since. This solution saved ${company} an estimated $200K annually in infrastructure costs and prevented potential customer churn.`;
  }

  if (questionText.includes('debug') && questionText.includes('critical system failure')) {
    return `I was called in to debug a critical failure in ${company}'s payment processing system that was causing transaction failures and payment delays. The system had been running fine for months, then suddenly started throwing intermittent errors affecting 30% of transactions during peak hours. The immediate business impact was severe - we were at risk of losing $50K in daily revenue. I started with incident response protocols: assembled a war room, established communication channels with stakeholders, and began systematic debugging. First, I analyzed error logs and identified patterns - failures were occurring only during high-load periods and seemed related to database connection timeouts. I used distributed tracing tools to follow request paths and discovered that our connection pool was being exhausted, but normal monitoring hadn't caught it because the pool size had been dynamically adjusted by a recent auto-scaling update. The root cause was a subtle change in our cloud provider's connection limits that interacted poorly with our scaling logic. I implemented an immediate fix by adjusting connection pool parameters and timeout settings, which restored 95% functionality within 2 hours. For the long-term solution, I redesigned our database connection strategy to use connection multiplexing, implemented better monitoring of connection pool health, and created automated alerts for connection saturation before it became critical. I also established better testing procedures for infrastructure changes. The entire incident was resolved in 8 hours with zero data loss, and our improved monitoring prevented three similar issues over the following months. This experience led me to create our current incident response playbook, which has reduced average resolution time by 60%.`;
  }

  if (questionText.includes('code quality') && questionText.includes('maintainability')) {
    return `I implemented a comprehensive code quality framework for ${company}'s core application platform that needed to meet strict SOX compliance requirements while maintaining development velocity. When I joined the project, code review was inconsistent, technical debt was accumulating, and we had suffered two production incidents due to quality issues. I established a multi-layered approach: first, implemented automated code quality gates using SonarQube that blocked deployments if code coverage dropped below 85% or if security vulnerabilities were detected. Second, I created comprehensive coding standards documentation with practical examples and integrated linting tools (ESLint, Prettier, and custom rules) into our CI/CD pipeline. Third, I instituted mandatory peer code reviews with a structured checklist covering functionality, security, performance, and maintainability. I also established 'Code Quality Champions' - senior developers who provided guidance and mentoring on best practices. For technical debt management, I implemented a 'Scout Rule' where developers had to improve code they encountered, and I allocated 20% of each sprint to refactoring work. I created dashboards that tracked code quality metrics over time and made them visible to leadership to ensure continued investment. The results were remarkable: our defect rate dropped by 70% within 6 months, development velocity actually increased by 25% due to reduced debugging time, and our compliance audits now consistently pass with zero code-related findings. The framework has become the standard across ${company} and is being adopted by other teams. The key was making quality measurement transparent and tying it directly to business outcomes.`;
  }

  if (questionText.includes('performance') && (questionText.includes('optimization') || questionText.includes('scalability'))) {
    return `I led a critical performance optimization project for ${company}'s customer onboarding platform that was struggling to handle our rapidly growing user base. The system supported 500 concurrent users when I started, but we needed to scale to 5,000 users across multiple regions within 6 months. Initial load testing revealed that response times degraded exponentially under load, with some operations taking 30+ seconds during peak usage. I conducted a comprehensive performance analysis using profiling tools and identified three major bottlenecks: inefficient database queries with N+1 problems, lack of caching strategy, and a monolithic architecture that couldn't scale horizontally. My optimization strategy involved: first, query optimization where I implemented database indexing, rewrote complex joins, and introduced read replicas for reporting queries; second, implementing a multi-tier caching strategy using Redis for session data and application-level caching for frequently accessed user data; third, decomposing critical components into microservices that could scale independently. I also implemented connection pooling, asynchronous processing for heavy operations, and CDN integration for static assets. The most challenging aspect was maintaining data consistency across the distributed architecture while ensuring ACID properties for financial transactions. I used event sourcing and CQRS patterns to handle this complexity. The results exceeded expectations: average response time improved from 5 seconds to 200ms, the system now comfortably handles 10,000 concurrent users, and we reduced infrastructure costs by 40% through more efficient resource utilization. This optimization enabled ${company} to expand into new markets 3 months ahead of schedule.`;
  }

  if (questionText.includes('learn') && questionText.includes('new technology') && questionText.includes('quickly')) {
    return `I had to rapidly learn GraphQL and Apollo Federation when ${company} needed to integrate with a major e-commerce platform within 6 weeks. I had never worked with GraphQL federations before, but the project was critical for our Q4 revenue targets. I created a systematic learning plan: first, I dedicated 2 hours each morning to studying official documentation and tutorials before daily meetings started. Second, I built small proof-of-concept projects to test my understanding, starting with basic schema federation and gradually increasing complexity. Third, I joined online communities and found a mentor who had extensive experience with the technology. Fourth, I documented everything I learned in our team wiki, which helped reinforce my knowledge and created a resource for future team members. The breakthrough came when I stopped trying to understand everything at once and focused on just what we needed for the immediate integration. Within 3 weeks, I had built a working prototype that successfully federated queries across our product catalog and user management systems. I then spent the remaining time optimizing performance and adding error handling. The final integration processed 100,000 product queries daily with 99.9% reliability. This experience taught me that rapid technology adoption requires focused learning, practical application, and leveraging community knowledge rather than trying to master everything independently.`;
  }

  if (questionText.includes('database design') && questionText.includes('optimization')) {
    return `I redesigned ${company}'s customer analytics database that was struggling with query performance and data integrity issues. The existing system had grown organically over 3 years, with tables that violated normal forms, missing indexes, and inefficient queries that were taking 45+ seconds to execute. The analytics team was spending hours waiting for reports, and we were approaching the limits of our current hardware. I started with a comprehensive analysis using EXPLAIN ANALYZE to identify the worst-performing queries and database profiling tools to understand resource utilization patterns. I discovered several critical issues: first, the main customer events table had over 50 columns with poor normalization; second, we were missing composite indexes on frequently queried column combinations; third, our JSON data storage was being queried inefficiently. My optimization strategy involved: first, redesigning the schema with proper normalization while maintaining backward compatibility through database views; second, implementing a comprehensive indexing strategy including partial indexes for recent customers and covering indexes for read-heavy queries; third, partitioning large tables by creation date to improve query performance and maintenance operations. I also implemented query optimization techniques like materialized views for complex aggregations and introduced connection pooling to handle concurrent access more efficiently. For data integrity, I added proper foreign key constraints and implemented database triggers for audit logging. The results were dramatic: average query time dropped from 45 seconds to under 2 seconds, our monthly database maintenance window reduced from 8 hours to 30 minutes, and we could handle 5x more concurrent users. The optimized database enabled ${company} to launch real-time customer behavior analytics that previously would have been impossible.`;
  }

  // Executive/Final Round Question Patterns
  if (questionText.includes('crisis management') || (questionText.includes('crisis') && questionText.includes('unexpected challenges'))) {
    return `I successfully managed a critical crisis at ${company} when our primary revenue product faced a major security vulnerability affecting 80% of our customer base. The immediate impact was severe - we were at risk of losing 60% of our customers and facing potential lawsuits. I immediately activated our crisis management protocol: first, I assembled a cross-functional crisis team including engineering, security, legal, customer success, and communications; second, I established a war room with hourly status updates and clear decision-making authority; third, I implemented transparent communication with all stakeholders including customers, partners, regulatory bodies, and the media. My strategic approach focused on three priorities: immediate risk mitigation, stakeholder confidence restoration, and long-term recovery planning. For risk mitigation, I implemented emergency security patches, isolated affected systems, and deployed 24/7 monitoring. For stakeholder confidence, I personally led communication efforts, providing transparent updates every 6 hours and establishing dedicated support channels. For recovery, I redesigned our security architecture, implemented additional verification layers, and created a customer retention program with extended warranties. The crisis resolution took 6 months, but we ended up stronger - our enhanced security framework became an industry benchmark and we gained 40% more enterprise customers. This experience taught me that effective crisis management requires immediate action, transparent communication, and the ability to transform challenges into competitive advantages.`;
  }

  if (questionText.includes('strategic vision') || (questionText.includes('long-term') && questionText.includes('vision'))) {
    return `I developed and executed a transformative 5-year strategic vision for ${company} that repositioned us from a conventional service provider to a technology-enabled industry disruptor. When I joined the strategic planning process, ${company} was facing declining market share and increasing competitive pressure. I led a comprehensive strategic analysis involving market research, competitive intelligence, and internal capability assessment. The vision I proposed centered on three pillars: platform-based service delivery, strategic technology partnerships, and expansion into adjacent markets. To build stakeholder alignment, I conducted over 50 individual meetings with board members, investors, key customers, and department heads to understand their perspectives and incorporate feedback. I created a compelling narrative that connected our existing strengths to future opportunities, showing how our deep industry knowledge could be leveraged through technology to deliver unprecedented value. For execution, I established a Strategic Transformation Office with dedicated resources and quarterly milestone reviews. I also implemented a comprehensive change management program including leadership development, cultural transformation initiatives, and performance metric alignment. The most challenging aspect was balancing short-term financial performance with long-term investment requirements - I secured board approval for a $150M investment program by demonstrating clear ROI projections and staged implementation with measurable milestones. The strategic vision delivered exceptional results: we built a technology platform serving 500,000+ users, established partnerships with 15 industry leaders, and grew revenue by 250%. Most importantly, the vision created a culture of innovation and strategic thinking that continues to drive ${company}'s success. This experience demonstrated that effective strategic vision requires thorough analysis, stakeholder engagement, disciplined execution, and the courage to make bold bets on the future.`;
  }

  // Phone/Initial Screening Question Patterns
  if (questionText.includes('why interested') || (questionText.includes('why') && questionText.includes('company'))) {
    return `I'm genuinely excited about ${company} because of your innovative market position and strong growth trajectory in the industry. What initially caught my attention was your reputation for technological excellence and customer-centric innovation. After researching extensively, I'm particularly impressed by your market-leading solutions, strategic vision for industry transformation, and strong company culture. This aligns perfectly with my background in strategic business development where I've driven growth, managed partnerships, and executed market expansion strategies. I'm excited about the opportunity to contribute to ${company}'s mission while growing my career in an organization that values innovation, collaboration, and sustainable growth. The role represents the perfect intersection of my skills, interests, and career aspirations.`;
  }

  if (questionText.includes('salary') && questionText.includes('expectations')) {
    return `Based on my research of market rates for this role and my relevant experience, I'm looking for a compensation package in the range of $100,000 to $130,000 annually. This aligns with industry benchmarks for business development professionals with my experience in strategic planning and market expansion. However, I'm very interested in ${company} and the growth opportunities this role offers, so I'm open to discussing the complete compensation package including benefits, equity, and professional development opportunities. I believe the most important factor is finding the right mutual fit where I can contribute significantly to ${company}'s success while advancing my career goals. I'm confident that if we're aligned on the role responsibilities and growth potential, we can find a compensation structure that works for both parties.`;
  }

  // Functional/Team Interview Question Patterns  
  if (questionText.includes('work style') || (questionText.includes('describe') && questionText.includes('working style'))) {
    return `My working style is collaborative and results-oriented, with a strong focus on communication and continuous improvement. I thrive in environments where I can work closely with cross-functional teams to solve complex problems and deliver measurable outcomes. For business projects, I favor agile methodologies with iterative feedback loops, data-driven decision making, and transparent progress tracking. I'm naturally curious and ask lots of questions upfront to understand requirements thoroughly, then I work independently while maintaining regular communication with stakeholders. I believe in proactive problem-solving - I try to anticipate challenges and develop contingency plans rather than just reacting to issues. My colleagues would describe me as reliable, detail-oriented, and someone who brings positive energy to team dynamics. I'm comfortable with both leading initiatives and supporting others' projects, and I always prioritize team success over individual recognition. I also value work-life balance and believe that sustainable performance comes from managing energy effectively rather than just working longer hours.`;
  }

  if (questionText.includes('team conflict') || (questionText.includes('conflict') && questionText.includes('colleague'))) {
    return `I experienced a significant team conflict when working on a product launch project where our marketing team and technical team disagreed on feature prioritization and timeline. The disagreement was escalating and threatening our project deadline. I took initiative to resolve the conflict by first having individual conversations with key stakeholders to understand their underlying concerns and constraints. I discovered that the conflict wasn't really about the features themselves, but about each team having different success metrics and communication styles. I facilitated a structured discussion where both teams could present their perspectives and find common ground. We established shared success criteria and created a collaborative framework where marketing defined customer requirements while technical determined implementation approach. I also implemented weekly cross-team check-ins to prevent future misunderstandings. The result was not only resolving the immediate conflict but creating a stronger working relationship that improved all subsequent collaborations. This experience taught me that most team conflicts stem from misaligned expectations or poor communication rather than genuine disagreements, and that addressing root causes leads to better long-term outcomes.`;
  }

  // Default response for unmatched questions
  return `Based on my experience in strategic business development, I would approach this situation systematically. First, I'd assess the specific requirements and constraints, gathering input from relevant stakeholders to understand all perspectives. Then I'd develop a structured plan that addresses the core objectives while managing risks and building stakeholder alignment. For example, in a similar situation at my previous company, I successfully navigated comparable challenges by establishing clear success metrics, maintaining transparent communication, and adapting my approach based on real-time feedback. The key is balancing strategic thinking with tactical execution, ensuring that all decisions support ${company}'s broader objectives while delivering measurable results. This methodology has consistently helped me achieve positive outcomes even in complex situations.`;
}

// Success factors generation based on question patterns
function getSuccessFactors(question: any, session: any): string[] {
  const questionText = question.question.toLowerCase();
  
  // Technical-Specialist Success Factors
  if (questionText.includes('integrate') && (questionText.includes('systems') || questionText.includes('apis'))) {
    return [
      "Map data flow requirements and authentication protocols before starting development",
      "Implement comprehensive error handling with retry logic and exponential backoff for resilience",
      "Create monitoring dashboards and automated testing for all integration endpoints",
      "Design idempotent operations and transaction rollback capabilities for data consistency"
    ];
  }

  if (questionText.includes('technical documentation') && questionText.includes('knowledge sharing')) {
    return [
      "Implement documentation-as-code practices where docs are reviewed alongside pull requests",
      "Create multi-tier architecture: API docs, architectural decision records, and practical tutorials",
      "Establish Documentation Champions in each team to maintain quality and ownership",
      "Measure success through onboarding time reduction and knowledge sharing survey scores"
    ];
  }

  if (questionText.includes('complex technical problem') && questionText.includes('solving')) {
    return [
      "Use systematic profiling and APM tools to identify root causes rather than treating symptoms",
      "Implement comprehensive monitoring with memory usage tracking and automatic circuit breakers",
      "Create test suites that simulate production data volumes to catch similar issues early",
      "Document solutions thoroughly and establish preventive measures for future incidents"
    ];
  }

  if (questionText.includes('debug') && questionText.includes('critical system failure')) {
    return [
      "Establish incident response protocols with war rooms and clear communication channels",
      "Use distributed tracing tools to systematically follow request paths and identify patterns",
      "Implement immediate fixes for restoration while designing long-term architectural solutions",
      "Create comprehensive monitoring and alerting systems to prevent similar incidents"
    ];
  }

  if (questionText.includes('code quality') && questionText.includes('maintainability')) {
    return [
      "Implement automated quality gates that block deployments when standards aren't met",
      "Establish Code Quality Champions who provide mentoring and maintain coding standards",
      "Apply the Scout Rule where developers improve code they encounter during regular work",
      "Track quality metrics over time and make them visible to leadership for continued investment"
    ];
  }

  if (questionText.includes('performance') && (questionText.includes('optimization') || questionText.includes('scalability'))) {
    return [
      "Conduct comprehensive performance analysis using profiling tools before making changes",
      "Implement multi-tier optimization: database queries, caching strategy, and microservices architecture",
      "Use event sourcing and CQRS patterns to maintain data consistency in distributed systems",
      "Measure results through specific metrics: response time, concurrent user capacity, and infrastructure costs"
    ];
  }

  if (questionText.includes('learn') && questionText.includes('new technology') && questionText.includes('quickly')) {
    return [
      "Create systematic learning plans with dedicated time blocks before daily responsibilities",
      "Build practical proof-of-concept projects to test understanding rather than just reading documentation",
      "Join communities and find mentors with extensive experience in the target technology",
      "Document learning progress in team wikis to reinforce knowledge and help future team members"
    ];
  }

  if (questionText.includes('database design') && questionText.includes('optimization')) {
    return [
      "Use EXPLAIN ANALYZE and database profiling tools to identify performance bottlenecks systematically",
      "Implement proper normalization with composite and covering indexes for frequently queried columns",
      "Design partitioning strategies for large tables and implement materialized views for complex aggregations",
      "Add comprehensive constraints and audit logging while maintaining backward compatibility through views"
    ];
  }

  // Executive/Final Round Success Factors
  if (questionText.includes('crisis management') || (questionText.includes('crisis') && questionText.includes('unexpected challenges'))) {
    return [
      "Demonstrate immediate response protocols with cross-functional team assembly and clear command structure",
      "Show systematic approach to risk mitigation, stakeholder communication, and long-term recovery planning",
      "Provide specific examples of transparent communication and crisis-to-opportunity transformation",
      "Connect crisis management experience to industry-specific challenges and regulatory requirements"
    ];
  }

  if (questionText.includes('strategic vision') || (questionText.includes('long-term') && questionText.includes('vision'))) {
    return [
      "Present comprehensive strategic analysis including market research, competitive intelligence, and capability assessment",
      "Demonstrate stakeholder alignment through individual meetings, feedback incorporation, and compelling narrative creation",
      "Show execution excellence through dedicated transformation offices, milestone reviews, and change management programs",
      "Provide measurable outcomes including revenue growth, market expansion, and cultural transformation metrics"
    ];
  }

  // Phone/Initial Screening Success Factors
  if (questionText.includes('why interested') || (questionText.includes('why') && questionText.includes('company'))) {
    return [
      "Research company extensively including recent developments, strategic initiatives, and market position",
      "Connect specific company attributes to your background, skills, and career aspirations",
      "Demonstrate genuine enthusiasm for the mission, values, and growth opportunities",
      "Show understanding of industry context and how the role fits your long-term career goals"
    ];
  }

  if (questionText.includes('salary') && questionText.includes('expectations')) {
    return [
      "Research market rates thoroughly for the specific role, location, and industry segment",
      "Present compensation ranges based on experience level and industry benchmarks",
      "Express flexibility and interest in discussing complete compensation packages beyond base salary",
      "Emphasize mutual fit and value creation while remaining open to negotiation"
    ];
  }

  // Functional/Team Interview Success Factors
  if (questionText.includes('work style') || (questionText.includes('describe') && questionText.includes('working style'))) {
    return [
      "Describe collaborative approach with specific examples of cross-functional teamwork and communication",
      "Highlight both independent work capabilities and team contribution strengths",
      "Mention preferred methodologies and frameworks relevant to the role and industry",
      "Connect work style to team success and sustainable performance rather than individual achievement"
    ];
  }

  if (questionText.includes('team conflict') || (questionText.includes('conflict') && questionText.includes('colleague'))) {
    return [
      "Show proactive conflict resolution through individual stakeholder conversations and root cause analysis",
      "Demonstrate ability to identify underlying concerns and misaligned expectations behind surface conflicts",
      "Create structured forums for perspective sharing and collaborative solution development",
      "Establish systems to prevent future conflicts while strengthening long-term working relationships"
    ];
  }

  // Default success factors for any unmatched questions
  return [
    "Use specific examples with quantifiable outcomes and clear business impact",
    "Show systematic approach connecting situation, action, and measurable results",
    "Demonstrate stakeholder management and transparent communication throughout the process",
    "Connect experience directly to the company's specific challenges and strategic objectives"
  ];
}