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
      <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
        <p className="text-xs text-green-800">
          <strong>✓</strong> You meet the CGPA requirement ({jobEligibilityCgpa})
        </p>
      </div>
    );
  }

  return (
    <div className="bg-red-50 border border-red-200 p-3 rounded-lg">
      <p className="text-xs text-red-800">
        <strong>⚠️ Warning:</strong> Your CGPA ({userCgpa}) is below the minimum
        requirement ({jobEligibilityCgpa}). You may not be eligible for this position.
      </p>
    </div>
  );
};

export default EligibilityWarning;
