import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/card';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Textarea } from '@components/ui/textarea';
import { Label } from '@components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@components/ui/table';
import { PlusCircle, Edit3, Trash2, Save, X, Users, ToggleRight, ToggleLeft, RefreshCcw, ArrowLeft, ArrowRight, Building2, ExternalLink} from 'lucide-react';
import toast from 'react-hot-toast';
import { useJob } from '@contexts/JobContext';
import { ThreeDot } from 'react-loading-indicators';

const PAGE_SIZE = 10;

const AdminJobManagement: React.FC = () => {
  const {
    jobs,
    jobCount,
    isLoadingJobs,
    fetchJobs,
    createJob,
    updateJob,
    deleteJob,
    toggleJobStatus,
    refreshJobs,
    applications,
    isLoadingApplications,
    fetchApplications,
    updateApplicationStatus,
  } = useJob();

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [jobPage, setJobPage] = useState(1);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [jobToDelete, setJobToDelete] = useState<string | null>(null);
  const [viewingApplications, setViewingApplications] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [formData, setFormData] = useState({
    companyName: '',
    companyWebsite: '',
    companyLinkedIn: '',
    title: '',
    location: '',
    workMode: 'Onsite' as 'Onsite' | 'Remote' | 'Hybrid',
    type: 'SLP+FTE',
    stipend: '',
    ctc: '',
    bond: 'NA',
    description: '',
    skills: [] as string[],
    eligibilityBatch: '',
    eligibilityBranches: [] as string[],
    eligibilityCgpa: '',
    eligibilityBacklogAllowed: false,
    selectionProcess: [] as string[],
    registrationDeadline: '',
    registrationLink: '',
  });
  const [skillInput, setSkillInput] = useState('');
  const [branchInput, setBranchInput] = useState('');
  const [processInput, setProcessInput] = useState('');

  const componentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchJobs(jobPage, '', true, false); // Pass isAdmin=true for admin endpoint, don't append
  }, [jobPage, fetchJobs]);

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((skill) => skill !== skillToRemove),
    });
  };

  const addBranch = () => {
    if (branchInput.trim() && !formData.eligibilityBranches.includes(branchInput.trim())) {
      setFormData({
        ...formData,
        eligibilityBranches: [...formData.eligibilityBranches, branchInput.trim()],
      });
      setBranchInput('');
    }
  };

  const removeBranch = (branchToRemove: string) => {
    setFormData({
      ...formData,
      eligibilityBranches: formData.eligibilityBranches.filter(
        (branch) => branch !== branchToRemove
      ),
    });
  };

  const addProcess = () => {
    if (processInput.trim() && !formData.selectionProcess.includes(processInput.trim())) {
      setFormData({
        ...formData,
        selectionProcess: [...formData.selectionProcess, processInput.trim()],
      });
      setProcessInput('');
    }
  };

  const removeProcess = (processToRemove: string) => {
    setFormData({
      ...formData,
      selectionProcess: formData.selectionProcess.filter(
        (process) => process !== processToRemove
      ),
    });
  };

  const validateForm = () => {
    if (!formData.companyName?.trim()) return 'Company name is required';
    if (!formData.title?.trim()) return 'Job title is required';
    if (!formData.description?.trim()) return 'Description is required';
    if (!formData.location?.trim()) return 'Location is required';
    if (!formData.type?.trim()) return 'Job type is required';
    return null;
  };

  const handleSave = async () => {
    const errMessage = validateForm();
    if (errMessage) {
      toast.error(errMessage);
      return;
    }

    try {
      const jobData: any = {
        companyName: formData.companyName,
        companyWebsite: formData.companyWebsite || undefined,
        companyLinkedIn: formData.companyLinkedIn || undefined,
        title: formData.title,
        description: formData.description,
        location: formData.location,
        workMode: formData.workMode,
        type: formData.type,
        skills: formData.skills,
        stipend: formData.stipend ? parseFloat(formData.stipend) : undefined,
        ctc: formData.ctc || undefined,
        bond: formData.bond || 'NA',
        registrationDeadline: formData.registrationDeadline || undefined,
        registrationLink: formData.registrationLink || undefined,
      };

      // Add eligibility if any field is filled
      if (
        formData.eligibilityBatch ||
        formData.eligibilityBranches.length > 0 ||
        formData.eligibilityCgpa ||
        formData.eligibilityBacklogAllowed
      ) {
        jobData.eligibility = {
          batch: formData.eligibilityBatch ? parseInt(formData.eligibilityBatch) : undefined,
          branches: formData.eligibilityBranches.length > 0 ? formData.eligibilityBranches : undefined,
          cgpa: formData.eligibilityCgpa ? parseFloat(formData.eligibilityCgpa) : undefined,
          backlogAllowed: formData.eligibilityBacklogAllowed,
        };
      }

      // Add selection process if filled
      if (formData.selectionProcess.length > 0) {
        jobData.selectionProcess = formData.selectionProcess;
      }

      if (editingId) {
        await updateJob(editingId, jobData);
        setEditingId(null);
        setIsCreating(false);
      } else {
        await createJob(jobData);
        setIsCreating(false);
      }
      resetForm();
    } catch (error) {
      console.error('Error saving job:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      companyName: '',
      companyWebsite: '',
      companyLinkedIn: '',
      title: '',
      location: '',
      workMode: 'Onsite',
      type: 'SLP+FTE',
      stipend: '',
      ctc: '',
      bond: 'NA',
      description: '',
      skills: [],
      eligibilityBatch: '',
      eligibilityBranches: [],
      eligibilityCgpa: '',
      eligibilityBacklogAllowed: false,
      selectionProcess: [],
      registrationDeadline: '',
      registrationLink: '',
    });
  };

  const handleDelete = (id: string) => {
    setJobToDelete(id);
    setShowDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (jobToDelete) {
      try {
        await deleteJob(jobToDelete);
        setShowDeleteDialog(false);
      } catch (error) {
        console.error('Error deleting job:', error);
      }
      setJobToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteDialog(false);
    setJobToDelete(null);
  };

  const handleEdit = (job: any) => {
    setFormData({
      companyName: job.companyName || '',
      companyWebsite: job.companyWebsite || '',
      companyLinkedIn: job.companyLinkedIn || '',
      title: job.title || '',
      location: job.location || '',
      workMode: job.workMode || 'Onsite',
      type: job.type || 'SLP+FTE',
      stipend: job.stipend ? job.stipend.toString() : '',
      ctc: job.ctc || '',
      bond: job.bond || 'NA',
      description: job.description || '',
      skills: job.skills || [],
      eligibilityBatch: job.eligibility?.batch ? job.eligibility.batch.toString() : '',
      eligibilityBranches: job.eligibility?.branches || [],
      eligibilityCgpa: job.eligibility?.cgpa ? job.eligibility.cgpa.toString() : '',
      eligibilityBacklogAllowed: job.eligibility?.backlogAllowed || false,
      selectionProcess: job.selectionProcess || [],
      registrationDeadline: job.registrationDeadline
        ? new Date(job.registrationDeadline).toISOString().split('T')[0]
        : '',
      registrationLink: job.registrationLink || '',
    });
    setEditingId(job._id);
    setIsCreating(true);
    if (componentRef.current) {
      setTimeout(() => {
        componentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    }
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingId(null);
    resetForm();
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    try {
      await toggleJobStatus(id, currentStatus);
    } catch (error) {
      console.error('Error toggling status:', error);
    }
  };

  const handleJobsRefresh = () => {
    refreshJobs(true); // Pass isAdmin=true for admin endpoint
    setJobPage(1);
  };

  const handleViewApplications = async (job: any) => {
    setSelectedJob(job);
    setViewingApplications(job._id);
    await fetchApplications(job._id, 1);
  };

  const handleCloseApplications = () => {
    setViewingApplications(null);
    setSelectedJob(null);
  };

  const handleUpdateStatus = async (appId: string, newStatus: string) => {
    try {
      await updateApplicationStatus(appId, newStatus);
      if (viewingApplications) {
        await fetchApplications(viewingApplications, 1);
      }
    } catch (error) {
      console.error('Error updating application status:', error);
    }
  };

  const totalJobPages = Math.ceil(jobCount / PAGE_SIZE);

  const renderJobPagination = () => {
    const pages = [];
    const maxVisiblePages = 8;

    for (let i = 1; i <= Math.min(totalJobPages, maxVisiblePages); i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setJobPage(i)}
          className={`px-[0.5rem] py-[0.25rem] mx-[0.25rem] text-[0.875rem] rounded-[0.25rem] ${
            jobPage === i
              ? 'bg-primary text-white'
              : 'bg-muted text-foreground hover:bg-muted/80'
          }`}
          disabled={jobPage === i}
        >
          {i}
        </button>
      );
    }
    return pages;
  };

  return (
    <div ref={componentRef} className="space-y-6 p-6">
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Confirm Deletion</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this Job Posting? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={cancelDelete}>
                No
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                Yes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Applications Modal */}
      {viewingApplications && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between border-b">
              <div>
                <CardTitle>Applications for {selectedJob?.title}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedJob?.companyName} - {applications.length} applicant(s)
                </p>
              </div>
              <Button variant="ghost" size="icon" onClick={handleCloseApplications}>
                <X className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-6">
              {isLoadingApplications ? (
                <div className="flex items-center justify-center h-40">
                  <ThreeDot color="#f97316" size="medium" text="" textColor="" />
                </div>
              ) : applications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No applications received yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {applications.map((app: any) => (
                    <Card key={app._id} className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-semibold text-gray-700">Applicant Details</p>
                          <div className="mt-2 space-y-1">
                            <p className="text-sm">
                              <span className="font-medium">Name:</span> {app.fullname}
                            </p>
                            <p className="text-sm">
                              <span className="font-medium">Email:</span> {app.email}
                            </p>
                            <p className="text-sm">
                              <span className="font-medium">Phone:</span> {app.phone}
                            </p>
                            <p className="text-sm">
                              <span className="font-medium">CGPA:</span> {app.cgpa}
                            </p>
                            <p className="text-sm">
                              <span className="font-medium">Profile:</span>{' '}
                              <a
                                href={app.profileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline"
                              >
                                View Profile
                              </a>
                            </p>
                            <p className="text-sm">
                              <span className="font-medium">Applied:</span>{' '}
                              {new Date(app.appliedDate).toLocaleDateString()}
                            </p>
                            {app.redirectUrl && (
                              <p className="text-sm">
                                <span className="font-medium">External:</span>{' '}
                                <a
                                  href={app.redirectUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline text-xs"
                                >
                                  Company Portal
                                </a>
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-700">Status</p>
                          <div className="mt-2">
                            <select
                              value={app.status}
                              onChange={(e) => handleUpdateStatus(app._id, e.target.value)}
                              className="w-full px-3 py-2 border rounded-md text-sm"
                            >
                              <option value="pending">Pending</option>
                              <option value="shortlisted">Shortlisted</option>
                              <option value="selected">Selected</option>
                              <option value="rejected">Rejected</option>
                            </select>
                            <div className="mt-2">
                              <span
                                className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                  app.status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : app.status === 'shortlisted'
                                    ? 'bg-blue-100 text-blue-800'
                                    : app.status === 'selected'
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Job Postings</CardTitle>
          <div className="flex gap-2">
            <Button onClick={() => setIsCreating(true)} className="flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              New Job
            </Button>
            <Button
              onClick={handleJobsRefresh}
              variant="outline"
              className="flex items-center gap-2 group"
            >
              <RefreshCcw className="w-4 h-4 group-hover:rotate-180 transition-all duration-300" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isCreating && (
            <div className="mb-6 p-6 border rounded-lg bg-muted/20 max-h-[80vh] overflow-y-auto">
              <h3 className="text-lg font-semibold mb-4">
                {editingId ? 'Edit Job' : 'Create New Job'}
              </h3>

              {/* Company Information */}
              <div className="mb-6">
                <h4 className="text-md font-semibold mb-3 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Company Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="companyName">Company Name *</Label>
                    <Input
                      id="companyName"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="e.g., Google, Microsoft"
                    />
                  </div>
                  <div>
                    <Label htmlFor="companyWebsite">Company Website</Label>
                    <Input
                      id="companyWebsite"
                      value={formData.companyWebsite}
                      onChange={(e) =>
                        setFormData({ ...formData, companyWebsite: e.target.value })
                      }
                      placeholder="https://example.com"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="companyLinkedIn">Company LinkedIn</Label>
                    <Input
                      id="companyLinkedIn"
                      value={formData.companyLinkedIn}
                      onChange={(e) =>
                        setFormData({ ...formData, companyLinkedIn: e.target.value })
                      }
                      placeholder="https://linkedin.com/company/..."
                    />
                  </div>
                </div>
              </div>

              {/* Job Details */}
              <div className="mb-6">
                <h4 className="text-md font-semibold mb-3">Job Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="jobTitle">Job Title *</Label>
                    <Input
                      id="jobTitle"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g., Software Engineer Intern"
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g., Bangalore, Hyderabad"
                    />
                  </div>
                  <div>
                    <Label htmlFor="workMode">Work Mode</Label>
                    <select
                      id="workMode"
                      value={formData.workMode}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          workMode: e.target.value as 'Onsite' | 'Remote' | 'Hybrid',
                        })
                      }
                      className="w-full px-3 py-2 border rounded-md"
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
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      placeholder="e.g., SLP+FTE, Intern, Full-time"
                    />
                  </div>
                </div>
              </div>

              {/* Compensation */}
              <div className="mb-6">
                <h4 className="text-md font-semibold mb-3">Compensation</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="stipend">Stipend (₹)</Label>
                    <Input
                      id="stipend"
                      type="number"
                      value={formData.stipend}
                      onChange={(e) => setFormData({ ...formData, stipend: e.target.value })}
                      placeholder="e.g., 50000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="ctc">CTC</Label>
                    <Input
                      id="ctc"
                      value={formData.ctc}
                      onChange={(e) => setFormData({ ...formData, ctc: e.target.value })}
                      placeholder="e.g., 12 LPA"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bond">Bond</Label>
                    <Input
                      id="bond"
                      value={formData.bond}
                      onChange={(e) => setFormData({ ...formData, bond: e.target.value })}
                      placeholder="e.g., NA, 2 years"
                    />
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <Label htmlFor="skills">Required Skills</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    id="skills"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="e.g., React, Node.js"
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  />
                  <Button type="button" onClick={addSkill} variant="outline">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="hover:text-primary/70"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <Label htmlFor="description">Job Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detailed job description..."
                  rows={4}
                />
              </div>

              {/* Eligibility Criteria */}
              <div className="mb-6">
                <h4 className="text-md font-semibold mb-3">Eligibility Criteria</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <Label htmlFor="eligibilityBatch">Batch Year</Label>
                    <Input
                      id="eligibilityBatch"
                      type="number"
                      value={formData.eligibilityBatch}
                      onChange={(e) =>
                        setFormData({ ...formData, eligibilityBatch: e.target.value })
                      }
                      placeholder="e.g., 2026"
                    />
                  </div>
                  <div>
                    <Label htmlFor="eligibilityCgpa">Minimum CGPA</Label>
                    <Input
                      id="eligibilityCgpa"
                      type="number"
                      step="0.01"
                      value={formData.eligibilityCgpa}
                      onChange={(e) =>
                        setFormData({ ...formData, eligibilityCgpa: e.target.value })
                      }
                      placeholder="e.g., 7.5"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 pb-2">
                      <input
                        type="checkbox"
                        checked={formData.eligibilityBacklogAllowed}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            eligibilityBacklogAllowed: e.target.checked,
                          })
                        }
                        className="w-4 h-4"
                      />
                      <span className="text-sm">Backlogs Allowed</span>
                    </label>
                  </div>
                </div>
                <div>
                  <Label htmlFor="branches">Eligible Branches</Label>
                  <div className="flex gap-2 mb-2">
                    <Input
                      id="branches"
                      value={branchInput}
                      onChange={(e) => setBranchInput(e.target.value)}
                      placeholder="e.g., CSE, ECE, EEE"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addBranch())}
                    />
                    <Button type="button" onClick={addBranch} variant="outline">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.eligibilityBranches.map((branch, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                      >
                        {branch}
                        <button
                          type="button"
                          onClick={() => removeBranch(branch)}
                          className="hover:text-blue-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Selection Process */}
              <div className="mb-6">
                <Label htmlFor="selectionProcess">Selection Process</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    id="selectionProcess"
                    value={processInput}
                    onChange={(e) => setProcessInput(e.target.value)}
                    placeholder="e.g., Resume Shortlist, Online Test"
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addProcess())}
                  />
                  <Button type="button" onClick={addProcess} variant="outline">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.selectionProcess.map((process, index) => (
                    <span
                      key={index}
                      className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    >
                      {process}
                      <button
                        type="button"
                        onClick={() => removeProcess(process)}
                        className="hover:text-green-500"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Registration Details */}
              <div className="mb-6">
                <h4 className="text-md font-semibold mb-3 flex items-center gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Registration Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="registrationDeadline">Registration Deadline</Label>
                    <Input
                      id="registrationDeadline"
                      type="date"
                      value={formData.registrationDeadline}
                      onChange={(e) =>
                        setFormData({ ...formData, registrationDeadline: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="registrationLink">External Application Link</Label>
                    <Input
                      id="registrationLink"
                      value={formData.registrationLink}
                      onChange={(e) =>
                        setFormData({ ...formData, registrationLink: e.target.value })
                      }
                      placeholder="https://company.com/apply"
                    />
                  </div>
                </div>
                {formData.registrationLink && (
                  <p className="text-xs text-muted-foreground mt-2">
                    💡 Users will be redirected to this link after submitting their application
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button onClick={handleSave} className="flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Job
                </Button>
                <Button onClick={handleCancel} variant="outline" className="flex items-center gap-2">
                  <X className="w-4 h-4" />
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {!jobs.length && !isLoadingJobs ? (
            <div className="text-center py-6 text-muted-foreground">No jobs available</div>
          ) : !jobs.length && isLoadingJobs ? (
            <div className="w-full flex items-center justify-center h-[7rem]">
              <ThreeDot color="#f97316" size="medium" text="" textColor="" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Work Mode</TableHead>
                    <TableHead>Applications</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobs.map((job) => (
                    <TableRow key={job._id}>
                      <TableCell className="font-medium">{job.companyName}</TableCell>
                      <TableCell>{job.title}</TableCell>
                      <TableCell>{job.location}</TableCell>
                      <TableCell>{job.type}</TableCell>
                      <TableCell>
                        <span className="text-xs bg-muted px-2 py-1 rounded">
                          {job.workMode}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex items-center gap-2"
                          onClick={() => handleViewApplications(job)}
                        >
                          <Users className="w-4 h-4" />
                          {job.noOfApplications || 0}
                        </Button>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleToggleStatus(job._id, job.status)}
                          className="flex items-center gap-2"
                        >
                          {job.status === 'active' ? (
                            <>
                              <ToggleRight className="w-4 h-4 text-green-600" />
                              Active
                            </>
                          ) : (
                            <>
                              <ToggleLeft className="w-4 h-4 text-gray-400" />
                              Inactive
                            </>
                          )}
                        </Button>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(job)}>
                            <Edit3 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(job._id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {totalJobPages > 1 && (
            <div className="w-full flex justify-center py-[1rem] gap-[0.25rem] items-center rounded-[0.5rem]">
              <button
                onClick={() => setJobPage(jobPage - 1)}
                disabled={jobPage === 1}
                className="flex items-center justify-center px-[0.75rem] py-[0.25rem] text-[0.875rem] bg-muted text-foreground rounded-[0.25rem] hover:bg-muted/80 disabled:opacity-50"
              >
                <ArrowLeft className="w-4 h-4 mr-1" /> Previous
              </button>
              {renderJobPagination()}
              <button
                onClick={() => setJobPage(jobPage + 1)}
                disabled={jobPage === totalJobPages}
                className="flex items-center justify-center px-[0.75rem] py-[0.25rem] text-[0.875rem] bg-muted text-foreground rounded-[0.25rem] hover:bg-muted/80 disabled:opacity-50"
              >
                Next <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminJobManagement;
