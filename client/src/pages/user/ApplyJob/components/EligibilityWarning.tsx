import React from 'react';

interface EligibilityWarningProps {
  jobEligibilityCgpa?: number;
  userCgpa: string;
}

const EligibilityWarning: React.FC<EligibilityWarningProps> = ({ jobEligibilityCgpa, userCgpa }) => {
  if (!jobEligibilityCgpa || !userCgpa) return null;

  const userCgpaValue = parseFloat(userCgpa);
  const isEligible = userCgpaValue >= jobEligibilityCgpa;

  if (isEligible) {
    return (
      <div className="bg-accent/30 border border-primary/30 p-3 rounded-lg">
        <p className="text-sm text-foreground">
          <strong>✓</strong> You meet the CGPA requirement ({jobEligibilityCgpa})
        </p>
      </div>
    );
  }

  return (
    <div className="bg-destructive/10 border border-destructive/30 p-3 rounded-lg">
      <p className="text-sm text-foreground">
        <strong>⚠️ Warning:</strong> Your CGPA ({userCgpa}) is below the minimum
        requirement ({jobEligibilityCgpa}). You may not be eligible for this position.
      </p>
    </div>
  );
};

export default EligibilityWarning;
