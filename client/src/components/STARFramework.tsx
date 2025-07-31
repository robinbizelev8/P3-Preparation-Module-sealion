import { Star } from "lucide-react";
import type { STARGuidance } from "@shared/schema";

interface STARFrameworkProps {
  guidance: STARGuidance;
}

export default function STARFramework({ guidance }: STARFrameworkProps) {
  if (!guidance) return null;

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
      <div className="flex items-center space-x-2 mb-4">
        <Star className="w-5 h-5 text-warning-yellow" />
        <h4 className="text-lg font-semibold text-gray-900">STAR Framework Guide</h4>
      </div>
      
      <div className="space-y-3">
        <div>
          <h5 className="font-semibold text-gray-900 mb-1">Situation:</h5>
          <p className="text-sm text-gray-700">{guidance.situation}</p>
        </div>
        <div>
          <h5 className="font-semibold text-gray-900 mb-1">Task:</h5>
          <p className="text-sm text-gray-700">{guidance.task}</p>
        </div>
        <div>
          <h5 className="font-semibold text-gray-900 mb-1">Action:</h5>
          <p className="text-sm text-gray-700">{guidance.action}</p>
        </div>
        <div>
          <h5 className="font-semibold text-gray-900 mb-1">Result:</h5>
          <p className="text-sm text-gray-700">{guidance.result}</p>
        </div>
      </div>
    </div>
  );
}
