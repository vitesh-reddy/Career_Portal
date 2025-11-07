import React from 'react';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Textarea } from '@components/ui/textarea';

interface BasicInfoSectionProps {
  formData: {
    companyName: string;
    companyWebsite: string;
    companyLinkedIn: string;
    title: string;
    description: string;
    location: string;
    workMode: string;
    type: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}

const BasicInfoSection: React.FC<BasicInfoSectionProps> = ({ formData, onChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <i className="fas fa-building text-primary"></i>
          Company Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="companyName">Company Name *</Label>
            <Input
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={onChange}
              required
              placeholder="e.g., Google"
            />
          </div>
          <div>
            <Label htmlFor="companyWebsite">Company Website</Label>
            <Input
              id="companyWebsite"
              name="companyWebsite"
              type="url"
              value={formData.companyWebsite}
              onChange={onChange}
              placeholder="https://example.com"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="companyLinkedIn">Company LinkedIn</Label>
            <Input
              id="companyLinkedIn"
              name="companyLinkedIn"
              type="url"
              value={formData.companyLinkedIn}
              onChange={onChange}
              placeholder="https://linkedin.com/company/example"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <i className="fas fa-briefcase text-primary"></i>
          Job Details
        </h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="title">Job Title *</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={onChange}
              required
              placeholder="e.g., Software Engineer"
            />
          </div>
          <div>
            <Label htmlFor="description">Job Description *</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={onChange}
              required
              rows={4}
              placeholder="Describe the role, responsibilities, and requirements..."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                name="location"
                value={formData.location}
                onChange={onChange}
                required
                placeholder="e.g., Bangalore"
              />
            </div>
            <div>
              <Label htmlFor="workMode">Work Mode *</Label>
              <select
                id="workMode"
                name="workMode"
                value={formData.workMode}
                onChange={onChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Onsite">Onsite</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <Label htmlFor="type">Job Type *</Label>
              <Input
                id="type"
                name="type"
                value={formData.type}
                onChange={onChange}
                required
                placeholder="e.g., Full-time, Internship"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoSection;
