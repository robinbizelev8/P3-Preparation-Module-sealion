import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { toast } from "@/hooks/use-toast";
import { Phone, Users, TrendingUp, Code, Building } from "lucide-react";
import type { InterviewType, JobDescription } from "@shared/schema";
import JobDescriptionUpload from "@/components/JobDescriptionUpload";

const interviewTypes = [
  { value: 'phone-screening' as InterviewType, label: 'Stage 1: Phone/Initial Screening (HR)', icon: Phone, description: 'Basic qualifications, culture fit, salary expectations' },
  { value: 'functional-team' as InterviewType, label: 'Stage 2: Functional/Team Interview', icon: Users, description: 'Team dynamics, collaboration, role-specific skills' },
  { value: 'hiring-manager' as InterviewType, label: 'Stage 3: Hiring Manager Interview', icon: TrendingUp, description: 'Leadership assessment, strategic thinking, team fit' },
  { value: 'subject-matter-expertise' as InterviewType, label: 'Stage 4: Subject-Matter Expertise Interview', icon: Code, description: 'Deep technical skills, problem solving, expertise' },
  { value: 'executive-final' as InterviewType, label: 'Stage 5: Executive/Final Round', icon: Building, description: 'Vision alignment, cultural impact, final decision' },
];

// Helper function to suggest appropriate interview stage based on job role
function getSuggestedInterviewStage(position: string): InterviewType {
  const positionLower = position.toLowerCase();
  
  // IMPORTANT: Business Development roles should NEVER get technical questions
  // These are business-focused roles, even in tech/pharma companies
  const businessDevelopmentKeywords = ['business development', 'bd', 'biz dev', 'business dev', 'commercial', 'sales', 'partnerships', 'alliances'];
  if (businessDevelopmentKeywords.some(keyword => positionLower.includes(keyword))) {
    return 'hiring-manager'; // Always use hiring manager for business roles
  }
  
  // Pharmaceutical industry roles (non-technical) should use hiring-manager
  const pharmaBusinessKeywords = ['regulatory affairs', 'clinical research', 'medical affairs', 'market access', 'pharmacovigilance', 'drug development', 'clinical operations'];
  if (pharmaBusinessKeywords.some(keyword => positionLower.includes(keyword))) {
    return 'hiring-manager';
  }
  
  // Pure technical roles (software/IT) should use subject-matter-expertise
  const pureTechnicalKeywords = ['software engineer', 'software developer', 'full stack', 'backend', 'frontend', 'devops engineer', 'system administrator', 'network engineer', 'cybersecurity', 'it specialist'];
  if (pureTechnicalKeywords.some(keyword => positionLower.includes(keyword))) {
    return 'subject-matter-expertise';
  }
  
  // Data roles can be technical
  const dataKeywords = ['data scientist', 'data engineer', 'machine learning', 'ai engineer', 'data analyst'];
  if (dataKeywords.some(keyword => positionLower.includes(keyword))) {
    return 'subject-matter-expertise';
  }
  
  // Executive/C-level roles should use executive-final for actual C-suite
  const executiveKeywords = ['ceo', 'cto', 'cfo', 'cmo', 'coo', 'chief', 'president'];
  if (executiveKeywords.some(keyword => positionLower.includes(keyword))) {
    return 'executive-final';
  }
  
  // Director-level and VP roles use hiring-manager (leadership focused, not technical)
  const leadershipKeywords = ['director', 'vp', 'vice president', 'head of', 'team lead', 'manager'];
  if (leadershipKeywords.some(keyword => positionLower.includes(keyword))) {
    return 'hiring-manager';
  }
  
  // HR/People roles should use functional-team
  const hrKeywords = ['hr', 'human resources', 'people', 'talent', 'recruiting', 'recruiter'];
  if (hrKeywords.some(keyword => positionLower.includes(keyword))) {
    return 'functional-team';
  }
  
  // Business/commercial roles should use hiring-manager
  const businessKeywords = ['marketing', 'product manager', 'strategy', 'consultant', 'analyst', 'coordinator', 'specialist'];
  if (businessKeywords.some(keyword => positionLower.includes(keyword))) {
    return 'hiring-manager';
  }
  
  // Default to hiring-manager for most professional roles (safer than technical)
  return 'hiring-manager';
}

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedType, setSelectedType] = useState<InterviewType | ''>('');
  const [position, setPosition] = useState('');
  const [company, setCompany] = useState('');
  const [selectedJobDescription, setSelectedJobDescription] = useState<JobDescription | null>(null);

  // Auto-suggest interview stage when position changes
  const handlePositionChange = (value: string) => {
    setPosition(value);
    if (value && !selectedType) {
      const suggested = getSuggestedInterviewStage(value);
      setSelectedType(suggested);
    }
  };

  const createSessionMutation = useMutation({
    mutationFn: async (sessionData: any) => {
      const response = await apiRequest('POST', '/api/sessions', sessionData);
      return response.json();
    },
    onSuccess: (session) => {
      toast({
        title: "Session Created",
        description: "Your interview preparation session has been started.",
      });
      setLocation(`/preparation/${session.id}`);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create session. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleStartSession = () => {
    if (!selectedType || !position || !company) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to continue.",
        variant: "destructive",
      });
      return;
    }

    createSessionMutation.mutate({
      userId: 'user-1', // In production, this would come from authentication
      stage: 'practice',
      interviewType: selectedType,
      position,
      company,
      jobDescriptionId: selectedJobDescription?.id || null,
      totalQuestions: 12,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P³</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">Interview Academy</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Master Your Interview Skills
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Practice with AI-powered feedback, STAR framework guidance, and expert insights 
            to ace your next interview.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Setup Your Practice Session</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Position and Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input
                  id="position"
                  placeholder="e.g., Business Development Director"
                  value={position}
                  onChange={(e) => handlePositionChange(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  placeholder="e.g., Microsoft"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
            </div>

            {/* Interview Stage Selection */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Interview Stage</Label>
                {position && selectedType && (
                  <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    Recommended for {position}
                  </span>
                )}
              </div>
              <Select value={selectedType} onValueChange={(value) => setSelectedType(value as InterviewType)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select interview stage" />
                </SelectTrigger>
                <SelectContent>
                  {interviewTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Interview Type Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {interviewTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedType === type.value;
                
                return (
                  <Card
                    key={type.value}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      isSelected ? 'ring-2 ring-primary-blue bg-blue-50' : ''
                    }`}
                    onClick={() => setSelectedType(type.value)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isSelected ? 'bg-primary-blue' : 'bg-gray-100'
                        }`}>
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-gray-900 mb-1">
                            {type.label}
                          </h3>
                          <p className="text-xs text-gray-600">
                            {type.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Job Description Upload - Positioned before Start Button */}
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-blue-900 mb-2">
                  📄 Supercharge Your Practice with Your Job Description
                </h3>
                <p className="text-sm text-blue-800 mb-3">
                  Upload your job description to get <strong>personalized AI feedback</strong> tailored specifically to your target role. 
                  Our AI will analyze the required skills and responsibilities to provide more relevant interview questions and targeted improvement suggestions.
                </p>
                <div className="text-xs text-blue-700">
                  <span className="font-medium">Benefits:</span> Role-specific questions • Tailored feedback • Skills-focused coaching • Higher success rate
                </div>
              </div>
              
              <JobDescriptionUpload
                userId="user-1"
                selectedJobDescriptionId={selectedJobDescription?.id}
                onJobDescriptionSelect={setSelectedJobDescription}
              />
            </div>

            <Button
              className="w-full py-3 text-lg"
              onClick={handleStartSession}
              disabled={createSessionMutation.isPending || !selectedType || !position || !company}
            >
              {createSessionMutation.isPending ? "Starting Session..." : "Start Practice Session"}
            </Button>
          </CardContent>
        </Card>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-success-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AI-Powered Feedback</h3>
              <p className="text-sm text-gray-600">
                Get instant, intelligent feedback on your responses with actionable improvement suggestions.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-warning-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AI Feedback</h3>
              <p className="text-sm text-gray-600">
                Get detailed feedback on your responses with scoring across key competencies.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-purple-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Expert Examples</h3>
              <p className="text-sm text-gray-600">
                Access model answers and expert tips after completing your practice session.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
