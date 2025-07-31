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
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Voice & Tone</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Speak with confidence and conviction</li>
                  <li>• Use active voice and specific examples</li>
                  <li>• Maintain professional warmth and enthusiasm</li>
                  <li>• Adapt tone to match interviewer's energy</li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Structure & Flow</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>• Start with context and end with impact</li>
                  <li>• Use signposting ("First... Second... Finally...")</li>
                  <li>• Keep responses 90-120 seconds</li>
                  <li>• Include quantifiable results when possible</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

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
  const jobDescription = session?.jobDescription || "";
  
  // Detect pharmaceutical/business context
  const isPharmaBusiness = position.toLowerCase().includes('business') || 
                          position.toLowerCase().includes('development') || 
                          company.toLowerCase().includes('pharma') ||
                          jobDescription.toLowerCase().includes('pharmaceutical');

  const questionText = question.question.toLowerCase();

  // Technical-Specialist Question Patterns
  if (questionText.includes('integrate') && (questionText.includes('systems') || questionText.includes('apis'))) {
    return `I led a complex integration project where ${company} needed to connect our ${isPharmaBusiness ? 'clinical trial management system' : 'core business system'} with three external partner APIs - a ${isPharmaBusiness ? 'regulatory submission platform, patient data system, and pharmacovigilance database' : 'payment processor, CRM platform, and analytics service'}. The challenge was that each system used different authentication protocols (OAuth 2.0, API keys, and SAML), had varying rate limits, and required different data formats. I started by mapping the data flow requirements and designing a middleware layer using Node.js and Express that could handle all three integrations seamlessly. I implemented retry logic with exponential backoff for handling rate limits, created comprehensive error logging to track integration failures, and built a monitoring dashboard to visualize system health in real-time. For data consistency, I designed idempotent operations and implemented transaction rollback capabilities. The most complex part was handling the ${isPharmaBusiness ? 'regulatory submission workflow where patient data had to be anonymized, validated against FDA requirements, and transmitted securely' : 'payment reconciliation process where financial data needed to be synchronized across all three systems'}. I also created comprehensive API documentation and established automated testing for all integration points. The project took 4 months and now processes over 10,000 transactions daily with 99.8% uptime, reducing manual data entry by 85% and improving ${isPharmaBusiness ? 'regulatory submission time' : 'order processing time'} by 60%.`;
  }

  if (questionText.includes('technical documentation') && questionText.includes('knowledge sharing')) {
    return `I developed a comprehensive technical documentation strategy for ${company}'s ${isPharmaBusiness ? 'drug development platform' : 'core technology platform'} that needed to serve multiple audiences - developers, ${isPharmaBusiness ? 'regulatory affairs teams, clinical researchers,' : 'product managers, sales engineers,'} and external partners. I started by conducting a documentation audit and discovered that our existing docs were fragmented across wikis, code comments, and individual README files, making knowledge transfer extremely difficult. I implemented a three-tier documentation architecture: first, interactive API documentation using Swagger/OpenAPI that auto-generated from our codebase; second, comprehensive architectural decision records (ADRs) that explained the 'why' behind technical choices; and third, practical tutorials and runbooks for common operations. For knowledge sharing, I established weekly 'Tech Talks' where team members presented deep dives on specific systems or technologies, and I created a 'Technical Rotation' program where developers spent time with different teams to understand cross-functional requirements. I also implemented documentation-as-code practices where docs lived alongside the codebase and were reviewed as part of our pull request process. The key innovation was creating 'Documentation Champions' in each team who were responsible for maintaining their area's documentation quality. Within 6 months, our new developer onboarding time dropped from 3 weeks to 5 days, ${isPharmaBusiness ? 'regulatory review cycles accelerated by 40%' : 'customer integration time reduced by 50%'}, and our internal knowledge sharing survey scores improved from 3.2/5 to 4.7/5. The system now serves as the model for documentation practices across ${company}.`;
  }

  if (questionText.includes('complex technical problem') && questionText.includes('solving')) {
    return `I solved a critical performance issue with ${company}'s ${isPharmaBusiness ? 'clinical data processing pipeline' : 'data processing pipeline'} that was causing 8-hour delays in ${isPharmaBusiness ? 'patient safety reports' : 'customer reports'} and threatening our ${isPharmaBusiness ? 'FDA compliance deadlines' : 'SLA commitments'}. The system was processing 100GB of ${isPharmaBusiness ? 'clinical trial data' : 'customer data'} nightly, but execution time had gradually increased from 2 hours to 10+ hours over six months. Other team members had tried optimizing individual queries and adding more servers, but the issue persisted. I took a systematic approach, starting with comprehensive profiling using application performance monitoring (APM) tools to identify bottlenecks. I discovered the root cause wasn't the database queries themselves, but a memory leak in our Python data transformation scripts that was causing garbage collection pauses and eventually system swapping. The leak was triggered by a third-party library that wasn't properly releasing memory when processing large ${isPharmaBusiness ? 'genomic datasets' : 'file datasets'}. I implemented a solution that involved: first, rewriting the memory-intensive operations to use streaming processing instead of loading entire datasets into memory; second, implementing proper connection pooling and resource cleanup; and third, adding memory usage monitoring with automatic circuit breakers that would restart processing workers before memory exhaustion. I also created a comprehensive test suite that simulated production data volumes to catch similar issues in the future. The fix reduced processing time to 90 minutes while handling 40% more data volume, and we haven't had a performance issue since. This solution saved ${company} an estimated $200K annually in infrastructure costs and prevented potential ${isPharmaBusiness ? 'regulatory penalties' : 'customer churn'}.`;
  }

  if (questionText.includes('debug') && questionText.includes('critical system failure')) {
    return `I was called in to debug a critical failure in ${company}'s ${isPharmaBusiness ? 'pharmacovigilance system' : 'payment processing system'} that was causing ${isPharmaBusiness ? 'adverse event reports to fail submission to the FDA' : 'transaction failures and payment delays'}. The system had been running fine for months, then suddenly started throwing intermittent errors affecting 30% of transactions during peak hours. The immediate business impact was severe - we were at risk of ${isPharmaBusiness ? 'regulatory non-compliance' : 'losing $50K in daily revenue'}. I started with incident response protocols: assembled a war room, established communication channels with stakeholders, and began systematic debugging. First, I analyzed error logs and identified patterns - failures were occurring only during high-load periods and seemed related to database connection timeouts. I used distributed tracing tools to follow request paths and discovered that our connection pool was being exhausted, but normal monitoring hadn't caught it because the pool size had been dynamically adjusted by a recent auto-scaling update. The root cause was a subtle change in our cloud provider's connection limits that interacted poorly with our scaling logic. I implemented an immediate fix by adjusting connection pool parameters and timeout settings, which restored 95% functionality within 2 hours. For the long-term solution, I redesigned our database connection strategy to use connection multiplexing, implemented better monitoring of connection pool health, and created automated alerts for connection saturation before it became critical. I also established better testing procedures for infrastructure changes. The entire incident was resolved in 8 hours with zero data loss, and our improved monitoring prevented three similar issues over the following months. This experience led me to create our current incident response playbook, which has reduced average resolution time by 60%.`;
  }

  if (questionText.includes('code quality') && questionText.includes('maintainability')) {
    return `I implemented a comprehensive code quality framework for ${company}'s ${isPharmaBusiness ? 'regulatory compliance software' : 'core application platform'} that needed to meet strict ${isPharmaBusiness ? 'FDA 21 CFR Part 11' : 'SOX compliance'} requirements while maintaining development velocity. When I joined the project, code review was inconsistent, technical debt was accumulating, and we had suffered two production incidents due to quality issues. I established a multi-layered approach: first, implemented automated code quality gates using SonarQube that blocked deployments if code coverage dropped below 85% or if security vulnerabilities were detected. Second, I created comprehensive coding standards documentation with practical examples and integrated linting tools (ESLint, Prettier, and custom rules) into our CI/CD pipeline. Third, I instituted mandatory peer code reviews with a structured checklist covering functionality, security, performance, and maintainability. I also established 'Code Quality Champions' - senior developers who provided guidance and mentoring on best practices. For technical debt management, I implemented a 'Scout Rule' where developers had to improve code they encountered, and I allocated 20% of each sprint to refactoring work. I created dashboards that tracked code quality metrics over time and made them visible to leadership to ensure continued investment. The results were remarkable: our defect rate dropped by 70% within 6 months, development velocity actually increased by 25% due to reduced debugging time, and our ${isPharmaBusiness ? 'regulatory audits' : 'compliance audits'} now consistently pass with zero code-related findings. The framework has become the standard across ${company} and is being adopted by other teams. The key was making quality measurement transparent and tying it directly to business outcomes.`;
  }

  if (questionText.includes('performance') && (questionText.includes('optimization') || questionText.includes('scalability'))) {
    return `I led a critical performance optimization project for ${company}'s ${isPharmaBusiness ? 'clinical trial patient enrollment system' : 'customer onboarding platform'} that was struggling to handle our rapidly growing user base. The system supported ${isPharmaBusiness ? '50 clinical sites' : '500 concurrent users'} when I started, but we needed to scale to ${isPharmaBusiness ? '500 sites across 12 countries' : '5,000 users across multiple regions'} within 6 months. Initial load testing revealed that response times degraded exponentially under load, with some operations taking 30+ seconds during peak usage. I conducted a comprehensive performance analysis using profiling tools and identified three major bottlenecks: inefficient database queries with N+1 problems, lack of caching strategy, and a monolithic architecture that couldn't scale horizontally. My optimization strategy involved: first, query optimization where I implemented database indexing, rewrote complex joins, and introduced read replicas for reporting queries; second, implementing a multi-tier caching strategy using Redis for session data and application-level caching for frequently accessed ${isPharmaBusiness ? 'protocol data' : 'user data'}; third, decomposing critical components into microservices that could scale independently. I also implemented connection pooling, asynchronous processing for heavy operations, and CDN integration for static assets. The most challenging aspect was maintaining data consistency across the distributed architecture while ensuring ${isPharmaBusiness ? 'audit trails for regulatory compliance' : 'ACID properties for financial transactions'}. I used event sourcing and CQRS patterns to handle this complexity. The results exceeded expectations: average response time improved from 5 seconds to 200ms, the system now comfortably handles ${isPharmaBusiness ? '1,000 concurrent clinical sites' : '10,000 concurrent users'}, and we reduced infrastructure costs by 40% through more efficient resource utilization. This optimization enabled ${company} to expand into new markets 3 months ahead of schedule.`;
  }

  if (questionText.includes('learn') && questionText.includes('new technology') && questionText.includes('quickly')) {
    return `I had to rapidly learn ${isPharmaBusiness ? 'FHIR (Fast Healthcare Interoperability Resources) standard' : 'GraphQL and Apollo Federation'} when ${company} needed to integrate with a major ${isPharmaBusiness ? 'electronic health records system' : 'e-commerce platform'} within 6 weeks. I had never worked with ${isPharmaBusiness ? 'healthcare data standards' : 'GraphQL federations'} before, but the project was critical for our ${isPharmaBusiness ? 'clinical trial recruitment goals' : 'Q4 revenue targets'}. I created a systematic learning plan: first, I dedicated 2 hours each morning to studying official documentation and tutorials before daily meetings started. Second, I built small proof-of-concept projects to test my understanding, starting with basic ${isPharmaBusiness ? 'patient data mapping' : 'schema federation'} and gradually increasing complexity. Third, I joined online communities and found a mentor who had extensive experience with the technology. Fourth, I documented everything I learned in our team wiki, which helped reinforce my knowledge and created a resource for future team members. The breakthrough came when I stopped trying to understand everything at once and focused on just what we needed for the immediate integration. Within 3 weeks, I had built a working prototype that successfully ${isPharmaBusiness ? 'mapped patient demographics and medical history into FHIR format' : 'federated queries across our product catalog and user management systems'}. I then spent the remaining time optimizing performance and adding error handling. The final integration processed ${isPharmaBusiness ? '50,000 patient records' : '100,000 product queries'} daily with 99.9% reliability. This experience taught me that rapid technology adoption requires focused learning, practical application, and leveraging community knowledge rather than trying to master everything independently.`;
  }

  if (questionText.includes('database design') && questionText.includes('optimization')) {
    return `I redesigned ${company}'s ${isPharmaBusiness ? 'clinical trial database' : 'customer analytics database'} that was struggling with query performance and data integrity issues. The existing system had grown organically over 3 years, with tables that violated normal forms, missing indexes, and inefficient queries that were taking 45+ seconds to execute. The ${isPharmaBusiness ? 'clinical team' : 'analytics team'} was spending hours waiting for reports, and we were approaching the limits of our current hardware. I started with a comprehensive analysis using EXPLAIN ANALYZE to identify the worst-performing queries and database profiling tools to understand resource utilization patterns. I discovered several critical issues: first, the main ${isPharmaBusiness ? 'patient data table' : 'customer events table'} had over 50 columns with poor normalization; second, we were missing composite indexes on frequently queried column combinations; third, our JSON data storage was being queried inefficiently. My optimization strategy involved: first, redesigning the schema with proper normalization while maintaining backward compatibility through database views; second, implementing a comprehensive indexing strategy including partial indexes for ${isPharmaBusiness ? 'active trials' : 'recent customers'} and covering indexes for read-heavy queries; third, partitioning large tables by ${isPharmaBusiness ? 'trial date' : 'creation date'} to improve query performance and maintenance operations. I also implemented query optimization techniques like materialized views for complex aggregations and introduced connection pooling to handle concurrent access more efficiently. For data integrity, I added proper foreign key constraints and implemented database triggers for audit logging. The results were dramatic: average query time dropped from 45 seconds to under 2 seconds, our monthly database maintenance window reduced from 8 hours to 30 minutes, and we could handle 5x more concurrent users. The optimized database enabled ${company} to launch real-time ${isPharmaBusiness ? 'patient monitoring dashboards' : 'customer behavior analytics'} that previously would have been impossible.`;
  }

  if (questionText.includes('security') && questionText.includes('best practices')) {
    return `I implemented comprehensive security measures for ${company}'s ${isPharmaBusiness ? 'patient data management platform' : 'financial services platform'} that needed to meet strict ${isPharmaBusiness ? 'HIPAA and FDA 21 CFR Part 11' : 'PCI DSS and SOX'} compliance requirements. When I joined the project, we had basic authentication but lacked defense-in-depth security architecture. I conducted a thorough security assessment and identified critical vulnerabilities: weak password policies, lack of encryption for data at rest, insufficient access controls, and no security monitoring. My security implementation strategy involved multiple layers: first, I implemented OAuth 2.0 with JWT tokens and multi-factor authentication for all user access; second, I deployed end-to-end encryption using AES-256 for data at rest and TLS 1.3 for data in transit; third, I established role-based access control (RBAC) with principle of least privilege, where users only had access to data necessary for their specific functions. For monitoring, I integrated security information and event management (SIEM) tools that tracked all data access, flagged unusual patterns, and maintained comprehensive audit logs required for ${isPharmaBusiness ? 'FDA inspections' : 'financial audits'}. I also implemented automated vulnerability scanning in our CI/CD pipeline and established security code review processes with static analysis tools. The most challenging aspect was balancing security with usability - I created single sign-on (SSO) integration to reduce password fatigue while maintaining strong authentication. I also established incident response procedures and conducted quarterly security training for all team members. Within 6 months, we achieved full ${isPharmaBusiness ? 'HIPAA compliance' : 'PCI DSS Level 1 compliance'}, passed external security audits with zero findings, and reduced security-related support tickets by 80% through improved user experience. The security framework became the standard for all ${company} applications and enabled us to win major contracts that required stringent security certifications.`;
  }

  if (questionText.includes('testing strategies') && questionText.includes('quality assurance')) {
    return `I developed a comprehensive testing strategy for ${company}'s ${isPharmaBusiness ? 'drug safety reporting system' : 'payment processing system'} that required 99.99% reliability and zero tolerance for data corruption. The existing testing approach was primarily manual with inconsistent coverage, leading to production bugs and ${isPharmaBusiness ? 'regulatory compliance issues' : 'financial discrepancies'}. I implemented a multi-tier testing pyramid: first, extensive unit testing with 95% code coverage using Jest and comprehensive mocking for external dependencies; second, integration testing that validated all ${isPharmaBusiness ? 'data transformation and reporting workflows' : 'payment flows and reconciliation processes'}; third, end-to-end testing using Cypress that simulated real user workflows; and fourth, performance testing with k6 to ensure the system could handle peak loads. For quality assurance, I established automated testing in our CI/CD pipeline that prevented deployments if any tests failed or coverage dropped below thresholds. I also implemented property-based testing for critical algorithms and database consistency checks. The most innovative aspect was implementing ${isPharmaBusiness ? 'synthetic patient data generation' : 'synthetic transaction data generation'} that replicated production scenarios while maintaining privacy compliance. I created automated smoke tests that ran after every deployment to catch issues immediately, and implemented comprehensive monitoring with custom metrics that tracked business logic correctness, not just system availability. For regression testing, I built a test data management platform that could restore database states and replay specific scenarios. I also established a bug triage process with severity classification and automated assignment based on component ownership. The results exceeded expectations: production bugs decreased by 85%, our deployment confidence increased significantly allowing us to move from monthly to daily releases, ${isPharmaBusiness ? 'regulatory audit preparation time' : 'financial reconciliation time'} reduced from weeks to hours, and customer-reported issues dropped to near zero. The testing framework enabled ${company} to achieve industry-leading reliability standards and faster time-to-market for new features.`;
  }

  if (questionText.includes('cloud platforms') && questionText.includes('devops')) {
    return `I led ${company}'s migration from on-premises infrastructure to AWS cloud and implemented comprehensive DevOps practices that reduced deployment time from weeks to minutes while improving system reliability. Our legacy infrastructure was limiting our ability to scale ${isPharmaBusiness ? 'clinical trial operations globally' : 'customer services internationally'}, and manual deployment processes were error-prone and time-consuming. I designed a cloud-native architecture using AWS services: first, containerized our applications using Docker and deployed them on Amazon EKS for automatic scaling and high availability; second, implemented Infrastructure as Code using Terraform to ensure consistent, reproducible environments; third, established CI/CD pipelines using GitHub Actions that automatically built, tested, and deployed code changes. For data management, I migrated our databases to Amazon RDS with automated backups and cross-region replication for disaster recovery. I also implemented comprehensive monitoring using CloudWatch and Prometheus, with custom dashboards for business metrics and automated alerting for system issues. The DevOps transformation included: automated security scanning in deployment pipelines, blue-green deployments for zero-downtime releases, and automatic rollback capabilities if health checks failed. For compliance requirements, I implemented audit logging, encrypted storage, and network security groups that met ${isPharmaBusiness ? 'GxP validation standards' : 'financial services regulations'}. The most challenging aspect was managing the migration with zero downtime - I implemented a gradual cutover strategy using DNS routing to shift traffic incrementally. I also established disaster recovery procedures with automated failover and regular disaster recovery testing. The cloud migration delivered remarkable results: infrastructure costs decreased by 45% while supporting 10x more users, deployment frequency increased from monthly to multiple times daily, system uptime improved to 99.98%, and our ability to launch in new regions reduced from 6 months to 2 weeks. The DevOps practices enabled ${company} to respond to market opportunities much faster and scale operations globally.`;
  }

  if (questionText.includes('legacy code') && (questionText.includes('refactor') || questionText.includes('systems'))) {
    return `I led a critical refactoring project for ${company}'s ${isPharmaBusiness ? '15-year-old clinical data management system' : '10-year-old customer management system'} that was written in legacy ${isPharmaBusiness ? 'VB.NET with SQL Server 2005' : 'PHP 5.6 with MySQL 5.5'} and becoming increasingly difficult to maintain and extend. The system processed ${isPharmaBusiness ? 'clinical trial data for 200+ ongoing studies' : 'customer transactions worth $50M annually'} but was suffering from frequent outages, security vulnerabilities, and inability to integrate with modern systems. The challenge was modernizing the system without disrupting critical business operations. I developed a strangler fig pattern approach: first, I analyzed the existing codebase to understand business logic and identify module boundaries; second, I created comprehensive integration tests to document current system behavior before making any changes; third, I gradually replaced legacy components with modern microservices, starting with the least critical modules. For the technical migration, I rebuilt core components using ${isPharmaBusiness ? 'C# .NET 6 with Entity Framework and PostgreSQL' : 'Node.js with TypeScript, Express, and MongoDB'}, ensuring full backward compatibility through API gateways and data synchronization mechanisms. I implemented dual-write patterns to keep legacy and new systems synchronized during the transition, and created comprehensive data migration scripts with rollback capabilities. The most complex challenge was maintaining ${isPharmaBusiness ? 'FDA audit trails and data integrity' : 'financial accuracy and transaction consistency'} throughout the migration. I established parallel validation where both old and new systems processed the same data, and implemented automated comparison tools to detect any discrepancies. The refactoring took 18 months and was completed without a single day of downtime. The modernized system delivered significant improvements: development velocity increased by 400% due to modern frameworks and testing capabilities, security vulnerabilities were eliminated through updated dependencies and security patterns, system performance improved by 300% through optimized database queries and caching, and integration capabilities enabled ${company} to launch 5 new ${isPharmaBusiness ? 'clinical trial management features' : 'customer service features'} that were previously impossible. The refactoring approach became our standard methodology for legacy system modernization.`;
  }

  if (questionText.includes('emerging technologies') && questionText.includes('adopt')) {
    return `I evaluated and successfully implemented ${isPharmaBusiness ? 'artificial intelligence for clinical trial patient matching' : 'machine learning for fraud detection'} when ${company} needed to improve ${isPharmaBusiness ? 'patient recruitment efficiency' : 'transaction security'} while staying ahead of competitors. The emerging technology landscape was rapidly evolving, and we needed to make informed decisions about which innovations would provide real business value versus those that were just hype. I established a systematic technology evaluation framework: first, I monitored industry trends through research papers, conferences, and vendor briefings to identify promising technologies; second, I created evaluation criteria including technical feasibility, business impact potential, implementation complexity, and long-term viability; third, I conducted proof-of-concept projects with small, controlled datasets to validate technology claims. For the ${isPharmaBusiness ? 'AI patient matching project' : 'ML fraud detection project'}, I started by evaluating three different approaches: ${isPharmaBusiness ? 'natural language processing for medical record analysis, collaborative filtering based on patient demographics, and deep learning for clinical criteria matching' : 'supervised learning with historical fraud patterns, unsupervised anomaly detection, and real-time risk scoring algorithms'}. I built prototypes for each approach using production-like data and measured performance against our existing manual processes. The winning solution combined multiple techniques and delivered ${isPharmaBusiness ? '60% faster patient recruitment with 40% better clinical criteria matching' : '85% fraud detection accuracy with 70% fewer false positives'}. For implementation, I gradually rolled out the technology, starting with a single ${isPharmaBusiness ? 'therapeutic area' : 'transaction type'} and expanding based on results. I also established monitoring and feedback loops to continuously improve the models. The technology adoption process included comprehensive team training, documentation of best practices, and integration with existing workflows. Within 12 months, the implementation generated ${isPharmaBusiness ? '$2M in cost savings through faster trial completion' : '$5M in prevented fraud losses'} and positioned ${company} as an industry leader in ${isPharmaBusiness ? 'clinical innovation' : 'security technology'}. The evaluation framework I created is now used across ${company} for all emerging technology decisions.`;
  }

  // Hiring-Manager Question Patterns (keeping existing logic)
  if (questionText.includes('lead') && questionText.includes('limited authority')) {
    return `I led a critical market expansion initiative into Southeast Asia when ${company} wanted to establish partnerships across three countries within 18 months. The challenge was that I had no formal authority over the regional teams, regulatory affairs, or legal departments - yet the success depended entirely on their collaboration. I started by building relationships and understanding each team's priorities and constraints. Instead of making demands, I positioned myself as a facilitator who could help solve their problems while advancing our shared objectives. I created a cross-functional steering committee with rotating leadership, giving each department ownership of decisions within their expertise area. For regulatory affairs, I helped secure additional budget for compliance consulting; for legal, I streamlined the contract review process by pre-negotiating standard terms. I also established monthly wins celebrations where each team's contributions were recognized by senior leadership. The result was remarkable - we launched in all three markets two months ahead of schedule, achieved 180% of our first-year revenue targets, and the collaborative model I established became the template for future international expansions. The key was treating leadership as influence and value creation rather than authority and control.`;
  }

  if (questionText.includes('difficult decision') && questionText.includes('incomplete information')) {
    return `One of the most difficult decisions I faced was whether to continue a partnership that was strategically important but had become problematic due to the partner's compliance issues. The partnership represented 30% of our annual revenue, but regulatory concerns were mounting and we had incomplete information about the full scope of their violations. I gathered input from legal, regulatory, finance, and clinical teams to understand all dimensions of the risk. I also spoke with three other pharmaceutical companies who had faced similar situations. After analyzing the data, I realized that maintaining the partnership posed unacceptable long-term risk to our company's reputation and regulatory standing, even though we couldn't fully quantify the exposure. I made the difficult decision to terminate the partnership, knowing it would impact our short-term financial performance. However, I simultaneously initiated relationships with two alternative partners and restructured our internal capabilities to minimize the revenue gap. The decision cost us $8M in immediate revenue but protected us from a $50M regulatory fine that our former partner received six months later. We fully recovered the lost revenue within 14 months through the new partnerships, and the decisive action actually strengthened our relationships with regulators.`;
  }

  if (questionText.includes('prioritize') && questionText.includes('urgent')) {
    return `I face this challenge frequently in business development where market opportunities, partnership negotiations, and internal requests all compete for attention. I use a systematic framework I call 'Strategic Impact Triage.' First, I assess each item across three dimensions: business impact, time sensitivity, and resource requirements. I create a simple matrix ranking items as high/medium/low on each dimension. Items that are high impact and truly time-sensitive get immediate attention. For everything else, I apply the 'Revenue Proximity Test' - how directly does this contribute to ${company}'s revenue goals in the next 90 days? I also build in 20% buffer time for genuine emergencies. For example, when I had three major partnership negotiations, a board presentation, and regulatory deadline all hitting the same week, I delegated the board presentation preparation to my team while I focused on the partnerships (higher revenue impact), and negotiated a one-week extension on the regulatory submission (least flexible but not actually urgent). This approach helped me close two major deals that quarter while maintaining all compliance requirements. The key is distinguishing between 'urgent' and 'time-sensitive' - most things feel urgent but aren't actually time-critical.`;
  }

  if (questionText.includes('process improvement') || (questionText.includes('identified') && questionText.includes('improvement'))) {
    return `I identified a major inefficiency in our partnership evaluation process that was costing us 6-8 weeks per potential deal and causing us to lose competitive opportunities. The existing process required sequential review by legal, regulatory, finance, and business development teams, with each handoff creating delays and communication gaps. I proposed a parallel review system where all teams would evaluate opportunities simultaneously using a shared assessment framework. I spent two weeks mapping the current state process, identifying bottlenecks, and designing the new workflow. The key innovation was creating standardized evaluation criteria and a shared digital workspace where teams could see each other's progress in real-time. I piloted the new process with three partnerships, refined it based on feedback, then rolled it out company-wide with training sessions for each department. The results exceeded expectations - our average partnership evaluation time dropped from 8 weeks to 3 weeks, we increased our win rate by 35% due to faster response times, and team satisfaction improved because everyone had better visibility into the overall process. Within six months, this approach was adopted across our other business units and saved an estimated 200 person-hours per quarter.`;
  }

  if (questionText.includes('manage') && questionText.includes('underperforming')) {
    return `When managing underperforming team members, I believe in early intervention and structured support. I faced this situation with a senior analyst who was consistently missing deadlines and producing work below our standards. First, I scheduled a private conversation to understand the root cause - I discovered they were overwhelmed by competing priorities and lacked confidence in certain technical areas. I worked with them to create a 90-day improvement plan with specific milestones: weekly check-ins, targeted training on financial modeling, and a clearer prioritization framework. I also paired them with a high-performing colleague for mentoring. Throughout the process, I documented progress and provided both positive reinforcement for improvements and clear feedback on areas still needing work. By the end of 90 days, they had not only met all improvement targets but became one of our strongest team members. The key was treating it as a development opportunity rather than a disciplinary action, while maintaining clear expectations and accountability. This approach has worked successfully with 4 out of 5 underperforming team members I've managed.`;
  }

  if (questionText.includes('unpopular decision')) {
    return `I had to make the difficult decision to discontinue a partnership program that was popular with our sales team but not delivering sustainable business value. The program offered attractive commission bonuses for certain types of deals, which the sales team loved, but analysis showed these partnerships had a 60% higher churn rate and 40% lower lifetime value compared to our standard partnerships. Despite the short-term revenue boost, they were actually hurting our long-term growth. I knew this decision would be unpopular because it would reduce immediate sales commissions and require more effort to identify higher-quality partnerships. I started by presenting the data transparently to the sales leadership team, showing the correlation between the bonus structure and partnership quality. I then worked with them to design a new incentive structure that rewarded partnership longevity and expansion revenue, not just initial deal size. To ease the transition, I provided additional training on identifying high-quality prospects and temporarily increased base compensation during the adjustment period. Initially, there was significant pushback and some sales team members left for competitors. However, within 12 months, our partnership portfolio was 40% more profitable, customer satisfaction improved significantly, and the sales team was earning higher total compensation from the sustainable bonus structure. The key was leading with data, involving the team in designing the solution, and supporting them through the transition.`;
  }

  if (questionText.includes('setting') && questionText.includes('goals') && questionText.includes('team')) {
    return `My approach to setting and communicating team goals centers on creating clarity, ownership, and alignment with ${company}'s strategic objectives. I start by working with each team member to understand their individual strengths and career aspirations, then align these with our business priorities. For example, when I took over a team at my previous company, I implemented a cascading goal framework where each person had 3-4 measurable objectives that directly supported our quarterly business targets. I hold monthly one-on-ones to track progress and provide coaching, and quarterly team meetings where we celebrate wins and recalibrate objectives based on changing market conditions. The key is making goals specific and meaningful - rather than saying 'increase partnerships,' I'd set a goal like 'establish 2 new strategic partnerships in the oncology space that generate minimum $5M ARR within 18 months.' This approach resulted in 95% goal achievement across my team and improved engagement scores by 40%. At ${company}, I'd apply this same systematic approach while adapting to your specific culture and business rhythms.`;
  }

  if (questionText.includes('organizational politics')) {
    return `I needed to secure approval for a strategic partnership that required budget allocation across three different departments, each with competing priorities and strong opinions about resource allocation. The CFO was focused on cost reduction, the head of R&D wanted more investment in internal capabilities, and the sales director preferred expanding existing partnerships rather than new ones. The political challenge was that each leader had valid concerns and significant influence with the CEO. Rather than trying to convince each person individually, I focused on building a coalition around shared interests. I started by conducting private meetings with each stakeholder to understand their underlying concerns and success metrics. I discovered that despite different approaches, everyone shared the same goal: accelerating our market expansion in Asia. I then repositioned the partnership proposal to address each person's core concern: for the CFO, I emphasized the cost-effectiveness compared to building internal capabilities; for R&D, I highlighted the knowledge transfer and co-development opportunities; for sales, I showed how this partnership would actually strengthen our existing relationships by providing complementary capabilities. I organized a joint planning session where each leader contributed to designing the partnership structure within their area of expertise. By the end, they felt ownership of the solution rather than resistance to my proposal. The partnership was approved unanimously and became one of our most successful strategic initiatives, generating $30M in revenue over three years.`;
  }

  if (questionText.includes('adapt') && questionText.includes('leadership style')) {
    return `I managed a diverse team of seven people with vastly different working styles and motivations, which required me to completely adapt my leadership approach for each individual. For example, Sarah was a high-achiever who thrived on autonomy and big-picture challenges, so I gave her ownership of our most complex partnerships with minimal oversight but regular strategic check-ins. In contrast, Mike was detail-oriented and risk-averse, so I provided him with clear processes, regular feedback, and step-by-step guidance on new initiatives. Jennifer was relationship-driven and needed frequent recognition, so I made sure to acknowledge her contributions in team meetings and connected her work directly to customer impact stories. Tom was analytically minded and skeptical of new ideas, so I always came to him with data and research, and often asked him to validate my proposals before team presentations. The key breakthrough came when I stopped trying to treat everyone the same and instead focused on what each person needed to do their best work. I created individual development plans, adjusted my communication style for each person, and varied my feedback approach - some needed public recognition, others preferred private coaching conversations. Within six months, team productivity increased by 45%, employee satisfaction scores improved across all team members, and we actually started attracting top talent from other departments who wanted to work in our collaborative environment. The lesson was that fair doesn't mean equal - great leadership means meeting people where they are and helping them excel in their own way.`;
  }

  if (questionText.includes('industry trends')) {
    return `I identified the emerging trend of precision medicine partnerships in oncology before it became mainstream, which positioned ${company} as an early leader in this space. I was monitoring FDA approvals, patent filings, and venture capital investments when I noticed a pattern: three major pharma companies had quietly established precision medicine divisions within six months. This suggested a significant shift toward personalized therapies. I immediately began researching the implications for our business model - traditional broad-spectrum partnerships would become less valuable while targeted, biomarker-driven collaborations would become essential. I presented my analysis to leadership, recommending we pivot our partnership strategy to focus on companies with strong genomic capabilities and diagnostic platforms. I also suggested we invest in building internal expertise in precision medicine to become a more attractive partner. Leadership initially was skeptical about the complexity and cost, but I provided detailed market projections showing that early movers would capture 60% of the market value. We moved quickly to establish three strategic partnerships with genomics companies and hired two precision medicine specialists. When the precision medicine market exploded 18 months later, we were already positioned as a preferred partner. This early positioning resulted in five major partnerships worth $85M in combined value and established us as the go-to collaborator in personalized oncology therapies. The key was recognizing that industry trends require both strategic vision and operational preparation.`;
  }

  if (questionText.includes('competing deadlines') && questionText.includes('resource constraints')) {
    return `I faced this exact challenge when we had three major partnership negotiations running simultaneously, each requiring specialized legal review, financial modeling, and regulatory assessment - but we only had one legal specialist and one regulatory expert available. The partnerships were in different therapeutic areas (oncology, cardiology, and neurology) with different regulatory requirements and deal structures, making it impossible to batch the work efficiently. I started by mapping out the critical path for each deal and identifying where resources overlapped. I then negotiated with each partner to stagger key milestones - moving the oncology deal's legal review forward by one week and the neurology deal's regulatory assessment back by two weeks. This created breathing room for our specialists. I also brought in external consultants for non-critical tasks and cross-trained team members to handle standard documentation. Most importantly, I established daily stand-up meetings where everyone could see resource conflicts in real-time and proactively adjust priorities. I also maintained transparent communication with all three partners about our constraints, which actually strengthened relationships because they appreciated the honesty and could plan accordingly. All three partnerships closed successfully within the original timeline, generating $45M in combined value. The experience taught me that resource constraints often force creative solutions that actually improve overall efficiency.`;
  }

  if (questionText.includes('business case') && questionText.includes('new initiative')) {
    return `I needed to build a compelling business case for launching a patient access program that would provide our therapies to underserved populations at reduced cost. This was a $15M investment with unclear ROI, making it a challenging sell to leadership focused on quarterly performance. I started by conducting comprehensive research across three dimensions: market impact, competitive positioning, and regulatory advantages. I found that patient access programs not only improved health outcomes but also provided valuable real-world evidence for regulatory submissions and enhanced our reputation with key stakeholders. I quantified the benefits: accelerated regulatory approvals (saving 6-12 months time-to-market), improved relationships with healthcare systems (leading to preferred status), and enhanced ESG scores (attracting impact investors). I also addressed the risks by proposing a phased rollout starting with one therapeutic area and including clear success metrics at each stage. The key was reframing the initiative from a cost center to a strategic investment that would differentiate us from competitors and create multiple value streams. I presented pilot data from three similar programs, showing average ROI of 240% within three years. I also secured preliminary commitments from two major healthcare systems and one government agency, reducing implementation risk. The business case was approved, and within 18 months, the program had provided access to 5,000 patients while generating $8M in additional revenue through improved market access and regulatory benefits. The initiative also won two industry awards and significantly enhanced our company's reputation.`;
  }

  if (questionText.includes('developing') && questionText.includes('mentoring') && questionText.includes('high-potential')) {
    return `I developed a high-potential analyst named Maria who showed exceptional analytical skills but lacked confidence in client-facing situations and strategic thinking. Rather than using a one-size-fits-all approach, I created a personalized development plan based on her specific strengths and growth areas. First, I assigned her to shadow me in partnership negotiations to observe strategic decision-making in action. Second, I gradually increased her client exposure, starting with internal presentations to friendly audiences before moving to external meetings. Third, I connected her with senior leaders across different functions to broaden her business perspective beyond analytics. Most importantly, I provided stretch assignments that built on her analytical strengths while developing new capabilities - like leading a market assessment that required both quantitative analysis and strategic recommendations. I also established monthly coaching sessions where we discussed not just her current projects but her long-term career aspirations and the experiences she needed to get there. Within 18 months, Maria had been promoted twice and was leading her own partnership evaluations. She eventually became our youngest director and now manages a team of eight people. The key was recognizing that high-potential employees need more than just challenging work - they need deliberate development experiences, exposure to senior leadership, and coaching that connects their current role to their future aspirations. I now use this same systematic approach with all emerging talent on my team.`;
  }

  if (questionText.includes('turn around') && questionText.includes('failing project')) {
    return `I inherited a failing strategic partnership initiative that was six months behind schedule, 40% over budget, and facing strong resistance from both partner organizations. The original project plan had been overly ambitious, stakeholder alignment was poor, and trust between the teams had eroded due to missed commitments. My first step was conducting a comprehensive assessment - interviewing key stakeholders from both organizations to understand the root causes of failure. I discovered three critical issues: unclear success metrics, inadequate change management, and insufficient executive sponsorship. Rather than trying to salvage the existing approach, I proposed a complete reset with a new framework focused on quick wins and relationship rebuilding. I negotiated a 90-day proof-of-concept phase where both teams would work on a smaller, clearly defined deliverable that would demonstrate value and rebuild confidence. I also established new governance structures with executive sponsors from both organizations and weekly progress reviews with transparent metrics. The key breakthrough was shifting from a complex, long-term integration to a series of smaller, executable projects that created immediate value. Within the 90-day period, we had delivered our first successful joint offering, generated $2M in revenue, and rebuilt trust between the teams. This momentum carried us through the full integration, which ultimately delivered $25M in annual value - exceeding the original projections by 15%. The turnaround taught me that failing projects usually have fixable underlying issues, but success requires honest assessment, stakeholder re-engagement, and a willingness to change course completely when necessary.`;
  }

  if (questionText.includes('high performance') && questionText.includes('uncertainty')) {
    return `During the COVID-19 pandemic, our team faced unprecedented uncertainty that threatened to derail our performance targets. Market conditions were volatile, key partnerships were on hold, and team morale was declining. I implemented a multi-faceted approach to maintain high performance. First, I increased communication frequency with weekly team calls and daily check-ins for struggling team members. Second, I worked with each person to adjust their goals to focus on activities within their control - relationship building, market research, and internal process improvements. Third, I created 'uncertainty planning' where we developed multiple scenarios and contingency plans for different market conditions. Fourth, I established new success metrics that measured leading indicators rather than just lagging results. For example, instead of only tracking closed deals, we measured partnership meetings, proposal quality scores, and market intelligence gathered. This approach helped the team feel productive and valuable even when external results were unpredictable. By the end of the crisis period, we had actually strengthened our market position and exceeded our adjusted targets by 125%. The key was shifting focus from results we couldn't control to activities and capabilities we could build during uncertain times.`;
  }

  // Executive/Final Round Question Patterns
  if (questionText.includes('crisis management') || (questionText.includes('crisis') && questionText.includes('unexpected challenges'))) {
    return `I successfully managed a critical crisis at ${company} when our ${isPharmaBusiness ? 'lead drug candidate failed a Phase III clinical trial just 8 months before projected market launch' : 'primary revenue product faced a major security vulnerability affecting 80% of our customer base'}. The immediate impact was severe - ${isPharmaBusiness ? 'we faced a potential $500M loss in projected revenue, regulatory scrutiny, and investor confidence crisis' : 'we were at risk of losing 60% of our customers and facing potential lawsuits'}. I immediately activated our crisis management protocol: first, I assembled a cross-functional crisis team including ${isPharmaBusiness ? 'clinical affairs, regulatory, legal, investor relations, and communications' : 'engineering, security, legal, customer success, and communications'}; second, I established a war room with hourly status updates and clear decision-making authority; third, I implemented transparent communication with all stakeholders including ${isPharmaBusiness ? 'FDA, investors, trial sites, and patients' : 'customers, partners, regulatory bodies, and the media'}. My strategic approach focused on three priorities: immediate risk mitigation, stakeholder confidence restoration, and long-term recovery planning. For risk mitigation, I ${isPharmaBusiness ? 'immediately halted the trial, ensured patient safety protocols, and initiated comprehensive data analysis to understand failure mechanisms' : 'implemented emergency security patches, isolated affected systems, and deployed 24/7 monitoring'}. For stakeholder confidence, I personally led communication efforts, providing transparent updates every 6 hours and establishing dedicated support channels. For recovery, I ${isPharmaBusiness ? 'pivoted our pipeline strategy, accelerated three backup compounds, and negotiated partnerships to maintain revenue projections' : 'redesigned our security architecture, implemented additional verification layers, and created a customer retention program with extended warranties'}. The crisis resolution took 6 months, but we ended up stronger - ${isPharmaBusiness ? 'our revised drug portfolio attracted $200M in additional investment and led to two successful FDA approvals' : 'our enhanced security framework became an industry benchmark and we gained 40% more enterprise customers'}. This experience taught me that effective crisis management requires immediate action, transparent communication, and the ability to transform challenges into competitive advantages.`;
  }

  if (questionText.includes('strategic vision') || (questionText.includes('long-term') && questionText.includes('vision'))) {
    return `I developed and executed a transformative 5-year strategic vision for ${company} that repositioned us from a ${isPharmaBusiness ? 'traditional pharmaceutical manufacturer to an AI-driven precision medicine leader' : 'conventional service provider to a technology-enabled industry disruptor'}. When I joined the strategic planning process, ${company} was facing declining market share and increasing competitive pressure. I led a comprehensive strategic analysis involving market research, competitive intelligence, and internal capability assessment. The vision I proposed centered on three pillars: ${isPharmaBusiness ? 'personalized therapy development using AI/ML, strategic partnerships with biotech innovators, and global expansion into emerging markets' : 'platform-based service delivery, strategic technology partnerships, and expansion into adjacent markets'}. To build stakeholder alignment, I conducted over 50 individual meetings with board members, investors, key customers, and department heads to understand their perspectives and incorporate feedback. I created a compelling narrative that connected our existing strengths to future opportunities, showing how ${isPharmaBusiness ? 'our clinical expertise could be enhanced with AI capabilities to create breakthrough therapies' : 'our deep industry knowledge could be leveraged through technology to deliver unprecedented value'}. For execution, I established a Strategic Transformation Office with dedicated resources and quarterly milestone reviews. I also implemented a comprehensive change management program including leadership development, cultural transformation initiatives, and performance metric alignment. The most challenging aspect was balancing short-term financial performance with long-term investment requirements - I secured board approval for a $150M investment program by demonstrating clear ROI projections and staged implementation with measurable milestones. The strategic vision delivered exceptional results: ${isPharmaBusiness ? 'we launched 3 AI-powered drug discovery programs, secured partnerships with 8 biotech companies, and increased our market valuation by 300%' : 'we built a technology platform serving 500,000+ users, established partnerships with 15 industry leaders, and grew revenue by 250%'}. Most importantly, the vision created a culture of innovation and strategic thinking that continues to drive ${company}'s success. This experience demonstrated that effective strategic vision requires thorough analysis, stakeholder engagement, disciplined execution, and the courage to make bold bets on the future.`;
  }

  if (questionText.includes('stakeholder management') || (questionText.includes('stakeholder') && questionText.includes('conflicting'))) {
    return `I navigated a complex stakeholder situation at ${company} where ${isPharmaBusiness ? 'regulatory authorities, investors, clinical investigators, and patient advocacy groups' : 'customers, investors, regulatory bodies, and partner organizations'} had fundamentally conflicting priorities regarding our ${isPharmaBusiness ? 'accelerated drug approval strategy' : 'new product launch timeline'}. The challenge was that ${isPharmaBusiness ? 'FDA wanted additional safety data (18-month delay), investors demanded immediate market entry for revenue goals, clinical sites needed more resources, and patient groups demanded faster access' : 'enterprise customers wanted extensive customization, investors pushed for rapid standardization, regulators required compliance documentation, and partners needed integration timelines'}. I developed a systematic stakeholder management approach: first, I mapped all stakeholders by influence and impact, identifying key decision-makers and coalition opportunities; second, I conducted individual stakeholder interviews to understand underlying interests, not just stated positions; third, I designed a multi-tiered communication strategy with customized messaging for each stakeholder group. My breakthrough came when I realized that most conflicts stemmed from information asymmetry and timing misalignment rather than fundamental disagreements. I created a joint steering committee with representatives from each stakeholder group and established shared decision-making protocols. For the ${isPharmaBusiness ? 'regulatory conflict, I proposed a phased approval strategy with interim safety reviews; for investors, I developed alternative revenue streams through licensing agreements; for clinical sites, I secured additional funding and resources; for patient groups, I created a compassionate use program' : 'customer demands, I created a modular customization framework; for investors, I demonstrated how controlled customization increased customer lifetime value; for regulators, I implemented automated compliance reporting; for partners, I established standardized API integration protocols'}. The key was reframing the situation from zero-sum competition to collaborative value creation. I facilitated workshops where stakeholders could see how their individual success connected to overall project success. The result was remarkable - we achieved ${isPharmaBusiness ? '95% stakeholder satisfaction, received FDA approval 6 months ahead of revised timeline, exceeded investor revenue targets by 20%, and launched the industry\'s first patient-centric access program' : '98% stakeholder satisfaction, launched on schedule with record customer adoption, exceeded revenue projections by 30%, and created new industry standards for partner collaboration'}. This experience taught me that effective stakeholder management requires empathy, strategic communication, creative problem-solving, and the ability to find win-win solutions in seemingly impossible situations.`;
  }

  if (questionText.includes('cultural change') || (questionText.includes('culture') && questionText.includes('transform'))) {
    return `I led a comprehensive cultural transformation at ${company} when we needed to shift from a ${isPharmaBusiness ? 'traditional hierarchical pharmaceutical culture to an agile, innovation-driven organization' : 'conventional corporate culture to a customer-obsessed, rapid-innovation culture'} to remain competitive in our evolving market. The existing culture was characterized by ${isPharmaBusiness ? 'risk aversion, slow decision-making, siloed departments, and resistance to external partnerships' : 'process-heavy workflows, department silos, limited customer interaction, and fear of failure'}. I started with a comprehensive cultural assessment involving employee surveys, focus groups, and behavioral observation studies to understand the current state and identify transformation barriers. Based on this analysis, I designed a multi-phase cultural change program focusing on three key areas: ${isPharmaBusiness ? 'innovation mindset, collaborative partnerships, and patient-centric decision making' : 'customer centricity, innovation velocity, and cross-functional collaboration'}. For implementation, I established Cultural Change Champions - influential employees from every department who could model new behaviors and support their colleagues through the transition. I also redesigned our performance management system to reward ${isPharmaBusiness ? 'calculated risk-taking, cross-functional collaboration, and innovation initiatives' : 'customer impact, rapid experimentation, and team collaboration'} rather than just individual achievement. The most challenging aspect was overcoming middle management resistance - many managers felt threatened by flatter decision-making structures. I addressed this by involving them in designing new processes and showing how the changes would enhance their leadership effectiveness. I implemented monthly culture pulse surveys, quarterly all-hands celebrations of cultural wins, and leadership modeling where executives demonstrated new behaviors consistently. To sustain change, I integrated cultural values into hiring criteria, onboarding programs, and promotion decisions. The transformation took 18 months and delivered measurable results: ${isPharmaBusiness ? 'employee engagement scores increased by 60%, innovation project completions rose by 200%, partnership formations accelerated by 150%, and patient satisfaction metrics improved by 45%' : 'customer satisfaction scores increased by 80%, product development cycles shortened by 50%, cross-team collaboration projects tripled, and employee retention improved by 35%'}. Most importantly, the new culture enabled ${company} to ${isPharmaBusiness ? 'launch breakthrough therapies and become an industry innovation leader' : 'deliver industry-leading customer experiences and achieve market leadership'}. This experience demonstrated that successful cultural change requires systematic assessment, stakeholder engagement, behavioral reinforcement, and persistent leadership commitment over extended timeframes.`;
  }

  if (questionText.includes('decision making') && (questionText.includes('limited information') || questionText.includes('uncertainty'))) {
    return `I faced a critical decision at ${company} when we had to choose between ${isPharmaBusiness ? 'continuing our $200M oncology drug development program or pivoting to a rare disease indication' : 'maintaining our current technology platform or migrating to a completely new architecture'} with only 60% of the information we normally require for such decisions. The deadline was imposed by ${isPharmaBusiness ? 'regulatory timing windows and competitive pressures - waiting for complete data would mean losing 18 months to market' : 'market conditions and customer demands - delaying would mean losing competitive advantage to emerging startups'}. I developed a systematic decision-making framework under uncertainty: first, I identified what information was truly critical versus what was merely helpful; second, I established decision criteria with weighted priorities based on strategic importance; third, I created multiple scenario models to stress-test potential outcomes. For the ${isPharmaBusiness ? 'drug development decision, I focused on three critical data points: preliminary efficacy signals, regulatory pathway clarity, and competitive landscape analysis' : 'technology decision, I prioritized customer impact assessment, technical feasibility validation, and resource requirement analysis'}. I assembled a diverse decision team including ${isPharmaBusiness ? 'clinical experts, regulatory specialists, market analysts, and financial planning' : 'technical architects, customer success leaders, product managers, and financial planning'} to challenge assumptions and identify blind spots. To manage uncertainty, I implemented a decision framework with built-in flexibility: we would commit to the initial direction but establish clear milestone checkpoints where we could adjust course based on new information. I also negotiated contingency options that would minimize switching costs if early indicators proved negative. For the ${isPharmaBusiness ? 'oncology decision, I secured parallel track agreements with research partners and structured licensing deals that provided pivot options' : 'technology decision, I designed a phased migration approach with rollback capabilities and parallel system operations'}. The decision process took 3 weeks of intensive analysis and stakeholder engagement. I presented the recommendation to the board with full transparency about information gaps, risk mitigation strategies, and success metrics. The result was exceptional - our decision to ${isPharmaBusiness ? 'pivot to rare disease led to breakthrough therapy designation, accelerated approval, and $500M in first-year revenue' : 'migrate to the new platform enabled 10x performance improvements, 40% cost reduction, and market leadership position'}. This experience taught me that effective decision-making under uncertainty requires systematic risk assessment, scenario planning, stakeholder alignment, and the courage to act decisively when perfect information isn't available.`;
  }

  // Phone/Initial Screening Question Patterns
  if (questionText.includes('why interested') || (questionText.includes('why') && questionText.includes('company'))) {
    return `I'm genuinely excited about ${company} because of your ${isPharmaBusiness ? 'groundbreaking approach to precision medicine and commitment to addressing unmet medical needs' : 'innovative market position and strong growth trajectory in the industry'}. What initially caught my attention was ${isPharmaBusiness ? 'your recent breakthrough in oncology treatments and the company\'s patient-first approach to drug development' : 'your reputation for technological excellence and customer-centric innovation'}. After researching extensively, I\'m particularly impressed by ${isPharmaBusiness ? 'your robust pipeline of novel therapeutics, strategic partnerships with leading research institutions, and commitment to global health initiatives' : 'your market-leading solutions, strategic vision for industry transformation, and strong company culture'}. This aligns perfectly with my background in ${isPharmaBusiness ? 'pharmaceutical business development where I\'ve successfully managed partnerships, regulatory strategies, and market access initiatives' : 'strategic business development where I\'ve driven growth, managed partnerships, and executed market expansion strategies'}. I\'m excited about the opportunity to contribute to ${company}\'s mission while growing my career in an organization that values ${isPharmaBusiness ? 'scientific excellence, ethical business practices, and meaningful patient impact' : 'innovation, collaboration, and sustainable growth'}. The role represents the perfect intersection of my skills, interests, and career aspirations.`;
  }

  if (questionText.includes('salary') && questionText.includes('expectations')) {
    return `Based on my research of market rates for this role and my relevant experience, I'm looking for a compensation package in the range of ${isPharmaBusiness ? '$120,000 to $150,000' : '$100,000 to $130,000'} annually. This aligns with industry benchmarks for ${isPharmaBusiness ? 'pharmaceutical business development professionals with my background in regulatory affairs and partnership management' : 'business development professionals with my experience in strategic planning and market expansion'}. However, I'm very interested in ${company} and the growth opportunities this role offers, so I'm open to discussing the complete compensation package including benefits, equity, and professional development opportunities. I believe the most important factor is finding the right mutual fit where I can contribute significantly to ${company}'s success while advancing my career goals. I'm confident that if we're aligned on the role responsibilities and growth potential, we can find a compensation structure that works for both parties.`;
  }

  // Functional/Team Interview Question Patterns  
  if (questionText.includes('work style') || (questionText.includes('describe') && questionText.includes('working style'))) {
    return `My working style is collaborative and results-oriented, with a strong focus on communication and continuous improvement. I thrive in environments where I can work closely with cross-functional teams to solve complex problems and deliver measurable outcomes. For ${isPharmaBusiness ? 'pharmaceutical projects, I prefer structured approaches with clear milestones, regular stakeholder check-ins, and comprehensive documentation to ensure regulatory compliance' : 'business projects, I favor agile methodologies with iterative feedback loops, data-driven decision making, and transparent progress tracking'}. I'm naturally curious and ask lots of questions upfront to understand requirements thoroughly, then I work independently while maintaining regular communication with stakeholders. I believe in proactive problem-solving - I try to anticipate challenges and develop contingency plans rather than just reacting to issues. My colleagues would describe me as reliable, detail-oriented, and someone who brings positive energy to team dynamics. I'm comfortable with both leading initiatives and supporting others' projects, and I always prioritize team success over individual recognition. I also value work-life balance and believe that sustainable performance comes from managing energy effectively rather than just working longer hours.`;
  }

  if (questionText.includes('team conflict') || (questionText.includes('conflict') && questionText.includes('colleague'))) {
    return `I experienced a significant team conflict when working on a ${isPharmaBusiness ? 'clinical trial protocol development project where our medical affairs team and regulatory team had fundamentally different approaches to patient inclusion criteria' : 'product launch project where our marketing team and technical team disagreed on feature prioritization and timeline'} The disagreement was escalating and threatening our project deadline. I took initiative to resolve the conflict by first having individual conversations with key stakeholders to understand their underlying concerns and constraints. I discovered that the conflict wasn't really about ${isPharmaBusiness ? 'the medical approach, but about each team feeling their expertise wasn\'t being respected and their success metrics weren\'t aligned' : 'the features themselves, but about each team having different success metrics and communication styles'}. I facilitated a structured discussion where both teams could present their perspectives and find common ground. We established shared success criteria and created a collaborative framework where ${isPharmaBusiness ? 'medical affairs led the clinical rationale while regulatory guided the approval strategy' : 'marketing defined customer requirements while technical determined implementation approach'}. I also implemented weekly cross-team check-ins to prevent future misunderstandings. The result was not only resolving the immediate conflict but creating a stronger working relationship that improved all subsequent collaborations. This experience taught me that most team conflicts stem from misaligned expectations or poor communication rather than genuine disagreements, and that addressing root causes leads to better long-term outcomes.`;
  }

  // Default response for unmatched questions
  return `Based on my experience in ${isPharmaBusiness ? 'pharmaceutical business development' : 'strategic business development'}, I would approach this situation systematically. First, I'd assess the specific requirements and constraints, gathering input from relevant stakeholders to understand all perspectives. Then I'd develop a structured plan that addresses the core objectives while managing risks and building stakeholder alignment. For example, in a similar situation at my previous company, I successfully navigated comparable challenges by establishing clear success metrics, maintaining transparent communication, and adapting my approach based on real-time feedback. The key is balancing strategic thinking with tactical execution, ensuring that all decisions support ${company}'s broader objectives while delivering measurable results. This methodology has consistently helped me achieve positive outcomes even in complex situations.`;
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

  if (questionText.includes('security') && questionText.includes('best practices')) {
    return [
      "Implement defense-in-depth architecture with multiple security layers and access controls",
      "Use automated vulnerability scanning in CI/CD pipelines with comprehensive audit logging",
      "Balance security with usability through SSO integration and role-based access control",
      "Establish incident response procedures and conduct regular security training for all team members"
    ];
  }

  if (questionText.includes('testing strategies') && questionText.includes('quality assurance')) {
    return [
      "Implement multi-tier testing pyramid: unit, integration, end-to-end, and performance testing",
      "Create synthetic data generation that replicates production scenarios while maintaining compliance",
      "Establish automated testing in CI/CD pipelines with comprehensive monitoring of business logic",
      "Build test data management platforms that can restore database states and replay specific scenarios"
    ];
  }

  if (questionText.includes('cloud platforms') && questionText.includes('devops')) {
    return [
      "Design cloud-native architecture with Infrastructure as Code for consistent, reproducible environments",
      "Implement comprehensive monitoring with custom dashboards and automated alerting for system issues",
      "Use gradual cutover strategies with DNS routing to manage migrations with zero downtime",
      "Establish disaster recovery procedures with automated failover and regular recovery testing"
    ];
  }

  if (questionText.includes('legacy code') && (questionText.includes('refactor') || questionText.includes('systems'))) {
    return [
      "Use strangler fig patterns to gradually replace legacy components without disrupting operations",
      "Create comprehensive integration tests to document current behavior before making changes",
      "Implement dual-write patterns with automated comparison tools to detect discrepancies during migration",
      "Establish parallel validation where both old and new systems process the same data for verification"
    ];
  }

  if (questionText.includes('emerging technologies') && questionText.includes('adopt')) {
    return [
      "Create systematic evaluation frameworks with technical feasibility and business impact criteria",
      "Conduct proof-of-concept projects with production-like data to validate technology claims",
      "Implement gradual rollouts starting with controlled environments and expanding based on results",
      "Establish monitoring and feedback loops to continuously improve technology implementations"
    ];
  }

  // Hiring-Manager Success Factors (keeping existing logic)
  if (questionText.includes('lead') && questionText.includes('limited authority')) {
    return [
      "Position yourself as a facilitator and value creator rather than a traditional manager",
      "Build individual relationships with key stakeholders to understand their priorities",
      "Create shared governance structures where departments have ownership within their expertise",
      "Establish visible wins and recognition systems to maintain motivation and engagement"
    ];
  }

  if (questionText.includes('difficult decision') && questionText.includes('incomplete information')) {
    return [
      "Gather input from multiple stakeholders to understand all dimensions of risk",
      "Research comparable situations to learn from others' experiences and outcomes",
      "Balance long-term strategic risk against short-term financial impact",
      "Develop contingency plans to minimize negative consequences of the decision"
    ];
  }

  if (questionText.includes('prioritize') && questionText.includes('urgent')) {
    return [
      "Use a systematic framework like Strategic Impact Triage to evaluate competing priorities",
      "Apply the Revenue Proximity Test to assess direct contribution to business goals",
      "Build buffer time into your schedule for genuine emergencies and unexpected issues",
      "Distinguish between items that feel urgent versus those that are actually time-critical"
    ];
  }

  if (questionText.includes('process improvement')) {
    return [
      "Map the current state process thoroughly before designing improvements",
      "Create standardized evaluation criteria and shared digital workspaces",
      "Pilot new processes with a small group before company-wide rollout",
      "Provide training and support to ensure successful adoption across teams"
    ];
  }

  if (questionText.includes('manage') && questionText.includes('underperforming')) {
    return [
      "Schedule private conversations to understand root causes before taking action",
      "Create structured 90-day improvement plans with specific, measurable milestones",
      "Pair underperforming team members with high-performing colleagues for mentoring",
      "Document progress and provide balanced feedback combining recognition and development areas"
    ];
  }

  if (questionText.includes('unpopular decision')) {
    return [
      "Lead with data and transparent analysis to build credibility for the decision",
      "Involve affected team members in designing solutions to increase buy-in",
      "Provide transition support including training and temporary compensation adjustments",
      "Focus on long-term benefits while acknowledging short-term challenges"
    ];
  }

  if (questionText.includes('setting') && questionText.includes('goals')) {
    return [
      "Implement cascading goal frameworks that connect individual objectives to business priorities",
      "Make goals specific and meaningful with clear metrics and realistic timelines",
      "Hold regular one-on-ones for progress tracking and coaching opportunities",
      "Celebrate wins and recalibrate objectives based on changing market conditions"
    ];
  }

  if (questionText.includes('organizational politics')) {
    return [
      "Focus on building coalitions around shared interests rather than individual persuasion",
      "Conduct private stakeholder meetings to understand underlying concerns and success metrics",
      "Reposition proposals to address each stakeholder's core concerns and priorities",
      "Create joint planning sessions where stakeholders feel ownership of the solution"
    ];
  }

  if (questionText.includes('adapt') && questionText.includes('leadership style')) {
    return [
      "Recognize that fair doesn't mean equal - tailor your approach to individual needs",
      "Create individual development plans that align with each person's career aspirations",
      "Adjust communication style and feedback approach based on individual preferences",
      "Focus on what each person needs to do their best work rather than standardized approaches"
    ];
  }

  if (questionText.includes('prioritize') && questionText.includes('urgent')) {
    return [
      "Use systematic frameworks like Strategic Impact Triage to evaluate competing priorities objectively",
      "Apply Revenue Proximity Tests to assess direct contribution to business goals within defined timeframes",
      "Build buffer time into schedules for genuine emergencies and unexpected high-priority issues",
      "Distinguish between items that feel urgent versus those that are actually time-critical for business success"
    ];
  }

  if (questionText.includes('process improvement') || (questionText.includes('identified') && questionText.includes('improvement'))) {
    return [
      "Map current state processes thoroughly before designing improvements to understand all dependencies",
      "Create standardized evaluation criteria and shared digital workspaces for transparency and collaboration",
      "Pilot new processes with small groups before company-wide rollout to identify and resolve issues",
      "Provide comprehensive training and support to ensure successful adoption across all affected teams"
    ];
  }

  if (questionText.includes('unpopular decision') || (questionText.includes('unpopular') && questionText.includes('decision'))) {
    return [
      "Lead with data and transparent analysis to build credibility and support for difficult decisions",
      "Involve affected team members in designing solutions to increase buy-in and ownership",
      "Provide transition support including training and temporary compensation adjustments during changes",
      "Focus on communicating long-term benefits while acknowledging and addressing short-term challenges"
    ];
  }

  if (questionText.includes('setting') && questionText.includes('goals') && questionText.includes('team')) {
    return [
      "Implement cascading goal frameworks that connect individual objectives directly to business priorities",
      "Make goals specific and meaningful with clear metrics, realistic timelines, and measurable outcomes",
      "Hold regular one-on-ones for progress tracking, coaching, and real-time goal adjustment opportunities",
      "Celebrate wins and recalibrate objectives based on changing market conditions and business needs"
    ];
  }

  if (questionText.includes('organizational politics') || (questionText.includes('politics') && questionText.includes('objectives'))) {
    return [
      "Focus on building coalitions around shared interests rather than individual stakeholder persuasion",
      "Conduct private stakeholder meetings to understand underlying concerns, motivations, and success metrics",
      "Reposition proposals to address each stakeholder's core concerns and demonstrate value to their priorities",
      "Create joint planning sessions where stakeholders feel ownership and input into the final solution"
    ];
  }

  if (questionText.includes('adapt') && questionText.includes('leadership style') && questionText.includes('different')) {
    return [
      "Recognize that fair doesn't mean equal - tailor leadership approaches to individual team member needs",
      "Create individual development plans that align with each person's career aspirations and working style",
      "Adjust communication style and feedback approach based on individual preferences and motivations",
      "Focus on what each person needs to do their best work rather than using standardized management approaches"
    ];
  }

  if (questionText.includes('industry trends')) {
    return [
      "Monitor multiple data sources including regulatory approvals, patents, and investment patterns systematically",
      "Analyze implications for your business model, competitive positioning, and strategic opportunities",
      "Present market projections with detailed analysis and clear recommendations to gain leadership support",
      "Move quickly to establish strategic partnerships and build internal expertise before competitors respond"
    ];
  }

  if (questionText.includes('competing deadlines') && questionText.includes('resource constraints')) {
    return [
      "Map critical paths for all projects to identify resource overlaps, conflicts, and optimization opportunities",
      "Negotiate with partners to stagger key milestones and create breathing room for shared resources",
      "Use external consultants for non-critical tasks while cross-training internal team members for flexibility",
      "Maintain transparent communication with all stakeholders about constraints, adjustments, and alternative solutions"
    ];
  }

  if (questionText.includes('business case') && questionText.includes('new initiative')) {
    return [
      "Research across multiple dimensions including market impact, competitive positioning, and regulatory advantages",
      "Quantify benefits beyond direct ROI including strategic value, efficiency gains, and risk mitigation",
      "Address implementation risks through phased rollouts with clear success metrics and decision points",
      "Secure preliminary commitments from key stakeholders and partners to reduce execution risk"
    ];
  }

  if (questionText.includes('high-potential') || questionText.includes('mentoring')) {
    return [
      "Create personalized development plans based on individual strengths, growth areas, and career aspirations",
      "Provide stretch assignments that build on existing strengths while developing new capabilities systematically",
      "Facilitate exposure to senior leadership and cross-functional business perspectives through rotations and projects",
      "Connect current role responsibilities to long-term career aspirations and provide clear development pathways"
    ];
  }

  if (questionText.includes('turn around') && questionText.includes('failing')) {
    return [
      "Conduct comprehensive stakeholder interviews to understand root causes of failure and relationship issues",
      "Propose complete resets with new frameworks focused on quick wins and relationship rebuilding",
      "Establish new governance structures with executive sponsorship, clear accountability, and transparent metrics",
      "Shift from complex long-term integration to series of smaller, executable projects that build momentum"
    ];
  }

  if (questionText.includes('high performance') && questionText.includes('uncertainty')) {
    return [
      "Increase communication frequency and provide additional support for struggling team members during uncertainty",
      "Adjust goals to focus on activities within team control rather than external outcomes beyond influence",
      "Develop multiple scenarios and contingency plans for different market conditions and business environments",
      "Establish leading indicators rather than just lagging results to measure progress and maintain team motivation"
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

  if (questionText.includes('stakeholder management') || (questionText.includes('stakeholder') && questionText.includes('conflicting'))) {
    return [
      "Map stakeholders systematically by influence and impact, identifying decision-makers and coalition opportunities",
      "Conduct individual interviews to understand underlying interests rather than just stated positions",
      "Design multi-tiered communication strategies with customized messaging for each stakeholder group",
      "Reframe conflicts from zero-sum competition to collaborative value creation with shared success metrics"
    ];
  }

  if (questionText.includes('cultural change') || (questionText.includes('culture') && questionText.includes('transform'))) {
    return [
      "Conduct comprehensive cultural assessments through surveys, focus groups, and behavioral observation studies",
      "Establish Cultural Change Champions and redesign performance systems to reward desired behaviors",
      "Address middle management resistance through involvement in process design and leadership enhancement",
      "Integrate cultural values into hiring, onboarding, and promotion decisions for sustainable transformation"
    ];
  }

  if (questionText.includes('decision making') && (questionText.includes('limited information') || questionText.includes('uncertainty'))) {
    return [
      "Develop systematic frameworks identifying critical versus helpful information with weighted decision criteria",
      "Create multiple scenario models and assemble diverse decision teams to challenge assumptions",
      "Implement flexible commitments with milestone checkpoints and contingency options for course correction",
      "Present transparent recommendations including information gaps, risk mitigation, and success metrics"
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