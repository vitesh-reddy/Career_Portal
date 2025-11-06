import React from 'react';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';

interface FormFieldsProps {
  formData: {
    fullname: string;
    email: string;
    phone: string;
    cgpa: string;
    profileUrl: string;
  };
  errors: Record<string, string>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ApplicationFormFields: React.FC<FormFieldsProps> = ({ formData, errors, onChange }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="fullname">Full Name *</Label>
          <Input
            id="fullname"
            name="fullname"
            value={formData.fullname}
            onChange={onChange}
            placeholder="John Doe"
            className={errors.fullname ? 'border-red-500' : ''}
          />
          {errors.fullname && <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>}
        </div>

        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={onChange}
            placeholder="john@example.com"
            className={errors.email ? 'border-red-500' : ''}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={onChange}
            placeholder="9876543210"
            maxLength={10}
            className={errors.phone ? 'border-red-500' : ''}
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>

        <div>
          <Label htmlFor="cgpa">CGPA *</Label>
          <Input
            id="cgpa"
            name="cgpa"
            type="number"
            step="0.01"
            min="0"
            max="10"
            value={formData.cgpa}
            onChange={onChange}
            placeholder="8.5"
            className={errors.cgpa ? 'border-red-500' : ''}
          />
          {errors.cgpa && <p className="text-red-500 text-sm mt-1">{errors.cgpa}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="profileUrl">LinkedIn/Resume/Profile URL *</Label>
        <Input
          id="profileUrl"
          name="profileUrl"
          type="url"
          value={formData.profileUrl}
          onChange={onChange}
          placeholder="https://linkedin.com/in/johndoe"
          className={errors.profileUrl ? 'border-red-500' : ''}
        />
        {errors.profileUrl && (
          <p className="text-red-500 text-sm mt-1">{errors.profileUrl}</p>
        )}
      </div>
    </div>
  );
};

export default ApplicationFormFields;
