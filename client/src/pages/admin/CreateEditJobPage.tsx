import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Textarea } from '@components/ui/textarea';
import { Card } from '@components/ui/card';
import toast from 'react-hot-toast';
import axiosInstance from '@api/axiosInstance';

const CreateEditJobPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { createJob, updateJob } = useJob();
  const isEditMode = !!id;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<{
    companyName: string;
    companyWebsite: string;
    companyLinkedIn: string;
    title: string;
    description: string;
    skills: string[];
    location: string;
    workMode: string;
    type: string;
    stipend: string;
    ctc: string;
    bond: string;
    eligibilityBatch: string;
    eligibilityBranches: string[];
    eligibilityCGPA: string;
    eligibilityBacklogAllowed: boolean;
    selectionProcess: string[];
    registrationDeadline: string;
    registrationLink: string;
  }>({
    companyName: '',
    companyWebsite: '',
    companyLinkedIn: '',
    title: '',
    description: '',
    skills: [],
    location: '',
    workMode: 'Onsite',
    type: '',
    stipend: '',
    ctc: '',
    bond: 'NA',
    eligibilityBatch: '',
    eligibilityBranches: [],
    eligibilityCGPA: '',
    eligibilityBacklogAllowed: false,
    selectionProcess: [],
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
    <div className="max-w-4xl mx-auto py-8 px-4">
      <Button variant="ghost" onClick={() => navigate('/admin/jobs')} className="mb-6 hover:bg-gray-100">
        <i className="fas fa-arrow-left mr-2"></i>
        Back to Jobs
      </Button>

      <Card className="p-8 shadow-lg border-t-4 border-t-blue-600">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <i className={`fas ${isEditMode ? 'fa-edit' : 'fa-plus-circle'} text-2xl text-blue-600`}></i>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{isEditMode ? 'Edit Job Opening' : 'Create New Job Opening'}</h1>
            <p className="text-sm text-gray-500">Fill in the details below to {isEditMode ? 'update' : 'post'} a job</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Company Information */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b-2 border-blue-600 pb-2 flex items-center gap-2">
              <i className="fas fa-building text-blue-600"></i>
              Company Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="companyWebsite">Company Website</Label>
                <Input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="url"
                  placeholder="https://example.com"
                  value={formData.companyWebsite}
                  onChange={handleChange}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="companyLinkedIn">Company LinkedIn</Label>
                <Input
                  id="companyLinkedIn"
                  name="companyLinkedIn"
                  type="url"
                  placeholder="https://linkedin.com/company/..."
                  value={formData.companyLinkedIn}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* Job Details */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b-2 border-blue-600 pb-2 flex items-center gap-2">
              <i className="fas fa-file-alt text-blue-600"></i>
              Job Details
            </h2>
            <div>
              <Label htmlFor="title">Job Title *</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="description">Job Description *</Label>
              <Textarea
                id="description"
                name="description"
                rows={6}
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <Label htmlFor="workMode">Work Mode *</Label>
                <select
                  id="workMode"
                  name="workMode"
                  value={formData.workMode}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  required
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
                  placeholder="e.g., Internship, Full-time"
                  value={formData.type}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div>
              <Label>Required Skills</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  placeholder="Add a skill"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                />
                <Button type="button" onClick={addSkill} variant="outline" className="shadow-sm">
                  <i className="fas fa-plus"></i>
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium border border-blue-200"
                  >
                    <i className="fas fa-code text-xs"></i>
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="hover:text-blue-900 ml-1">
                      <i className="fas fa-times text-xs"></i>
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Compensation */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b-2 border-blue-600 pb-2 flex items-center gap-2">
              <i className="fas fa-money-bill-wave text-blue-600"></i>
              Compensation & Bond
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="stipend">Stipend (₹)</Label>
                <Input
                  id="stipend"
                  name="stipend"
                  type="number"
                  placeholder="e.g., 15000"
                  value={formData.stipend}
                  onChange={handleChange}
                />
              </div>
              <div>
                <Label htmlFor="ctc">CTC</Label>
                <Input
                  id="ctc"
                  name="ctc"
                  placeholder="e.g., 6 LPA"
                  value={formData.ctc}
                  onChange={handleChange}
                />
              </div>
              <div>
                <Label htmlFor="bond">Bond/Service Agreement</Label>
                <Input
                  id="bond"
                  name="bond"
                  placeholder="e.g., 2 years or NA"
                  value={formData.bond}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* Eligibility Criteria */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b-2 border-blue-600 pb-2 flex items-center gap-2">
              <i className="fas fa-user-graduate text-blue-600"></i>
              Eligibility Criteria
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="eligibilityBatch">Batch Year</Label>
                <Input
                  id="eligibilityBatch"
                  name="eligibilityBatch"
                  placeholder="e.g., 2025"
                  value={formData.eligibilityBatch}
                  onChange={handleChange}
                />
              </div>
              <div>
                <Label htmlFor="eligibilityCGPA">Minimum CGPA</Label>
                <Input
                  id="eligibilityCGPA"
                  name="eligibilityCGPA"
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  placeholder="e.g., 7.5"
                  value={formData.eligibilityCGPA}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div>
              <Label>Eligible Branches</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={branchInput}
                  onChange={(e) => setBranchInput(e.target.value)}
                  placeholder="e.g., CSE, ECE"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addBranch())}
                />
                <Button type="button" onClick={addBranch} variant="outline" className="shadow-sm">
                  <i className="fas fa-plus"></i>
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.eligibilityBranches.map((branch, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium border border-purple-200"
                  >
                    <i className="fas fa-graduation-cap text-xs"></i>
                    {branch}
                    <button type="button" onClick={() => removeBranch(branch)} className="hover:text-purple-900 ml-1">
                      <i className="fas fa-times text-xs"></i>
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="eligibilityBacklogAllowed"
                name="eligibilityBacklogAllowed"
                checked={formData.eligibilityBacklogAllowed}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <Label htmlFor="eligibilityBacklogAllowed" className="cursor-pointer">
                Backlogs Allowed
              </Label>
            </div>
          </section>

          {/* Selection Process & Application */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b-2 border-blue-600 pb-2 flex items-center gap-2">
              <i className="fas fa-clipboard-check text-blue-600"></i>
              Selection Process & Application
            </h2>
            <div>
              <Label>Selection Process Stages</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={processInput}
                  onChange={(e) => setProcessInput(e.target.value)}
                  placeholder="e.g., Online Test, Technical Interview"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addProcess())}
                />
                <Button type="button" onClick={addProcess} variant="outline" className="shadow-sm">
                  <i className="fas fa-plus"></i>
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.selectionProcess.map((process, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium border border-green-200"
                  >
                    <i className="fas fa-tasks text-xs"></i>
                    {process}
                    <button type="button" onClick={() => removeProcess(process)} className="hover:text-green-900 ml-1">
                      <i className="fas fa-times text-xs"></i>
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="registrationDeadline">Application Deadline</Label>
                <Input
                  id="registrationDeadline"
                  name="registrationDeadline"
                  type="date"
                  value={formData.registrationDeadline}
                  onChange={handleChange}
                />
              </div>
              <div>
                <Label htmlFor="registrationLink">External Application Link</Label>
                <Input
                  id="registrationLink"
                  name="registrationLink"
                  type="url"
                  placeholder="https://company.com/apply"
                  value={formData.registrationLink}
                  onChange={handleChange}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Students will be redirected here to complete their application
                </p>
              </div>
            </div>
          </section>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-6 border-t border-gray-200">
            <Button type="submit" disabled={loading} className="flex-1 bg-blue-600 hover:bg-blue-700 shadow-md h-12">
              <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-save'} mr-2`}></i>
              {loading ? 'Saving...' : isEditMode ? 'Update Job' : 'Create Job'}
            </Button>
            <Button type="button" variant="outline" onClick={() => navigate('/admin/jobs')} className="px-8 shadow-sm h-12">
              <i className="fas fa-times mr-2"></i>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default CreateEditJobPage;
