import React, { useState } from 'react';
import { Button } from '@components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/card';
import { X } from 'lucide-react';
import { useJob } from '@contexts/JobContext';
import toast from 'react-hot-toast';
import JobDetailsSummary from './components/JobDetailsSummary';
import ApplicationFormFields from './components/ApplicationFormFields';
import EligibilityWarning from './components/EligibilityWarning';
import ConfirmationDialog from './components/ConfirmationDialog';

interface ApplicationFormProps {
  job: any;
  onClose: () => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ job, onClose }) => {
  const { applyForJob } = useJob();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [jobSnapshot] = useState(job);
  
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

  const submitApplication = async () => {
    const applicationData = {
      ...formData,
      cgpa: parseFloat(formData.cgpa),
      jobId: jobSnapshot._id,
      redirectUrl: jobSnapshot.registrationLink || '',
      appliedDate: new Date().toISOString(),
    };

    setIsSubmitting(true);
    try {
      await applyForJob(applicationData);
      toast.success('Application submitted successfully!');
      onClose();
    } catch (error) {
      console.error('Failed to submit application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Check CGPA eligibility
    const userCgpa = parseFloat(formData.cgpa);
    if (jobSnapshot.eligibility?.cgpa && userCgpa < jobSnapshot.eligibility.cgpa) {
      toast.error(`Sorry, minimum CGPA required is ${jobSnapshot.eligibility.cgpa}. Your CGPA: ${userCgpa}`);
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

    // If job has external registration link, redirect first then ask for confirmation
    if (jobSnapshot.registrationLink && jobSnapshot.registrationLink.trim() !== '') {
      window.open(jobSnapshot.registrationLink, '_blank');
      setShowConfirmDialog(true);
    } else {
      // No external link, submit directly
      await submitApplication();
    }
  };

  const handleConfirmApplied = async () => {
    await submitApplication();
  };

  const handleCancelConfirm = () => {
    setShowConfirmDialog(false);
    onClose();
  };

  if (!jobSnapshot) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Apply for {jobSnapshot.title}</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <JobDetailsSummary job={jobSnapshot} />

          {showConfirmDialog ? (
            <ConfirmationDialog
              registrationLink={jobSnapshot.registrationLink!}
              isSubmitting={isSubmitting}
              onConfirm={handleConfirmApplied}
              onCancel={handleCancelConfirm}
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <ApplicationFormFields
                formData={formData}
                errors={errors}
                onChange={handleChange}
              />

              <EligibilityWarning
                jobEligibilityCgpa={jobSnapshot.eligibility?.cgpa}
                userCgpa={formData.cgpa}
              />

              {jobSnapshot.registrationLink && (
                <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <strong>Note:</strong> After clicking submit, you'll be redirected to the company's website to complete your application.
                  </p>
                </div>
              )}

              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : jobSnapshot.registrationLink ? 'Continue to Company Portal' : 'Submit Application'}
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
