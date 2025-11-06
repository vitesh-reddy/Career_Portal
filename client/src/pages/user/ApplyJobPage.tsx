import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Card } from '@components/ui/card';
import toast from 'react-hot-toast';
import axiosInstance from '@api/axiosInstance';

const ApplyJobPage: React.FC = () => {
  const navigate = useNavigate();
  const { jobId } = useParams<{ jobId: string }>();
  const { applyForJob, isJobApplied } = useJob();

  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  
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
          const response = await axiosInstance.get(`/jobs/all?jobId=${jobId}`);
          if (response.data.success && response.data.data.length > 0) {
            setJob(response.data.data[0]);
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
    <div className="max-w-3xl mx-auto py-8 px-4">
      <Button variant="ghost" onClick={() => navigate('/jobs')} className="mb-6 hover:bg-gray-100">
        <i className="fas fa-arrow-left mr-2"></i>
        Back to Jobs
      </Button>

      {/* Job Info */}
      <Card className="p-6 mb-6 shadow-md border-l-4 border-l-blue-600">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <i className="fas fa-briefcase text-2xl text-blue-600"></i>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-800">{job.title}</h1>
            <p className="text-gray-600 mt-1 flex items-center gap-1">
              <i className="fas fa-building text-sm text-gray-400"></i>
              {job.companyName}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
            <i className="fas fa-map-marker-alt"></i>
            {job.location}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
            <i className="fas fa-laptop-house"></i>
            {job.workMode || 'Onsite'}
          </span>
          {job.stipend && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
              <i className="fas fa-rupee-sign"></i>
              ₹{job.stipend}/month
            </span>
          )}
          {job.ctc && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
              <i className="fas fa-money-bill-wave"></i>
              {job.ctc}
            </span>
          )}
        </div>
        {job.eligibility?.cgpa && (
          <div className="mt-4 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg">
            <p className="text-sm text-amber-800 flex items-center gap-2">
              <i className="fas fa-exclamation-triangle text-amber-600"></i>
              <span><strong>Eligibility:</strong> Minimum CGPA Required: {job.eligibility.cgpa}</span>
            </p>
          </div>
        )}
      </Card>

      {/* Application Form */}
      <Card className="p-8">
        <h2 className="text-xl font-bold mb-6">Application Form</h2>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="fullname">Full Name *</Label>
            <Input
              id="fullname"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              name="phone"
              placeholder="10-digit number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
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
              placeholder="e.g., 8.5"
              value={formData.cgpa}
              onChange={handleChange}
              className={
                formData.cgpa
                  ? isEligible()
                    ? 'border-green-500 focus:ring-green-500'
                    : 'border-red-500 focus:ring-red-500'
                  : ''
              }
              required
            />
            {formData.cgpa && !isEligible() && (
              <p className="text-sm text-red-600 mt-1">
                Your CGPA does not meet the minimum requirement of {job.eligibility.cgpa}
              </p>
            )}
            {formData.cgpa && isEligible() && job.eligibility?.cgpa && (
              <p className="text-sm text-green-600 mt-1">✓ Meets eligibility criteria</p>
            )}
          </div>

          <div>
            <Label htmlFor="profileUrl">Profile/Portfolio URL *</Label>
            <Input
              id="profileUrl"
              name="profileUrl"
              type="url"
              placeholder="LinkedIn, GitHub, or Portfolio link"
              value={formData.profileUrl}
              onChange={handleChange}
              required
            />
          </div>

          {job.registrationLink && (
            <div className="mt-6 p-4 bg-blue-50 border-l-4 border-l-blue-500 rounded-lg shadow-sm">
              <p className="text-sm text-blue-800 mb-0 flex items-center">
                <i className="fas fa-info-circle mr-2 text-blue-600"></i>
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
        </div>
      </Card>

      {/* Confirmation Dialog */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="p-8 max-w-md mx-4">
            <h3 className="text-xl font-bold mb-4">Confirm Application</h3>
            <p className="text-gray-600 mb-6">
              Did you complete your application on the company's portal?
            </p>
            <div className="flex gap-3">
              <Button
                onClick={handleConfirmApplication}
                disabled={submitting}
                className="flex-1"
              >
                {submitting ? 'Submitting...' : 'Yes, I Applied'}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowConfirmation(false)}
                disabled={submitting}
                className="flex-1"
              >
                No, I'll Apply Later
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ApplyJobPage;
