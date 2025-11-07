import React from 'react';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Button } from '@components/ui/button';

interface EligibilitySectionProps {
  formData: {
    eligibilityBatch: string;
    eligibilityBranches: string[];
    eligibilityCGPA: string;
    eligibilityBacklogAllowed: boolean;
  };
  branchInput: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBranchInputChange: (value: string) => void;
  onAddBranch: () => void;
  onRemoveBranch: (branch: string) => void;
}

const EligibilitySection: React.FC<EligibilitySectionProps> = ({
  formData,
  branchInput,
  onChange,
  onBranchInputChange,
  onAddBranch,
  onRemoveBranch,
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onAddBranch();
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <i className="fas fa-graduation-cap text-primary"></i>
        Eligibility Criteria
      </h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="eligibilityBatch">Batch Year</Label>
            <Input
              id="eligibilityBatch"
              name="eligibilityBatch"
              type="number"
              value={formData.eligibilityBatch}
              onChange={onChange}
              placeholder="e.g., 2025"
            />
          </div>
          <div>
            <Label htmlFor="eligibilityCGPA">Minimum CGPA</Label>
            <Input
              id="eligibilityCGPA"
              name="eligibilityCGPA"
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={formData.eligibilityCGPA}
              onChange={onChange}
              placeholder="e.g., 7.5"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="eligibilityBranches">Eligible Branches</Label>
          <div className="flex gap-2">
            <Input
              value={branchInput}
              onChange={(e) => onBranchInputChange(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., CSE, IT, ECE"
            />
            <Button type="button" onClick={onAddBranch} variant="outline">
              <i className="fas fa-plus mr-2"></i>
              Add
            </Button>
          </div>
          {formData.eligibilityBranches.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {formData.eligibilityBranches.map((branch, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm bg-primary/10 text-primary border border-primary/30 font-medium"
                >
                  <i className="fas fa-graduation-cap text-xs"></i>
                  {branch}
                  <button
                    type="button"
                    onClick={() => onRemoveBranch(branch)}
                    className="hover:text-primary/80 transition-colors"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="eligibilityBacklogAllowed"
            name="eligibilityBacklogAllowed"
            checked={formData.eligibilityBacklogAllowed}
            onChange={onChange}
            className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
          />
          <Label htmlFor="eligibilityBacklogAllowed" className="cursor-pointer">
            Backlogs Allowed
          </Label>
        </div>
      </div>
    </div>
  );
};

export default EligibilitySection;
