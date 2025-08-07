import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

// All 50 industries from the provided list
const technicalIndustries = [
  { id: 'software-development-it', name: 'Software Development/IT', description: 'Data structures, algorithms, system design, Agile/Scrum methodologies', questionCount: 15 },
  { id: 'data-science-analytics', name: 'Data Science & Analytics', description: 'Machine learning, statistical methods, data manipulation, Python/R/SQL', questionCount: 15 },
  { id: 'cybersecurity', name: 'Cybersecurity', description: 'Network security protocols, penetration testing, risk assessment, OWASP', questionCount: 15 },
  { id: 'mechanical-engineering', name: 'Mechanical Engineering', description: 'Thermodynamics, fluid mechanics, CAD software, manufacturing processes', questionCount: 15 },
  { id: 'electrical-engineering', name: 'Electrical Engineering', description: 'Circuit analysis, electromagnetism, power systems, MATLAB/SPICE', questionCount: 15 },
  { id: 'civil-engineering', name: 'Civil Engineering', description: 'Structural analysis, soil mechanics, hydrology, construction project management', questionCount: 15 },
  { id: 'finance-banking', name: 'Finance & Banking', description: 'Financial modelling, valuation methods, market analysis, regulatory compliance', questionCount: 15 },
  { id: 'healthcare', name: 'Healthcare', description: 'Medical procedures, HIPAA compliance, EHR systems, medical equipment operation', questionCount: 15 },
  { id: 'aerospace-engineering', name: 'Aerospace Engineering', description: 'Aerodynamics, propulsion systems, structural design, flight dynamics', questionCount: 15 },
  { id: 'manufacturing', name: 'Manufacturing', description: 'Lean principles, Six Sigma, quality control, supply chain management', questionCount: 15 },
  { id: 'chemical-engineering', name: 'Chemical Engineering', description: 'Chemical kinetics, thermodynamics, fluid dynamics, process control', questionCount: 15 },
  { id: 'telecommunications', name: 'Telecommunications', description: 'Network protocols, wireless communication, network security, hardware/software', questionCount: 15 },
  { id: 'biotechnology', name: 'Biotechnology', description: 'Molecular biology, genetics, biochemistry, bioinformatics tools', questionCount: 15 },
  { id: 'automotive', name: 'Automotive', description: 'Vehicle dynamics, engine systems, material science, manufacturing processes', questionCount: 15 },
  { id: 'energy-oil-gas-renewables', name: 'Energy (Oil & Gas, Renewables)', description: 'Petroleum geology, reservoir engineering, renewable technologies, energy storage', questionCount: 15 },
  { id: 'construction', name: 'Construction', description: 'Project management, construction materials, blueprint reading, safety regulations', questionCount: 15 },
  { id: 'food-beverage', name: 'Food & Beverage', description: 'Food science, quality assurance, supply chain logistics, processing equipment', questionCount: 15 },
  { id: 'pharmaceuticals', name: 'Pharmaceuticals', description: 'Drug development, clinical trials, regulatory affairs, quality control', questionCount: 15 },
  { id: 'retail-ecommerce', name: 'Retail & E-commerce', description: 'Supply chain logistics, inventory management, e-commerce platforms, customer analytics', questionCount: 15 },
  { id: 'architecture', name: 'Architecture', description: 'Building codes, structural principles, architectural software, material selection', questionCount: 15 },
  { id: 'marketing-digital', name: 'Marketing (Digital)', description: 'SEO/SEM strategies, web analytics, social media advertising, CMS platforms', questionCount: 15 },
  { id: 'education-stem', name: 'Education (STEM)', description: 'Subject expertise, curriculum development, educational technology, learning systems', questionCount: 15 },
  { id: 'environmental-science', name: 'Environmental Science', description: 'Ecology, environmental regulations, data analysis, remediation techniques', questionCount: 15 },
  { id: 'consulting-management-it', name: 'Consulting (Management & IT)', description: 'Case study analysis, problem-solving skills, market sizing, industry expertise', questionCount: 15 },
  { id: 'media-entertainment', name: 'Media & Entertainment', description: 'Video editing software, audio engineering, digital asset management, broadcasting', questionCount: 15 },
  { id: 'public-utilities', name: 'Public Utilities', description: 'Water treatment, power grid operations, SCADA systems, health/safety compliance', questionCount: 15 },
  { id: 'logistics-supply-chain', name: 'Logistics & Supply Chain', description: 'Inventory management, transportation optimization, warehouse systems, demand forecasting', questionCount: 15 },
  { id: 'hospitality-tourism', name: 'Hospitality & Tourism', description: 'Property management systems, revenue management, booking trend analysis', questionCount: 15 },
  { id: 'government-public-administration', name: 'Government & Public Administration', description: 'Policy analysis, data management/security, regulatory knowledge', questionCount: 15 },
  { id: 'agriculture', name: 'Agriculture', description: 'Soil science, crop science, agricultural technology, farm management software', questionCount: 15 },
  { id: 'geology-mining', name: 'Geology & Mining', description: 'Geophysics, mineralogy, geological mapping, mining safety/environmental regulations', questionCount: 15 },
  { id: 'insurance', name: 'Insurance', description: 'Actuarial science, risk assessment models, claims analytics, insurance regulations', questionCount: 15 },
  { id: 'real-estate', name: 'Real Estate', description: 'Property valuation methods, market analysis, zoning laws, property management software', questionCount: 15 },
  { id: 'fashion-apparel', name: 'Fashion & Apparel', description: 'Textile science, supply chain management, PLM software, manufacturing processes', questionCount: 15 },
  { id: 'retail-banking', name: 'Retail Banking', description: 'Financial products, fraud detection systems, banking regulations', questionCount: 15 },
  { id: 'investment-banking', name: 'Investment Banking', description: 'Financial modelling, M&A processes, capital markets knowledge', questionCount: 15 },
  { id: 'legal-services-ip', name: 'Legal Services (IP Law)', description: 'Patent law, copyright law, intellectual property technical knowledge', questionCount: 15 },
  { id: 'human-resources-hr-tech', name: 'Human Resources (HR Tech)', description: 'HRIS systems, workforce analytics, payroll/benefits software', questionCount: 15 },
  { id: 'sports-fitness', name: 'Sports & Fitness', description: 'Exercise physiology, biomechanics, sports data analysis, fitness technology', questionCount: 15 },
  { id: 'veterinary-medicine', name: 'Veterinary Medicine', description: 'Animal anatomy/physiology, diagnostic procedures, veterinary practice software', questionCount: 15 },
  { id: 'graphic-design-ux-ui', name: 'Graphic Design & UX/UI', description: 'Design principles, Adobe Creative Suite, user research methodologies, wireframing', questionCount: 15 },
  { id: 'journalism-publishing-digital', name: 'Journalism & Publishing (Digital)', description: 'Content management systems, SEO for articles, readership/engagement analytics', questionCount: 15 },
  { id: 'aviation-airline-operations', name: 'Aviation & Airline Operations', description: 'Air traffic control systems, flight operations, aircraft maintenance procedures', questionCount: 15 },
  { id: 'film-television-production', name: 'Film & Television Production', description: 'Camera/lighting equipment, audio engineering, post-production software', questionCount: 15 },
  { id: 'robotics', name: 'Robotics', description: 'Control systems, kinematics, robotics programming languages, sensor technologies', questionCount: 15 },
  { id: 'machine-vision', name: 'Machine Vision', description: 'Image processing algorithms, camera technologies, computer vision libraries', questionCount: 15 },
  { id: 'nanotechnology', name: 'Nanotechnology', description: 'Quantum mechanics, nanoscale material science, specialized equipment like SEM', questionCount: 15 },
  { id: 'quantum-computing', name: 'Quantum Computing', description: 'Quantum mechanics, quantum algorithms, quantum programming frameworks', questionCount: 15 },
  { id: 'game-development', name: 'Game Development', description: 'C++ and relevant languages, game engines, physics simulation, graphics programming', questionCount: 15 },
  { id: 'animation-vfx', name: 'Animation & VFX', description: '3D modelling/rendering software, rigging/animation techniques, compositing software', questionCount: 15 }
];

