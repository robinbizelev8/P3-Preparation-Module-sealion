import { Code } from "lucide-react";
import { Info } from "lucide-react";

interface StageHeaderProps {
  title: string;
  subtitle: string;
  description: string;
}

export default function StageHeader({ title, subtitle, description }: StageHeaderProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-primary-blue rounded-lg flex items-center justify-center">
          <Code className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-neutral-gray">{subtitle}</p>
        </div>
      </div>
      
      <div className="bg-blue-50 border-l-4 border-primary-blue p-4 rounded-r-lg">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-primary-blue mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-gray-900 mb-1">Technical Round Focus</h4>
            <p className="text-sm text-gray-700">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
