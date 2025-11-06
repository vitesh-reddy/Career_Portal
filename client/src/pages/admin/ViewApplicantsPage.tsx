import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJob } from '@contexts/JobContext';
import { Button } from '@components/ui/button';
import { Card } from '@components/ui/card';
import toast from 'react-hot-toast';
import axiosInstance from '@api/axiosInstance';

const ViewApplicantsPage: React.FC = () => {
  const navigate = useNavigate();
  const { jobId } = useParams<{ jobId: string }>();
  const { applications, hasMoreApplications, isLoadingApplications, fetchApplications, updateApplicationStatus } = useJob();
  
  const [job, setJob] = useState<any>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (jobId) {
      const fetchJobAndApplications = async () => {
        try {
          setLoading(true);
          // Fetch job details
          const jobResponse = await axiosInstance.get(`/admin/jobs/${jobId}`);
          if (jobResponse.data.success) {
            setJob(jobResponse.data.data.job);
          }
          // Fetch applications
          await fetchApplications(jobId, page);
        } catch (error: any) {
          toast.error('Failed to fetch applicants');
          navigate('/admin/jobs');
        } finally {
          setLoading(false);
        }
      };
      fetchJobAndApplications();
    }
  }, [jobId, page, fetchApplications, navigate]);

  const handleStatusChange = async (applicationId: string, newStatus: string) => {
    try {
      await updateApplicationStatus(applicationId, newStatus);
      toast.success('Application status updated successfully');
    } catch (error: any) {
      console.error('Error updating status:', error);
      toast.error(error.response?.data?.message || 'Failed to update application status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'shortlisted':
        return 'bg-blue-100 text-blue-800';
      case 'selected':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto py-16 px-4">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
          <p className="text-gray-600 text-lg">Loading applicants...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <Button variant="ghost" onClick={() => navigate('/admin/jobs')} className="mb-6 hover:bg-gray-100">
        <i className="fas fa-arrow-left mr-2"></i>
        Back to Jobs
      </Button>

      {/* Job Info Header */}
      {job && (
        <Card className="p-6 mb-6 shadow-md border-l-4 border-l-blue-600">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <i className="fas fa-briefcase text-2xl text-blue-600"></i>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-800">{job.title}</h1>
              <p className="text-gray-600 mt-1 flex items-center gap-1">
                <i className="fas fa-building text-sm text-gray-400"></i>
                {job.companyName}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                  <i className="fas fa-map-marker-alt"></i>
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
                  <i className="fas fa-laptop-house"></i>
                  {job.workMode || 'Onsite'}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                  <i className="fas fa-users"></i>
                  {job.noOfApplications || 0} {job.noOfApplications === 1 ? 'Application' : 'Applications'}
                </span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Applicants List */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <i className="fas fa-user-friends text-xl text-blue-600"></i>
          <h2 className="text-xl font-semibold text-gray-800">Applicants ({applications.length})</h2>
        </div>

        {isLoadingApplications ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
            <p className="text-gray-600 text-lg">Loading applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <Card className="p-12 text-center bg-gradient-to-br from-gray-50 to-white shadow-sm">
            <i className="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Applications Yet</h3>
            <p className="text-gray-500">No applications have been received for this job posting</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <Card key={app._id} className="p-6 hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-green-500">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  {/* Applicant Info */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <i className="fas fa-user text-blue-600"></i>
                        {app.fullname}
                      </h3>
                      <div className="flex flex-wrap gap-4 mt-3 text-sm">
                        <span className="flex items-center gap-2 text-gray-600">
                          <i className="fas fa-envelope text-blue-500"></i>
                          <span className="font-medium">{app.email}</span>
                        </span>
                        {app.phone && (
                          <span className="flex items-center gap-2 text-gray-600">
                            <i className="fas fa-phone text-green-500"></i>
                            <span className="font-medium">{app.phone}</span>
                          </span>
                        )}
                        {app.cgpa && (
                          <span className="flex items-center gap-2 text-gray-600">
                            <i className="fas fa-graduation-cap text-purple-500"></i>
                            <span className="font-medium">CGPA: {app.cgpa}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-2">
                      {app.profileUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(app.profileUrl, '_blank')}
                          className="shadow-sm hover:bg-blue-50"
                        >
                          <i className="fas fa-external-link-alt mr-2 text-xs"></i>
                          View Profile
                        </Button>
                      )}
                      {app.redirectUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(app.redirectUrl, '_blank')}
                          className="shadow-sm hover:bg-purple-50"
                        >
                          <i className="fas fa-link mr-2 text-xs"></i>
                          Company Application
                        </Button>
                      )}
                    </div>

                    {/* Application Date */}
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <i className="fas fa-calendar-alt"></i>
                      Applied on: {new Date(app.appliedDate).toLocaleString('en-IN', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </p>
                  </div>

                  {/* Status Management */}
                  <div className="lg:text-right space-y-2">
                    <div>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </span>
                    </div>
                    <div>
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app._id, e.target.value)}
                        className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="pending">Pending</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="selected">Selected</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {applications.length > 0 && (
          <div className="flex justify-center items-center gap-4 pt-4 bg-white p-4 rounded-lg shadow-sm">
            <Button
              variant="outline"
              onClick={() => setPage((p: number) => Math.max(1, p - 1))}
              disabled={page === 1 || isLoadingApplications}
              className="shadow-sm"
            >
              <i className="fas fa-chevron-left mr-2"></i>
              Previous
            </Button>
            <span className="px-3 py-1 bg-blue-50 rounded text-sm text-blue-700 font-medium">
              Page {page}
            </span>
            <Button
              variant="outline"
              onClick={() => setPage((p: number) => p + 1)}
              disabled={!hasMoreApplications || isLoadingApplications}
              className="shadow-sm"
            >
              Next
              <i className="fas fa-chevron-right ml-2"></i>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewApplicantsPage;
