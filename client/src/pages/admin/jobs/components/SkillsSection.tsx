import React from 'react';
import { Input } from '@components/ui/input';
import { Button } from '@components/ui/button';

interface SkillsSectionProps {
  skills: string[];
  skillInput: string;
  onSkillInputChange: (value: string) => void;
  onAddSkill: () => void;
  onRemoveSkill: (skill: string) => void;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({
  skills,
  skillInput,
  onSkillInputChange,
  onAddSkill,
  onRemoveSkill,
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onAddSkill();
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <i className="fas fa-code text-blue-600"></i>
        Required Skills *
      </h3>
      <div className="space-y-3">
        <div className="flex gap-2">
          <Input
            value={skillInput}
            onChange={(e) => onSkillInputChange(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="e.g., JavaScript, React, Node.js"
          />
          <Button type="button" onClick={onAddSkill} variant="outline">
            <i className="fas fa-plus mr-2"></i>
            Add
          </Button>
        </div>
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700 border border-blue-200"
              >
                <i className="fas fa-code text-xs"></i>
                {skill}
                <button
                  type="button"
                  onClick={() => onRemoveSkill(skill)}
                  className="hover:text-blue-900 transition-colors"
                >
                  <i className="fas fa-times"></i>
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillsSection;
