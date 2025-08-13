import { CheckCircle, AlertTriangle, Languages, Loader } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface FeedbackPanelProps {
  feedback: {
    overall: string;
    items: Array<{ type: 'positive' | 'improvement'; message: string }>;
  };
  selectedLanguage?: string;
}

export default function FeedbackPanel({ feedback, selectedLanguage = 'en' }: FeedbackPanelProps) {
  if (!feedback || !feedback.items?.length) return null;

  // Translation queries for feedback text
  const { data: translatedOverall, isLoading: overallTranslating } = useQuery({
    queryKey: ['/api/translate', feedback.overall, selectedLanguage],
    queryFn: async () => {
      if (!selectedLanguage || selectedLanguage === 'en') return null;
      const response = await apiRequest('POST', '/api/translate', {
        text: feedback.overall,
        targetLanguage: selectedLanguage
      });
      const result = await response.json();
      return result.translatedText;
    },
    enabled: selectedLanguage !== 'en' && !!feedback.overall,
    staleTime: 5 * 60 * 1000,
  });

  // Translation queries for feedback items
  const { data: translatedItems, isLoading: itemsTranslating } = useQuery({
    queryKey: ['/api/translate-items', feedback.items.map(item => item.message).join('|'), selectedLanguage],
    queryFn: async () => {
      if (!selectedLanguage || selectedLanguage === 'en') return null;
      
      const translations = await Promise.all(
        feedback.items.map(async (item) => {
          try {
            const response = await apiRequest('POST', '/api/translate', {
              text: item.message,
              targetLanguage: selectedLanguage
            });
            const result = await response.json();
            return { ...item, translatedMessage: result.translatedText };
          } catch (error) {
            return { ...item, translatedMessage: item.message };
          }
        })
      );
      
      return translations;
    },
    enabled: selectedLanguage !== 'en' && feedback.items.length > 0,
    staleTime: 5 * 60 * 1000,
  });

  return (
    <div className="space-y-4 mb-6">
      {/* English Feedback */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-success-green rounded-full flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <h5 className="font-semibold text-gray-900 mb-2">{feedback.overall}</h5>
            <div className="space-y-1 text-sm">
              {feedback.items.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  {item.type === 'positive' ? (
                    <CheckCircle className="w-4 h-4 text-success-green flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-warning-yellow flex-shrink-0" />
                  )}
                  <span className="text-gray-700">{item.message}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Translated Feedback */}
      {selectedLanguage !== 'en' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Languages className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              {overallTranslating ? (
                <div className="flex items-center space-x-2 mb-2">
                  <Loader className="w-4 h-4 animate-spin text-blue-600" />
                  <span className="text-blue-700 text-sm">Translating feedback...</span>
                </div>
              ) : translatedOverall ? (
                <h5 className="font-semibold text-gray-900 mb-2">{translatedOverall}</h5>
              ) : (
                <h5 className="font-semibold text-gray-500 mb-2 italic">Translation not available</h5>
              )}
              
              <div className="space-y-1 text-sm">
                {itemsTranslating ? (
                  <div className="flex items-center space-x-2">
                    <Loader className="w-4 h-4 animate-spin text-blue-600" />
                    <span className="text-blue-700 text-sm">Translating items...</span>
                  </div>
                ) : translatedItems ? (
                  translatedItems.map((item, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      {item.type === 'positive' ? (
                        <CheckCircle className="w-4 h-4 text-success-green flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-warning-yellow flex-shrink-0" />
                      )}
                      <span className="text-gray-700">{item.translatedMessage}</span>
                    </div>
                  ))
                ) : (
                  <span className="text-gray-500 text-sm italic">Translation not available</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
