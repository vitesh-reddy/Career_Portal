import React from 'react';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Button } from '@components/ui/button';

interface SelectionProcessSectionProps {
  selectionProcess: string[];
  processInput: string;
  registrationDeadline: string;
  registrationLink: string;
  onProcessInputChange: (value: string) => void;
  onAddProcess: () => void;
  onRemoveProcess: (process: string) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SelectionProcessSection: React.FC<SelectionProcessSectionProps> = ({
  selectionProcess,
  processInput,
  registrationDeadline,
  registrationLink,
  onProcessInputChange,
  onAddProcess,
  onRemoveProcess,
  onChange,
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onAddProcess();
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <i className="fas fa-clipboard-check text-accent"></i>
        Selection Process & Registration
      </h3>
      <div className="space-y-4">
        <div>
          <Label htmlFor="selectionProcess">Selection Process Steps</Label>
          <div className="flex gap-2">
            <Input
              value={processInput}
              onChange={(e) => onProcessInputChange(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., Online Test, Technical Interview"
            />
            <Button type="button" onClick={onAddProcess} variant="outline">
              <i className="fas fa-plus mr-2"></i>
              Add
            </Button>
          </div>
          {selectionProcess.length > 0 && (
            <div className="mt-3 space-y-2">
              {selectionProcess.map((process, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-accent/10 border border-accent/30"
                >
                  <span className="text-sm text-foreground flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/30 text-accent-foreground text-xs font-semibold">
                      {index + 1}
                    </span>
                    {process}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveProcess(process)}
                    className="text-accent hover:text-accent/80 transition-colors"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="registrationDeadline">Registration Deadline</Label>
            <Input
              id="registrationDeadline"
              name="registrationDeadline"
              type="date"
              value={registrationDeadline}
              onChange={onChange}
            />
          </div>
          <div>
            <Label htmlFor="registrationLink">Registration Link</Label>
            <Input
              id="registrationLink"
              name="registrationLink"
              type="url"
              value={registrationLink}
              onChange={onChange}
              placeholder="https://company.com/apply"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectionProcessSection;
