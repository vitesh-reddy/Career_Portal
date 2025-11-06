import React from 'react';

interface Job {
  title: string;
  description: string;
  location: string;
  type: string;
  skills?: string[];
  requirements?: string;
}

interface JobDetailsSummaryProps {
  job: Job;
}

const JobDetailsSummary: React.FC<JobDetailsSummaryProps> = ({ job }) => {
  return (
    <div className="mb-6 p-4 bg-muted/30 rounded-lg">
      <p className="text-sm text-muted-foreground mb-2">{job.description}</p>
      <div className="flex gap-4 text-sm">
        <span className="bg-primary/10 text-primary px-2 py-1 rounded">
          {job.location}
        </span>
        <span className="bg-primary/10 text-primary px-2 py-1 rounded">{job.type}</span>
      </div>
      {job.skills && job.skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {job.skills.map((skill: string, idx: number) => (
            <span
              key={idx}
              className="bg-primary/5 border border-primary/20 text-primary text-xs px-2 py-1 rounded"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
      {job.requirements && (
        <p className="text-sm mt-3">
          <span className="font-semibold">Requirements:</span> {job.requirements}
        </p>
      )}
    </div>
  );
};

export default JobDetailsSummary;
