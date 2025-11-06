import React, { useState } from 'react';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/card';
import { X, ExternalLink } from 'lucide-react';
import { useJob } from '@contexts/JobContext';
import toast from 'react-hot-toast';

interface ApplicationFormProps {
  job: any;
  onClose: () => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ job, onClose }) => {
  const { applyForJob } = useJob();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(() => {
    const storedData = JSON.parse(localStorage.getItem('applicationData') || '{}');
    return {
      fullname: storedData.fullname || '',
      email: storedData.email || '',
      phone: storedData.phone || '',
      cgpa: storedData.cgpa || '',
      profileUrl: storedData.profileUrl || '',
    };
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullname.trim()) newErrors.fullname = 'Full Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    if (!formData.cgpa) {
      newErrors.cgpa = 'CGPA is required';
    } else if (parseFloat(formData.cgpa) < 0 || parseFloat(formData.cgpa) > 10) {
      newErrors.cgpa = 'CGPA must be between 0 and 10';
    }
    if (!formData.profileUrl.trim()) newErrors.profileUrl = 'Profile URL is required';
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Save form data for future use
    const dataToSave = {
      fullname: formData.fullname,
      email: formData.email,
      phone: formData.phone,
      cgpa: formData.cgpa,
      profileUrl: formData.profileUrl,
    };
    localStorage.setItem('applicationData', JSON.stringify(dataToSave));

    const applicationData = {
      ...formData,
      cgpa: parseFloat(formData.cgpa),
      jobId: job._id,
      redirectUrl: job.registrationLink || '',
      appliedDate: new Date().toISOString(),
    };

    setIsSubmitting(true);
    try {
      await applyForJob(applicationData);
      toast.success('Application submitted successfully!');
      
      // If job has external registration link, show confirmation dialog
      if (job.registrationLink) {
        setShowConfirmDialog(true);
      } else {
        onClose();
      }
    } catch (error) {
      console.error('Failed to submit application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRedirect = () => {
    if (job.registrationLink) {
      window.open(job.registrationLink, '_blank');
    }
    setShowConfirmDialog(false);
    onClose();
  };

  if (!job) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Apply for {job.title}</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          {/* Job Details Summary */}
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

          {/* Application Form */}
          {showConfirmDialog ? (
            <div className="space-y-6">
              <div className="text-center py-8">
                <div className="mb-4">
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <ExternalLink className="w-8 h-8 text-green-600" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">Application Saved!</h3>
                <p className="text-muted-foreground mb-6">
                  Your application has been recorded. Now complete your application on the company's
                  website.
                </p>
                <div className="bg-muted/30 p-4 rounded-lg mb-6">
                  <p className="text-sm font-medium mb-2">External Application Link:</p>
                  <p className="text-xs text-muted-foreground break-all">
                    {job.registrationLink}
                  </p>
                </div>
                <div className="flex gap-3 justify-center">
                  <Button variant="outline" onClick={() => {
                    setShowConfirmDialog(false);
                    onClose();
                  }}>
                    I'll Apply Later
                  </Button>
                  <Button onClick={handleRedirect} className="flex items-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Go to Company Portal
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  This will open in a new tab
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullname">Full Name *</Label>
                  <Input
                    id="fullname"
                    name="fullname"
                    value={formData.fullname}
                    onChange={handleChange}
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
                    onChange={handleChange}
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
                    onChange={handleChange}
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
                    onChange={handleChange}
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
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/johndoe"
                  className={errors.profileUrl ? 'border-red-500' : ''}
                />
                {errors.profileUrl && (
                  <p className="text-red-500 text-sm mt-1">{errors.profileUrl}</p>
                )}
              </div>

              {job.registrationLink && (
                <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <strong>Note:</strong> After submitting here, you'll need to complete the application on the company's website.
                  </p>
                </div>
              )}

              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ApplicationForm;
