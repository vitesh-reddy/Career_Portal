import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import { Card } from '@components/ui/card';
import { toast } from 'sonner';
import axiosInstance from '@api/axiosInstance';
import ConfirmationDialog from './components/ConfirmationDialog';
import ApplicationFormFields from './components/ApplicationFormFields';
import EligibilityWarning from './components/EligibilityWarning';

const ApplyJobPage: React.FC = () => {
  const navigate = useNavigate();
  const { jobId } = useParams<{ jobId: string }>();
  const { applyForJob, isJobApplied } = useJob();

  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [errors, _] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    phone: '',
    cgpa: '',
    profileUrl: '',
  });

  // Load saved form data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('applicationFormData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(parsed);
      } catch (error) {
        console.error('Error loading saved form data:', error);
      }
    }
  }, []);

  // Fetch job details
  useEffect(() => {
    if (jobId) {
      const fetchJob = async () => {
        try {
          setLoading(true);
          setJob(null); 
          const response = await axiosInstance.get(`/jobs/${jobId}`);
          
          if (response.data.success && response.data.data?.job) {
            setJob(response.data.data.job);
          } else {
            toast.error('Job not found');
            navigate('/jobs');
          }
        } catch (error: any) {
          toast.error('Failed to fetch job details');
          navigate('/jobs');
        } finally {
          setLoading(false);
        }
      };
      fetchJob();
    }
  }, [jobId, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);
    localStorage.setItem('applicationFormData', JSON.stringify(newFormData));
  };

  const isEligible = () => {
    if (!job?.eligibility?.cgpa) return true;
    if (!formData.cgpa) return true;
    return parseFloat(formData.cgpa) >= job.eligibility.cgpa;
  };

  const handleContinueToCompany = () => {
    // Validate form
    if (!formData.fullname || !formData.email || !formData.phone || !formData.cgpa || !formData.profileUrl) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Validate phone
    if (!/^\d{10}$/.test(formData.phone)) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    // Validate CGPA
    const cgpa = parseFloat(formData.cgpa);
    if (isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
      toast.error('Please enter a valid CGPA between 0 and 10');
      return;
    }

    // Check eligibility
    if (!isEligible()) {
      toast.error(`Minimum CGPA required is ${job.eligibility.cgpa}`);
      return;
    }

    // Open company application link
    if (job.registrationLink) {
      window.open(job.registrationLink, '_blank');
      setShowConfirmation(true);
    } else {
      // If no external link, submit directly
      handleConfirmApplication();
    }
  };

  const handleConfirmApplication = async () => {
    if (!jobId) return;

    setSubmitting(true);
    try {
      const applicationData = {
        jobId,
        fullname: formData.fullname,
        email: formData.email,
        phone: formData.phone,
        cgpa: parseFloat(formData.cgpa),
        profileUrl: formData.profileUrl,
        redirectUrl: job.registrationLink || undefined,
      };

      await applyForJob(applicationData);
      toast.success('Application submitted successfully!');
      navigate('/jobs');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setSubmitting(false);
      setShowConfirmation(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-8 px-4">
        <p className="text-center text-gray-500">Loading job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto py-8 px-4">
        <p className="text-center text-gray-500">Job not found</p>
      </div>
    );
  }

  if (isJobApplied(jobId!)) {
    return (
      <div className="max-w-3xl mx-auto py-8 px-4">
        <Button variant="ghost" onClick={() => navigate('/jobs')} className="mb-6 hover:bg-gray-100">
          <i className="fas fa-arrow-left mr-2"></i>
          Back to Jobs
        </Button>
        <Card className="p-12 text-center shadow-lg">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-check-circle text-5xl text-green-600"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Already Applied</h2>
          <p className="text-gray-600 mb-6">You have already submitted your application for this job.</p>
          <Button onClick={() => navigate('/jobs')} className="bg-blue-600 hover:bg-blue-700">
            <i className="fas fa-list mr-2"></i>
            View Other Jobs
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-3xl mx-auto py-8 px-4">
        <Button variant="ghost" onClick={() => navigate('/jobs')} className="mb-6 hover:bg-gray-100">
          <i className="fas fa-arrow-left mr-2"></i>
          Back to Jobs
        </Button>

        {/* Job Info */}
        <Card className="p-6 mb-6 shadow-md border-l-4 border-l-primary">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center flex-shrink-0 border border-border">
            <i className="fas fa-briefcase text-2xl text-primary"></i>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground">{job.title}</h1>
            <p className="text-muted-foreground mt-1 flex items-center gap-1">
              <i className="fas fa-building text-sm"></i>
              {job.companyName}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-muted text-foreground border border-border">
            <i className="fas fa-map-marker-alt"></i>
            {job.location}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-muted text-foreground border border-border">
            <i className="fas fa-laptop-house"></i>
            {job.workMode || 'Onsite'}
          </span>
          {job.stipend && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-accent/30 text-foreground border border-border">
              <i className="fas fa-rupee-sign"></i>
              ₹{job.stipend}/month
            </span>
          )}
          {job.ctc && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-accent/30 text-foreground border border-border">
              <i className="fas fa-money-bill-wave"></i>
              {job.ctc}
            </span>
          )}
        </div>
        {job.eligibility?.cgpa && (
          <div className="mt-4 p-4 bg-accent/20 border-l-4 border-destructive rounded-r-lg">
            <p className="text-sm text-foreground flex items-center gap-2">
              <i className="fas fa-exclamation-triangle text-destructive"></i>
              <span><strong>Eligibility:</strong> Minimum CGPA Required: {job.eligibility.cgpa}</span>
            </p>
          </div>
        )}
      </Card>

      {/* Application Form */}
      <Card className="p-8">
        <h2 className="text-xl font-bold mb-6 text-foreground">Application Form</h2>
        
        <ApplicationFormFields
          formData={formData}
          errors={errors}
          onChange={handleChange}
        />

        {formData.cgpa && job.eligibility?.cgpa && (
          <div className="mt-4">
            <EligibilityWarning
              jobEligibilityCgpa={job.eligibility.cgpa}
              userCgpa={formData.cgpa}
            />
          </div>
        )}

        {job.registrationLink && (
          <div className="mt-6 p-4 bg-muted border-l-4 border-l-primary rounded-r-lg">
            <p className="text-sm text-foreground mb-0 flex items-center">
              <i className="fas fa-info-circle mr-2 text-primary"></i>
              <span>After filling this form, you will be redirected to the company's application portal to complete your application.</span>
            </p>
          </div>
        )}

        <Button
          onClick={handleContinueToCompany}
          disabled={!isEligible() || submitting}
          className="w-full mt-6 shadow-md hover:shadow-lg transition-shadow"
        >
          {job.registrationLink ? (
            <>
              <i className="fas fa-external-link-alt mr-2"></i>
              Continue to Company Portal
            </>
          ) : (
            <>
              <i className="fas fa-paper-plane mr-2"></i>
              Submit Application
            </>
          )}
        </Button>
      </Card>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmation && job?.registrationLink && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-xl w-full">
            <ConfirmationDialog
              registrationLink={job.registrationLink}
              isSubmitting={submitting}
              onConfirm={handleConfirmApplication}
              onCancel={() => setShowConfirmation(false)}
            />
          </Card>
        </div>
      )}
    </>
  );
};

export default ApplyJobPage;
