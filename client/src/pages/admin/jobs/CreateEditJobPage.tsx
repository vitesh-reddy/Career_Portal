import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import { Card } from '@components/ui/card';
import toast from 'react-hot-toast';
import axiosInstance from '@api/axiosInstance';
import BasicInfoSection from './components/BasicInfoSection';
import SkillsSection from './components/SkillsSection';
import CompensationSection from './components/CompensationSection';
import EligibilitySection from './components/EligibilitySection';
import SelectionProcessSection from './components/SelectionProcessSection';

const CreateEditJobPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { createJob, updateJob } = useJob();
  const isEditMode = !!id;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    companyWebsite: '',
    companyLinkedIn: '',
    title: '',
    description: '',
    skills: [] as string[],
    location: '',
    workMode: 'Onsite',
    type: '',
    stipend: '',
    ctc: '',
    bond: 'NA',
    eligibilityBatch: '',
    eligibilityBranches: [] as string[],
    eligibilityCGPA: '',
    eligibilityBacklogAllowed: false,
    selectionProcess: [] as string[],
    registrationDeadline: '',
    registrationLink: '',
  });

  const [skillInput, setSkillInput] = useState('');
  const [branchInput, setBranchInput] = useState('');
  const [processInput, setProcessInput] = useState('');

  // Fetch job data if editing
  useEffect(() => {
    if (isEditMode && id) {
      const fetchJob = async () => {
        try {
          setLoading(true);
          const response = await axiosInstance.get(`/admin/jobs/${id}`);
          if (response.data.success) {
            const job = response.data.data.job;
            setFormData({
              companyName: String(job.companyName || ''),
              companyWebsite: String(job.companyWebsite || ''),
              companyLinkedIn: String(job.companyLinkedIn || ''),
              title: String(job.title || ''),
              description: String(job.description || ''),
              skills: Array.isArray(job.skills) ? job.skills : [],
              location: String(job.location || ''),
              workMode: String(job.workMode || 'Onsite'),
              type: String(job.type || ''),
              stipend: job.stipend ? String(job.stipend) : '',
              ctc: String(job.ctc || ''),
              bond: String(job.bond || 'NA'),
              eligibilityBatch: String(job.eligibility?.batch || ''),
              eligibilityBranches: Array.isArray(job.eligibility?.branches) ? job.eligibility.branches : [],
              eligibilityCGPA: job.eligibility?.cgpa ? String(job.eligibility.cgpa) : '',
              eligibilityBacklogAllowed: Boolean(job.eligibility?.backlogAllowed),
              selectionProcess: Array.isArray(job.selectionProcess) ? job.selectionProcess : [],
              registrationDeadline: job.registrationDeadline ? String(job.registrationDeadline).split('T')[0] : '',
              registrationLink: String(job.registrationLink || ''),
            });
          }
        } catch (error: any) {
          toast.error('Failed to fetch job details');
          navigate('/admin/jobs');
        } finally {
          setLoading(false);
        }
      };
      fetchJob();
    }
  }, [id, isEditMode, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData({ ...formData, [name]: (e.target as HTMLInputElement).checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skillToRemove) });
  };

  const addBranch = () => {
    if (branchInput.trim() && !formData.eligibilityBranches.includes(branchInput.trim())) {
      setFormData({ ...formData, eligibilityBranches: [...formData.eligibilityBranches, branchInput.trim()] });
      setBranchInput('');
    }
  };

  const removeBranch = (branchToRemove: string) => {
    setFormData({ ...formData, eligibilityBranches: formData.eligibilityBranches.filter((b) => b !== branchToRemove) });
  };

  const addProcess = () => {
    if (processInput.trim() && !formData.selectionProcess.includes(processInput.trim())) {
      setFormData({ ...formData, selectionProcess: [...formData.selectionProcess, processInput.trim()] });
      setProcessInput('');
    }
  };

  const removeProcess = (processToRemove: string) => {
    setFormData({ ...formData, selectionProcess: formData.selectionProcess.filter((p) => p !== processToRemove) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const jobData: any = {
        companyName: formData.companyName?.trim(),
        companyWebsite: formData.companyWebsite?.trim() || undefined,
        companyLinkedIn: formData.companyLinkedIn?.trim() || undefined,
        title: formData.title?.trim(),
        description: formData.description?.trim(),
        skills: formData.skills,
        location: formData.location?.trim(),
        workMode: formData.workMode,
        type: formData.type?.trim(),
        stipend: formData.stipend ? Number(formData.stipend) : undefined,
        ctc: formData.ctc?.trim() || undefined,
        bond: formData.bond?.trim() || 'NA',
        eligibility: {
          batch: formData.eligibilityBatch?.trim() || undefined,
          branches: formData.eligibilityBranches.length > 0 ? formData.eligibilityBranches : undefined,
          cgpa: formData.eligibilityCGPA ? Number(formData.eligibilityCGPA) : undefined,
          backlogAllowed: formData.eligibilityBacklogAllowed,
        },
        selectionProcess: formData.selectionProcess.length > 0 ? formData.selectionProcess : undefined,
        registrationDeadline: formData.registrationDeadline || undefined,
        registrationLink: formData.registrationLink?.trim() || undefined,
      };

      if (isEditMode && id) {
        await updateJob(id, jobData);
        toast.success('Job updated successfully!');
      } else {
        await createJob(jobData);
        toast.success('Job created successfully!');
      }
      navigate('/admin/jobs');
    } catch (error: any) {
      console.error('Error saving job:', error);
      toast.error(error.response?.data?.message || 'Failed to save job');
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditMode) {
    return (
      <div className="max-w-4xl mx-auto py-16">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
          <p className="text-gray-600 text-lg">Loading job details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <Button variant="ghost" onClick={() => navigate('/admin/jobs')} className="mb-4 hover:bg-gray-100">
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Jobs
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <i className={`fas ${isEditMode ? 'fa-edit' : 'fa-plus-circle'} text-blue-600`}></i>
            {isEditMode ? 'Edit Job Posting' : 'Create New Job Posting'}
          </h1>
          <p className="text-gray-600 mt-2">
            {isEditMode ? 'Update the job details below' : 'Fill in the details to create a new job posting'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Card className="p-6 space-y-8">
            <BasicInfoSection formData={formData} onChange={handleChange} />
            
            <hr className="border-gray-200" />
            
            <SkillsSection
              skills={formData.skills}
              skillInput={skillInput}
              onSkillInputChange={setSkillInput}
              onAddSkill={addSkill}
              onRemoveSkill={removeSkill}
            />
            
            <hr className="border-gray-200" />
            
            <CompensationSection formData={formData} onChange={handleChange} />
            
            <hr className="border-gray-200" />
            
            <EligibilitySection
              formData={formData}
              branchInput={branchInput}
              onChange={handleChange}
              onBranchInputChange={setBranchInput}
              onAddBranch={addBranch}
              onRemoveBranch={removeBranch}
            />
            
            <hr className="border-gray-200" />
            
            <SelectionProcessSection
              selectionProcess={formData.selectionProcess}
              processInput={processInput}
              registrationDeadline={formData.registrationDeadline}
              registrationLink={formData.registrationLink}
              onProcessInputChange={setProcessInput}
              onAddProcess={addProcess}
              onRemoveProcess={removeProcess}
              onChange={handleChange}
            />
          </Card>

          {/* Submit Button */}
          <div className="mt-6 flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/admin/jobs')}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700">
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  {isEditMode ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                <>
                  <i className={`fas ${isEditMode ? 'fa-save' : 'fa-plus'} mr-2`}></i>
                  {isEditMode ? 'Update Job' : 'Create Job'}
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEditJobPage;
