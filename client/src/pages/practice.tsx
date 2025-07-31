import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import ProgressTracker from "@/components/ProgressTracker";
import StageHeader from "@/components/StageHeader";
import QuestionInterface from "@/components/QuestionInterface";
import STARFramework from "@/components/STARFramework";
import ResponseInterface from "@/components/ResponseInterface";
import FeedbackPanel from "@/components/FeedbackPanel";
import QuestionNavigation from "@/components/QuestionNavigation";
import EvaluationCriteria from "@/components/EvaluationCriteria";
import WGLLTeaser from "@/components/WGLLTeaser";
import { useSession } from "@/contexts/SessionContext";
import { Skeleton } from "@/components/ui/skeleton";

export default function Practice() {
  const { sessionId } = useParams();
  const { currentSession, currentQuestion, currentResponse, setCurrentSession } = useSession();

  const { data: session, isLoading: sessionLoading } = useQuery({
    queryKey: ['/api/sessions', sessionId],
    enabled: !!sessionId,
  });

  const { data: questions, isLoading: questionsLoading } = useQuery({
    queryKey: ['/api/questions', session?.interviewType],
    queryFn: async () => {
      if (!session?.interviewType) return [];
      const response = await fetch(`/api/questions?type=${session.interviewType}`);
      return response.json();
    },
    enabled: !!session?.interviewType,
  });

  const { data: responses, isLoading: responsesLoading } = useQuery({
    queryKey: ['/api/responses/session', sessionId],
    enabled: !!sessionId,
  });

  if (sessionLoading || questionsLoading || responsesLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        </main>
      </div>
    );
  }

  if (!session || !questions?.length) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Session Not Found</h2>
            <p className="text-gray-600">The practice session could not be loaded.</p>
          </div>
        </main>
      </div>
    );
  }

  const currentQuestionIndex = session.currentQuestionIndex || 0;
  const question = questions[currentQuestionIndex];
  const response = responses?.find((r: any) => r.questionId === question?.id);

  if (!question) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No Questions Available</h2>
            <p className="text-gray-600">No questions found for this interview type.</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProgressTracker 
          currentStage="practice" 
          currentStep={2}
          totalSteps={4}
        />
        
        <StageHeader 
          title="Technical Round Practice"
          subtitle={`${session.position} • ${session.company} • Technology`}
          description="This stage emphasizes problem-solving, technical knowledge, and project experience. Focus on specific examples and quantifiable results."
        />
        
        <QuestionInterface 
          question={question}
          currentIndex={currentQuestionIndex + 1}
          totalQuestions={questions.length}
        />
        
        <STARFramework guidance={question.starGuidance} />
        
        <ResponseInterface 
          sessionId={sessionId!}
          questionId={question.id}
          currentResponse={response}
        />
        
        {response?.feedback && (
          <FeedbackPanel feedback={response.feedback} />
        )}
        
        <QuestionNavigation 
          sessionId={sessionId!}
          currentIndex={currentQuestionIndex}
          totalQuestions={questions.length}
          canNavigate={!!response?.responseText}
        />
        
        <EvaluationCriteria scores={response?.evaluationScores || {}} />
        
        <WGLLTeaser />
      </main>

      {/* Floating Help Button */}
      <button className="fixed bottom-6 right-6 w-12 h-12 bg-primary-blue text-white rounded-full shadow-lg hover:bg-blue-600 transition-colors z-50">
        <span className="text-lg">?</span>
      </button>
    </div>
  );
}
