import React, { useState } from 'react';
import { Search, MapPin, Clock, Eye, Mail, UserPlus, Users, ChevronDown, ChevronUp, Network, User, X, Filter, Phone, Calendar, FileText, CheckSquare } from 'lucide-react';

function FilterAccordion({ title, options, moreCount, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden mb-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors"
      >
        <span className="font-semibold text-slate-800 text-sm">{title}</span>
        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
      </button>
      {isOpen && (
        <div className="px-4 pb-4 flex flex-col gap-3">
          {options.map((opt, j) => (
            <label key={j} className="flex items-start gap-3 text-sm text-slate-600 cursor-pointer group">
              <div className="relative flex items-center justify-center mt-0.5 shrink-0">
                <input 
                  type="checkbox" 
                  className="peer appearance-none w-4 h-4 border border-slate-300 rounded bg-white checked:bg-blue-600 checked:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer" 
                />
                <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="flex-1 leading-tight group-hover:text-slate-900 transition-colors">{opt}</span>
            </label>
          ))}
          {moreCount > 0 && (
            <button className="text-slate-500 font-medium text-xs text-left mt-1 hover:text-slate-800 transition-colors">
              [+{moreCount} More]
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function Jobs() {
  const [activeTab, setActiveTab] = useState('My Jobs');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [viewingJobDetails, setViewingJobDetails] = useState(null);
  const [applicantTab, setApplicantTab] = useState('Applies');
  
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isAddProfileModalOpen, setIsAddProfileModalOpen] = useState(false);
  const [isScheduleInterviewModalOpen, setIsScheduleInterviewModalOpen] = useState(false);
  const [isAddNoteModalOpen, setIsAddNoteModalOpen] = useState(false);

  const handleJobClick = (job, tab = 'Applies') => {
    setViewingJobDetails(job);
    setApplicantTab(tab);
  };

  const myJobs = [
    { id: '#10082', title: 'BI Analyst', location: 'Gurugram, Haryana, India', date: '09-Jan-2026', applies: 8, shortlists: 7, offers: 0, joined: 0 },
    { id: '#10081', title: 'Hubspot specialist', location: 'Gurugram, Haryana, India', date: '09-Jan-2026', applies: 8, shortlists: 8, offers: 0, joined: 0 },
    { id: '#10080', title: 'CRM Business Analyst', location: 'Gurugram, Haryana, India', date: '07-Jan-2026', applies: 18, shortlists: 12, offers: 0, joined: 0 },
    { id: '#10079', title: 'Data Analyst', location: 'Noida, Uttar Pradesh, India', date: '08-Dec-2025', applies: 28, shortlists: 28, offers: 0, joined: 0 },
  ];

  const allJobs = [
    ...myJobs,
    { id: '#10078', title: 'Delivery Manager', location: 'Noida, Uttar Pradesh, India', date: '08-Dec-2025', applies: 5, shortlists: 4, offers: 0, joined: 0 },
    { id: '#10077', title: 'Prompt engineer', location: 'Gurugram, Haryana, India', date: '04-Dec-2025', applies: 8, shortlists: 6, offers: 0, joined: 0 },
    { id: '#10076', title: 'Product analytics specialist', location: 'Gurugram, Haryana, India', date: '04-Dec-2025', applies: 12, shortlists: 5, offers: 1, joined: 0 },
  ];

  const displayJobs = activeTab === 'My Jobs' ? myJobs : allJobs;
  const jobsCount = activeTab === 'My Jobs' ? 33 : 63;

  const filters = [
    {
      name: 'Recruiter',
      options: [
        'Garima.Batra@Shorthills... [24]',
        'Mrinali@Shorthills.ai [12]',
        'Sonal.Goel@Shorthills.ai [13]',
        'Mandakini.Satpathy@Sho... [9]',
        'Nitika.Khandelwal@Shor... [7]'
      ],
      more: 4
    },
    {
      name: 'Department Name',
      options: [
        'Backend [16]',
        'Full Stack [5]',
        'All Departments [2]',
        'Front End [2]',
        'Automation [1]'
      ],
      more: 7
    },
    {
      name: 'Hiring Manager',
      options: [
        'Mandakini.Satpathy@Sho... [11]',
        'Nidhi.Meher@Shorthills... [8]',
        'Garima.Batra@Shorthills... [6]',
        'Shorthills.Admin.Prod@... [5]'
      ],
      more: 14
    },
    {
      name: 'Location',
      options: [
        'Gurugram, Haryana, India [24]',
        'Noida, Uttar Pradesh, Ind... [14]',
        'Bengaluru, Karnataka, In... [5]'
      ],
      more: 5
    }
  ];

  const openCollaborators = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const dummyCandidates = {
    'Talent Pool Find': [
      {
        id: '#10045',
        name: 'AARAV SHARMA',
        initials: 'AS',
        email: 'aarav.s@example.com',
        phone: '9876543210',
        location: 'Delhi',
        experience: '4 Years',
        skillsMatch: '88%',
        designationMatch: '92%',
        aiRecommended: true,
        actionButton: 'Move to Applies'
      }
    ],
    'Applies': [
      {
        id: '#10026',
        name: 'SHUBHAM JAISWAL',
        initials: 'SJ',
        email: 'sjai1702@gmail.com',
        phone: '9621137855',
        location: 'Noida',
        experience: '3.5 Years',
        skillsMatch: '85%',
        designationMatch: '90%',
        aiRecommended: true,
        actionButton: 'Move to Shortlist'
      }
    ],
    'Shortlists': [
      {
        id: '#10032',
        name: 'PRIYA PATEL',
        initials: 'PP',
        email: 'priya.p@example.com',
        phone: '9123456789',
        location: 'Bangalore',
        experience: '5 Years',
        skillsMatch: '95%',
        designationMatch: '98%',
        aiRecommended: true,
        actionButton: 'Move to Offers'
      }
    ],
    'Offers': [
      {
        id: '#10012',
        name: 'ROHAN GUPTA',
        initials: 'RG',
        email: 'rohan.g@example.com',
        phone: '9988776655',
        location: 'Mumbai',
        experience: '3 Years',
        skillsMatch: '90%',
        designationMatch: '85%',
        aiRecommended: false,
        actionButton: 'Move to Joined'
      }
    ],
    'Joined': [
      {
        id: '#10005',
        name: 'NEHA SINGH',
        initials: 'NS',
        email: 'neha.s@example.com',
        phone: '9876512345',
        location: 'Pune',
        experience: '6 Years',
        skillsMatch: '99%',
        designationMatch: '100%',
        aiRecommended: true,
        actionButton: null
      }
    ]
  };

  const renderCandidateCard = (candidate) => (
    <div key={candidate.id} className="flex gap-6 border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
      <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl font-bold shrink-0">
        {candidate.initials}
      </div>
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              {candidate.name} {candidate.aiRecommended && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">AI Recommended</span>}
            </h3>
            <p className="text-sm text-slate-500">Applicant ID: {candidate.id}</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsScheduleInterviewModalOpen(true)}
              className="text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded font-medium transition-colors"
            >
              Schedule Interview
            </button>
            <button 
              onClick={() => setIsAddNoteModalOpen(true)}
              className="text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded font-medium transition-colors"
            >
              Add Note
            </button>
            {candidate.actionButton && (
              <button className="text-sm bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded font-medium transition-colors">
                {candidate.actionButton}
              </button>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <span className="text-slate-500 flex items-center gap-1.5"><Mail className="w-4 h-4" /> Email</span>
            <span className="font-medium text-slate-800">{candidate.email}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-slate-500 flex items-center gap-1.5"><Phone className="w-4 h-4" /> Phone</span>
            <span className="font-medium text-slate-800">{candidate.phone}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-slate-500 flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Location</span>
            <span className="font-medium text-slate-800">{candidate.location}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-slate-500 flex items-center gap-1.5"><Clock className="w-4 h-4" /> Experience</span>
            <span className="font-medium text-slate-800">{candidate.experience}</span>
          </div>
        </div>

        <div className="flex items-center gap-6 mt-2 pt-4 border-t border-slate-100">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Skills Match</span>
            <span className="text-lg font-bold text-emerald-600">{candidate.skillsMatch}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Designation Match</span>
            <span className="text-lg font-bold text-emerald-600">{candidate.designationMatch}</span>
          </div>
          <div className="flex-1"></div>
          <button className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1.5">
            <Eye className="w-4 h-4" /> View Full Profile
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {viewingJobDetails ? (
        <div className="flex flex-col h-full relative bg-slate-50">
          <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setViewingJobDetails(null)}
              className="text-slate-500 hover:text-slate-800 transition-colors"
            >
              ← Back to Jobs
            </button>
            <h2 className="text-xl font-bold text-slate-800">
              {viewingJobDetails.title} <span className="text-slate-500 text-base font-normal">({viewingJobDetails.id})</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsUploadModalOpen(true)}
              className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm"
            >
              Upload Profiles
            </button>
            <button 
              onClick={() => setIsAddProfileModalOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              Add Profile
            </button>
          </div>
        </div>

        <div className="flex border-b border-slate-200 bg-white rounded-t-xl shadow-sm overflow-hidden">
          {['Talent Pool Find', 'Applies', 'Shortlists', 'Offers', 'Joined'].map((tab) => (
            <button
              key={tab}
              onClick={() => setApplicantTab(tab)}
              className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors text-center ${
                applicantTab === tab
                  ? 'border-blue-600 text-blue-600 bg-blue-50/30'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="text-xl font-bold">
                  {tab === 'Applies' ? viewingJobDetails.applies : tab === 'Shortlists' ? viewingJobDetails.shortlists : tab === 'Offers' ? viewingJobDetails.offers : tab === 'Joined' ? viewingJobDetails.joined : 0}
                </span>
                <span className="text-xs uppercase tracking-wider">{tab}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-white rounded-b-xl shadow-sm border border-t-0 border-slate-200">
          <div className="flex flex-col gap-6">
            {dummyCandidates[applicantTab] && dummyCandidates[applicantTab].length > 0 ? (
              dummyCandidates[applicantTab].map(candidate => renderCandidateCard(candidate))
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                <Users className="w-12 h-12 text-slate-300 mb-4" />
                <p className="text-lg font-medium">No candidates in {applicantTab} yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
      ) : (
        <div className="flex flex-col h-full relative">
          <div className="flex gap-6 mb-4 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('My Jobs')}
          className={`pb-3 border-b-2 font-semibold ${activeTab === 'My Jobs' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          My Jobs
        </button>
        <button 
          onClick={() => setActiveTab('All Jobs')}
          className={`pb-3 border-b-2 font-semibold ${activeTab === 'All Jobs' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          All Jobs
        </button>
      </div>

      <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200 mb-6 shadow-sm">
        <div className="flex items-center gap-3 flex-1">
          <Search className="w-5 h-5 text-slate-400" />
          <input type="text" placeholder="Search Keywords" className="outline-none w-full text-sm" />
        </div>
        <div className="text-sm font-medium text-slate-600 px-4 border-x border-slate-200 mx-4 italic">
          {jobsCount} Jobs Found
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-600">
          <label className="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="status" defaultChecked className="accent-blue-600" /> Open</label>
          <label className="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="status" className="accent-blue-600" /> Hidden</label>
          <label className="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="status" className="accent-blue-600" /> Closed</label>
          <label className="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="status" className="accent-blue-600" /> All</label>
        </div>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        <div className="flex-1 flex flex-col overflow-y-auto pr-2 pb-4">
          <div className="flex flex-col gap-4">
            {displayJobs.map((job, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 flex justify-between shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <button onClick={() => handleJobClick(job)} className="text-lg font-semibold text-slate-800 hover:text-blue-600 text-left transition-colors">{job.id}, {job.title}</button>
                    <div className="flex gap-1.5 text-slate-400">
                      <Network className="w-4 h-4" />
                      <User className="w-4 h-4" />
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {job.location}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {job.date}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm font-medium text-blue-600 mt-1">
                    <button onClick={() => handleJobClick(job)} className="flex items-center gap-1.5 hover:text-blue-800"><Eye className="w-4 h-4" /> View</button>
                    <button className="flex items-center gap-1.5 hover:text-blue-800"><Mail className="w-4 h-4" /> Invite Candidates</button>
                    <button onClick={() => setIsAddProfileModalOpen(true)} className="flex items-center gap-1.5 hover:text-blue-800"><UserPlus className="w-4 h-4" /> Add Profile</button>
                    <button onClick={() => openCollaborators(job)} className="flex items-center gap-1.5 hover:text-blue-800"><Users className="w-4 h-4" /> Collaborators</button>
                  </div>
                </div>
                <div className="flex gap-1 items-center">
                  {[
                    { label: 'Applies', value: job.applies },
                    { label: 'Shortlists', value: job.shortlists },
                    { label: 'Offers', value: job.offers },
                    { label: 'Joined', value: job.joined },
                  ].map((stat, idx) => (
                    <button 
                      key={idx} 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleJobClick(job, stat.label);
                      }}
                      className="flex flex-col items-center justify-center min-w-[70px] cursor-pointer hover:bg-slate-100 p-2 rounded-lg transition-colors border-none outline-none bg-transparent"
                    >
                      <span className="text-2xl font-bold text-slate-700 hover:text-blue-600">{stat.value}</span>
                      <span className="text-xs text-slate-500 font-medium">{stat.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 flex justify-center">
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-6 rounded-full transition-colors">
              More Jobs
            </button>
          </div>
        </div>
        
        <div className="w-72 shrink-0 flex flex-col overflow-y-auto pb-4 pr-1">
          <div className="flex items-center justify-between mb-4 sticky top-0 bg-slate-50 z-10 py-1">
            <div className="flex items-center gap-2 text-slate-800 font-semibold">
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </div>
            <button className="text-blue-600 text-sm font-medium hover:underline">Clear All</button>
          </div>
          <div className="flex flex-col">
            {filters.map((filter, i) => (
              <FilterAccordion 
                key={i} 
                title={filter.name} 
                options={filter.options} 
                moreCount={filter.more} 
                defaultOpen={i < 2} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )}

      {/* Collaborators Modal */}
      {isModalOpen && selectedJob && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[600px] max-w-[90vw]">
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <h3 className="font-semibold text-slate-800">
                Collaborators | {selectedJob.id}, {selectedJob.title} | {selectedJob.location}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <p className="text-sm text-slate-600 max-w-[80%]">
                  You can add existing user(s) to manage applications for this job by entering their email to the corresponding role.
                </p>
                <button className="text-blue-600 text-sm font-medium hover:underline">Edit</button>
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <span className="text-sm font-medium text-slate-700 w-24">Recruiter</span>
                <input
                  type="text"
                  defaultValue="trisha.karmakar@shorthills.ai"
                  className="flex-1 border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded text-sm font-medium transition-colors"
                >
                  Submit
                </button>
                <button 
                  onClick={() => setIsModalOpen(false)} 
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2 rounded text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Profiles Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[500px] max-w-[90vw]">
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <h3 className="font-semibold text-slate-800">Upload Profiles</h3>
              <button onClick={() => setIsUploadModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6" /> {/* Using Mail as a placeholder for upload icon */}
                </div>
                <h4 className="text-sm font-medium text-slate-800 mb-1">Click to upload or drag and drop</h4>
                <p className="text-xs text-slate-500">PDF, DOCX, or TXT (max. 10MB)</p>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button 
                  onClick={() => setIsUploadModalOpen(false)} 
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setIsUploadModalOpen(false)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
                >
                  Upload
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Profile Modal */}
      {isAddProfileModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[600px] max-w-[90vw]">
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <h3 className="font-semibold text-slate-800">Add Profile Manually</h3>
              <button onClick={() => setIsAddProfileModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">First Name *</label>
                  <input type="text" className="border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Last Name *</label>
                  <input type="text" className="border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Email *</label>
                  <input type="email" className="border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Phone</label>
                  <input type="tel" className="border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button 
                  onClick={() => setIsAddProfileModalOpen(false)} 
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setIsAddProfileModalOpen(false)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
                >
                  Save Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Interview Modal */}
      {isScheduleInterviewModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[900px] max-w-[95vw]">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50 rounded-t-lg">
              <h3 className="font-semibold text-slate-800 text-lg">Schedule Interview | ASHISH YADAV</h3>
              <button onClick={() => setIsScheduleInterviewModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-12 gap-6">
                {/* Left Column (Forms) - 7 cols */}
                <div className="col-span-12 md:col-span-7 flex flex-col gap-4">
                  
                  {/* Row 1 */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center border border-slate-200 rounded px-3 py-2 focus-within:border-blue-500 bg-white">
                      <Calendar className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <input type="date" className="w-full text-sm outline-none text-slate-700 bg-transparent" defaultValue="2026-02-17" />
                    </div>
                    <div className="flex items-center border border-slate-200 rounded px-3 py-2 focus-within:border-blue-500 bg-white">
                      <select className="w-full text-sm outline-none text-slate-700 bg-transparent">
                        <option>(UTC+05:30) Asia/Calcutta</option>
                        <option>(UTC+00:00) GMT</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center border border-slate-200 rounded px-3 py-2 focus-within:border-blue-500 bg-white">
                      <Users className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <select className="w-full text-sm outline-none text-slate-700 bg-transparent">
                        <option>Face To Face</option>
                        <option>Video Conf. (Microsoft Teams)</option>
                        <option>Phone Call</option>
                      </select>
                    </div>
                    <div className="flex items-center border border-slate-200 rounded px-3 py-2 focus-within:border-blue-500 bg-white">
                      <input type="text" placeholder="Specify The Address" className="w-full text-sm outline-none text-slate-700 bg-transparent" />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center border border-slate-200 rounded px-3 py-2 focus-within:border-blue-500 bg-white">
                      <Clock className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <select className="w-full text-sm outline-none text-slate-700 bg-transparent">
                        <option>04:30 PM</option>
                        <option>05:00 PM</option>
                      </select>
                      <span className="mx-2 text-slate-400 text-sm">to</span>
                      <select className="w-full text-sm outline-none text-slate-700 bg-transparent">
                        <option>05:30 PM</option>
                        <option>06:00 PM</option>
                      </select>
                    </div>
                    <div className="flex items-center border border-slate-200 rounded px-3 py-2 focus-within:border-blue-500 bg-white">
                      <select className="w-full text-sm outline-none text-slate-700 bg-transparent">
                        <option>Interview Type</option>
                        <option>Screening Round</option>
                        <option>Evaluation Round 1 - Tech</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4 */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center border border-slate-200 rounded px-3 py-2 focus-within:border-blue-500 bg-white">
                      <FileText className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <select className="w-full text-sm outline-none text-slate-700 bg-transparent">
                        <option>Screening Round Feedback Form</option>
                        <option>Technical Feedback Form</option>
                      </select>
                    </div>
                    <div className="flex items-center border border-slate-200 rounded px-3 py-2 focus-within:border-blue-500 bg-white">
                      <User className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <input type="email" placeholder="Interviewer Email" className="w-full text-sm outline-none text-slate-700 bg-transparent" />
                    </div>
                  </div>

                  {/* Row 5 */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center border border-slate-200 rounded px-3 py-2 focus-within:border-blue-500 bg-white">
                      <CheckSquare className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                      <select className="w-full text-sm outline-none text-slate-700 bg-transparent">
                        <option>Interview Competency</option>
                        <option>Business Data Analyst</option>
                        <option>Data Analysis</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-center">
                      <button className="text-blue-600 text-sm font-medium hover:underline">Add Interviewer</button>
                    </div>
                  </div>

                </div>

                {/* Right Column (Timeline) - 5 cols */}
                <div className="col-span-12 md:col-span-5 flex flex-col">
                  <div className="flex justify-between text-[11px] text-slate-500 font-medium mb-2 px-2">
                    <span>08:00 AM</span>
                    <span>09:00 AM</span>
                    <span>10:00 AM</span>
                    <span>11:00 AM</span>
                    <span>12:00 PM</span>
                    <span>01:00 PM</span>
                  </div>
                  <div className="relative h-12 bg-white border border-slate-200 rounded flex items-center overflow-hidden">
                    {/* Grid lines */}
                    <div className="absolute inset-0 flex justify-between">
                      <div className="w-px h-full bg-slate-200"></div>
                      <div className="w-px h-full bg-slate-200"></div>
                      <div className="w-px h-full bg-slate-200"></div>
                      <div className="w-px h-full bg-slate-200"></div>
                      <div className="w-px h-full bg-slate-200"></div>
                      <div className="w-px h-full bg-slate-200"></div>
                    </div>
                    {/* Scheduled block placeholder */}
                    <div className="absolute left-[20%] w-[15%] h-8 bg-blue-100 border border-blue-300 rounded mx-1 z-10 opacity-70"></div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-8 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between mb-6">
                  <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4" defaultChecked />
                    Send interview details to interviewer
                    <div className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-[10px] text-slate-400 ml-1">i</div>
                  </label>
                  <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4" defaultChecked />
                    Send interview details to candidate
                    <div className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-[10px] text-slate-400 ml-1">i</div>
                  </label>
                </div>
                
                <div className="flex gap-3">
                  <button 
                    onClick={() => setIsScheduleInterviewModalOpen(false)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded text-sm font-medium transition-colors"
                  >
                    Schedule
                  </button>
                  <button 
                    onClick={() => setIsScheduleInterviewModalOpen(false)} 
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-8 py-2 rounded text-sm font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Note Modal */}
      {isAddNoteModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[500px] max-w-[90vw]">
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <h3 className="font-semibold text-slate-800">Add Note</h3>
              <button onClick={() => setIsAddNoteModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-700">Note</label>
                  <textarea 
                    rows={4}
                    placeholder="Enter your note here..." 
                    className="border border-slate-200 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 resize-none"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button 
                  onClick={() => setIsAddNoteModalOpen(false)} 
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setIsAddNoteModalOpen(false)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