interface TechnicalCategorySelectorProps {
  onCategorySelect: (categoryId: string) => void;
  selectedCategory?: string;
}

export default function TechnicalCategorySelector({ onCategorySelect, selectedCategory }: TechnicalCategorySelectorProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredIndustries = technicalIndustries.filter(industry =>
    industry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    industry.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Select Your Technical Industry</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose the industry that best matches your expertise. Each industry contains 15+ technical questions 
          specifically designed for professionals in that field.
        </p>
        
        <div className="max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Search industries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {filteredIndustries.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No industries found matching "{searchTerm}". Try a different search term.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredIndustries.map((industry) => {
            const isSelected = selectedCategory === industry.id;
            const isHovered = hoveredCategory === industry.id;
            
            return (
              <Card 
                key={industry.id}
                className={`cursor-pointer transition-all duration-200 h-full ${
                  isSelected 
                    ? 'ring-2 ring-blue-500 border-blue-200 bg-blue-50' 
                    : isHovered
                    ? 'border-blue-300 shadow-md'
                    : 'hover:border-gray-300 hover:shadow-sm'
                }`}
                onClick={() => onCategorySelect(industry.id)}
                onMouseEnter={() => setHoveredCategory(industry.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {industry.questionCount} questions
                    </Badge>
                  </div>
                  <CardTitle className="text-sm font-semibold leading-tight">{industry.name}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed line-clamp-3">
                    {industry.description}
                  </CardDescription>
                </CardHeader>
                
                {isSelected && (
                  <CardContent className="pt-0">
                    <Button 
                      size="sm" 
                      className="w-full text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCategorySelect(industry.id);
                      }}
                    >
                      Start Preparation
                    </Button>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
        <div className="flex items-center justify-center space-x-2 text-blue-700 mb-2">
          <span className="font-medium">🎯 Industry-Specific Questions</span>
        </div>
        <p className="text-blue-600 text-sm">
          Each industry contains technical questions covering key concepts, tools, and methodologies relevant to that field. 
          Questions are further personalised based on your uploaded job description.
        </p>
      </div>
    </div>
  );
}