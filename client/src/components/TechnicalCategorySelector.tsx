import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Code, 
  BarChart3, 
  Calculator, 
  Megaphone, 
  Cog, 
  Handshake,
  Database,
  Brain,
  TrendingUp,
  Settings,
  Users
} from "lucide-react";

interface TechnicalCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  industries: string[];
  questionCount: number;
}

const technicalCategories: TechnicalCategory[] = [
  {
    id: 'software-engineering',
    name: 'Software Engineering',
    description: 'System design, architecture, debugging, CI/CD, and technical problem-solving',
    icon: Code,
    industries: ['Technology', 'Fintech', 'E-commerce'],
    questionCount: 5
  },
  {
    id: 'data-science',
    name: 'Data Science & Analytics', 
    description: 'Machine learning, A/B testing, data quality, statistical analysis',
    icon: BarChart3,
    industries: ['Technology', 'Healthcare', 'Finance'],
    questionCount: 3
  },
  {
    id: 'finance',
    name: 'Finance & Accounting',
    description: 'Financial modelling, risk management, cost analysis, investment decisions',
    icon: Calculator,
    industries: ['Finance', 'Banking', 'Investment'],
    questionCount: 3
  },
  {
    id: 'marketing',
    name: 'Marketing & Digital',
    description: 'Digital marketing strategy, customer analytics, campaign management',
    icon: Megaphone,
    industries: ['Technology', 'Retail', 'Media'],
    questionCount: 2
  },
  {
    id: 'operations',
    name: 'Operations & Supply Chain',
    description: 'Process optimisation, quality control, supply chain management',
    icon: Cog,
    industries: ['Manufacturing', 'Healthcare', 'Retail'],
    questionCount: 2
  },
  {
    id: 'sales',
    name: 'Sales & Business Development',
    description: 'B2B sales cycles, stakeholder management, revenue generation',
    icon: Handshake,
    industries: ['Technology', 'Healthcare', 'Professional Services'],
    questionCount: 1
  }
];

interface TechnicalCategorySelectorProps {
  onCategorySelect: (categoryId: string) => void;
  selectedCategory?: string;
}

export default function TechnicalCategorySelector({ onCategorySelect, selectedCategory }: TechnicalCategorySelectorProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Select Your Technical Expertise Area</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose the area that best matches your role and expertise. Each category contains industry-specific technical questions 
          tailored to your field of work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {technicalCategories.map((category) => {
          const IconComponent = category.icon;
          const isSelected = selectedCategory === category.id;
          const isHovered = hoveredCategory === category.id;
          
          return (
            <Card 
              key={category.id}
              className={`cursor-pointer transition-all duration-200 h-full ${
                isSelected 
                  ? 'ring-2 ring-blue-500 border-blue-200 bg-blue-50' 
                  : isHovered
                  ? 'border-blue-300 shadow-md'
                  : 'hover:border-gray-300 hover:shadow-sm'
              }`}
              onClick={() => onCategorySelect(category.id)}
              onMouseEnter={() => setHoveredCategory(category.id)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-blue-200' : 'bg-gray-100'}`}>
                    <IconComponent className={`w-6 h-6 ${isSelected ? 'text-blue-700' : 'text-gray-600'}`} />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {category.questionCount} questions
                  </Badge>
                </div>
                <CardTitle className="text-lg leading-tight">{category.name}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {category.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-gray-700 mb-2">Common Industries:</p>
                    <div className="flex flex-wrap gap-1">
                      {category.industries.map((industry) => (
                        <Badge key={industry} variant="outline" className="text-xs py-0">
                          {industry}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {isSelected && (
                    <div className="pt-2">
                      <Button 
                        size="sm" 
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCategorySelect(category.id);
                        }}
                      >
                        Continue with {category.name}
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
        <div className="flex items-center justify-center space-x-2 text-blue-700 mb-2">
          <Brain className="w-5 h-5" />
          <span className="font-medium">AI-Powered Personalisation</span>
        </div>
        <p className="text-blue-600 text-sm">
          Questions will be further tailored based on your uploaded job description and the company you're interviewing with.
        </p>
      </div>
    </div>
  );
}