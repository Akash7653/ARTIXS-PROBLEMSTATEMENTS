import { X, Clock, Users, Target, Code, Award, CheckCircle } from 'lucide-react';

interface ProblemModalProps {
  problem: {
    id: number;
    title: string;
    domain: string;
    briefDescription: string;
    requiredTechStack: string[];
    skillsRequired: string[];
    keyObjectives: string[];
    requirements: string[];
    deliverables: string[];
  };
  isOpen: boolean;
  onClose: () => void;
}

export function ProblemModal({ problem, isOpen, onClose }: ProblemModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
        
        {/* Modal */}
        <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden animate-scaleIn">
          {/* Header */}
          <div className="relative h-32 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative h-full flex items-center justify-between px-8">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold">
                    #{problem.id}
                  </div>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
                    {problem.domain}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">{problem.title}</h2>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 overflow-y-auto max-h-[calc(90vh-8rem)]">
            {/* Brief Description */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-600" />
                Brief Description
              </h3>
              <p className="text-gray-600 leading-relaxed">{problem.briefDescription}</p>
            </div>

            {/* Required Tech Stack */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Code className="w-5 h-5 text-purple-600" />
                Required Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {problem.requiredTechStack.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 bg-purple-50 text-purple-700 border border-purple-200 rounded-lg font-medium text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Skills Required */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-green-600" />
                Skills Required
              </h3>
              <div className="flex flex-wrap gap-2">
                {problem.skillsRequired.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg font-medium text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Objectives */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Target className="w-5 h-5 text-orange-600" />
                Key Objectives
              </h3>
              <ul className="space-y-2">
                {problem.keyObjectives.map((objective, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Requirements</h3>
              <ul className="space-y-2">
                {problem.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-600">{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Deliverables</h3>
              <ul className="space-y-2">
                {problem.deliverables.map((deliverable, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-gray-600">{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Info */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>24h Challenge</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>Team of 3</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
