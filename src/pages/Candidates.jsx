import React, { useState } from 'react';
import { Search, Eye, Download, Edit, MapPin, Phone, Mail, Filter, MessageSquarePlus, X, ChevronDown, Briefcase, Calendar } from 'lucide-react';

const candidatesData = [
  {
    id: 1,
    name: 'SHUBHAM JAISWAL',
    phone: '9621137855',
    email: 'sjai1702@gmail.com',
    location: 'Noida',
    experience: '3.5 Years',
    jobTitle: 'Research\nExecutive',
    jobId: '(#10026)',
    status: 'Evaluation Round\n1 - Tech Interview\nScheduled',
    source: 'RECRUITER UPLOAD',
    subSource: '',
    date: '17-Feb-2026'
  },
  {
    id: 2,
    name: 'BRIJENDRA SINGH',
    phone: '+91-9650719860',
    email: 'brijendra.singh0...',
    location: 'South Delhi',
    experience: '7 Years',
    jobTitle: 'Security and\ncompliance lead',
    jobId: '(#10073)',
    status: 'Evaluation Round\n1 - Tech Interview\nScheduled',
    source: 'RECRUITER UPLOAD',
    subSource: '(Naukri-Job Portal-\nTrisha Karmakar)',
    date: '17-Feb-2026'
  },
  {
    id: 3,
    name: 'NEHA SURBHI',
    phone: '+91-7091976436',
    email: 'surabhi.neha1@...',
    location: 'Gurgaon',
    experience: '6.5 Years',
    jobTitle: 'CRM Business\nAnalyst',
    jobId: '(#10080)',
    status: 'Evaluation Round\n1 - Tech Interview\nScheduled',
    source: 'RECRUITER UPLOAD',
    subSource: '(Naukri-Job Portal-\nMrinali)',
    date: '17-Feb-2026'
  },
  {
    id: 4,
    name: 'Shrey Mahajan',
    phone: '8587911191',
    email: 'shreymahajan9...',
    location: 'Gurgaon',
    experience: '3.4 Years',
    jobTitle: 'CRM Business\nAnalyst',
    jobId: '(#10080)',
    status: 'Evaluation Round\n1 - Tech Interview\nScheduled',
    source: 'RECRUITER UPLOAD',
    subSource: '(Naukri-Job Portal-\nMrinali)',
    date: '17-Feb-2026'
  },
  {
    id: 5,
    name: 'Visharad Singh',
    phone: '+91-7073571941',
    email: 'visharadsingh@...',
    location: 'New Delhi',
    experience: '0.6 Years',
    jobTitle: 'Research\nExecutive',
    jobId: '(#10026)',
    status: 'Evaluation Round\n1 - Tech Interview\nScheduled',
    source: 'RECRUITER UPLOAD',
    subSource: '(Naukri-Job Portal-\nSwati aggarwal)',
    date: '17-Feb-2026'
  }
];

const filterData = {
  status: [
    { label: 'Pending', count: 2123 },
    { label: 'Rejected', count: 553 },
    { label: 'Shortlisted', count: 412 },
    { label: 'Evaluation Round 1 - Tech Interview Scheduled', count: 367 },
    { label: 'Not Selected', count: 339 },
  ],
  source: [
    { label: 'RecruiterUpload', count: 3367 },
    { label: 'Naukri', count: 761 },
    { label: 'LinkedIn', count: 607 },
    { label: 'Indeed', count: 187 },
    { label: 'CareerSite', count: 100 },
  ],
  subSource: [
    { label: 'Naukri-Job Portal-Mrinali', count: 621 },
    { label: 'Naukri-Job Portal-Garima', count: 485 },
    { label: 'Naukri-Job Portal-Trisha', count: 312 },
    { label: 'Mandakini Satpathy', count: 28 },
  ]
};

function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-2xl' }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className={`bg-white rounded-xl shadow-xl w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200`}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        {!title && (
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500 z-10 bg-white/80 backdrop-blur">
            <X className="w-5 h-5" />
          </button>
        )}
        <div className="overflow-y-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Candidates() {
  const [activeModal, setActiveModal] = useState(null); // 'move', 'view', 'note', 'edit'
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const openModal = (type, candidate) => {
    setSelectedCandidate(candidate);
    setActiveModal(type);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedCandidate(null);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="bg-slate-800 text-white px-6 py-3 flex items-center justify-between shrink-0">
        <h1 className="text-lg font-medium">Talent Pool Search</h1>
        <div className="flex items-center gap-4 text-sm">
          <span>Welcome, Mrinali</span>
          <button className="hover:text-slate-300">Account</button>
        </div>
      </div>

      <div className="flex gap-6 h-full p-6 overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          {/* Top Bar */}
          <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-white">
            <div className="flex items-center gap-4 flex-1">
              <div className="flex items-center border border-slate-300 rounded-md overflow-hidden bg-white w-96 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
                <select className="bg-slate-50 border-r border-slate-300 text-sm text-slate-600 px-3 py-2 outline-none cursor-pointer hover:bg-slate-100 transition-colors">
                  <option>Keywords</option>
                </select>
                <div className="flex-1 relative">
                  <input type="text" placeholder="Search for Keywords" className="w-full px-3 py-2 text-sm outline-none" />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <button className="text-sm font-medium text-blue-600 hover:underline text-left">Advanced Search</button>
                <span className="text-xs text-slate-500">5022 Profiles found</span>
              </div>
            </div>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-1">
              Bulk Upload
            </button>
          </div>
          
          {/* Table */}
          <div className="overflow-auto flex-1 bg-white">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-slate-50 text-slate-700 font-semibold sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer" />
                      Applicant <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" />
                    </div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Job Applied <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Status <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Source <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Last Action Date <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {candidatesData.map((c) => (
                  <tr key={c.id} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="px-4 py-4 align-top">
                      <div className="flex items-start gap-3">
                        <input type="checkbox" className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer" />
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-800 text-sm hover:text-blue-600 cursor-pointer">{c.name}</span>
                          </div>
                          <div className="flex flex-col gap-1 text-slate-500 text-xs">
                            <span className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-slate-400" /> {c.phone}</span>
                            <span className="flex items-center gap-1.5"><Mail className="w-3 h-3 text-slate-400" /> {c.email}</span>
                            <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-slate-400" /> {c.location}</span>
                            <span className="flex items-center gap-1.5"><Briefcase className="w-3 h-3 text-slate-400" /> {c.experience}</span>
                          </div>
                          <div className="flex items-center gap-3 mt-2 text-slate-400">
                            <button onClick={() => openModal('view', c)} className="hover:text-blue-600 transition-colors" title="View Resume"><Eye className="w-4 h-4" /></button>
                            <button className="hover:text-blue-600 transition-colors" title="Download Resume"><Download className="w-4 h-4" /></button>
                            <button onClick={() => openModal('note', c)} className="hover:text-blue-600 transition-colors" title="Add Note"><MessageSquarePlus className="w-4 h-4" /></button>
                            <button onClick={() => openModal('edit', c)} className="hover:text-blue-600 transition-colors" title="Edit Profile"><Edit className="w-4 h-4" /></button>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <div className="flex flex-col text-sm">
                        <span className="text-slate-700 whitespace-pre-line">{c.jobTitle}</span>
                        <span className="text-slate-500 text-xs mt-1">{c.jobId}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <span className="text-slate-700 text-sm whitespace-pre-line leading-relaxed block">{c.status}</span>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <div className="flex flex-col text-sm">
                        <span className="text-slate-700 font-medium">{c.source}</span>
                        {c.subSource && <span className="text-slate-500 text-xs whitespace-pre-line mt-1">{c.subSource}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top text-slate-600 text-sm">{c.date}</td>
                    <td className="px-4 py-4 align-top text-center">
                      <button 
                        onClick={() => openModal('move', c)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-1.5 rounded text-sm font-medium transition-colors shadow-sm"
                      >
                        Move
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar Filters */}
        <div className="w-72 shrink-0 flex flex-col gap-4 overflow-y-auto pb-4 pr-1">
          <div className="flex justify-end sticky top-0 bg-slate-50 z-10 py-1">
            <button className="text-blue-600 text-sm font-medium hover:underline">Bulk Upload</button>
          </div>
          
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-slate-800">By Experience (in Years)</h4>
            <div className="flex items-center gap-2">
              <input type="text" placeholder="Min" className="w-full border border-slate-300 rounded p-1.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-center" />
              <span className="text-slate-400 text-sm">to</span>
              <input type="text" placeholder="Max" className="w-full border border-slate-300 rounded p-1.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-center" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-slate-800">By Current Status</h4>
            <div className="flex flex-col gap-2">
              {filterData.status.map((status, i) => (
                <label key={i} className="flex items-start gap-2 text-sm text-slate-600 cursor-pointer group">
                  <input type="checkbox" className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer" />
                  <span className="flex-1 leading-tight group-hover:text-slate-900 transition-colors">{status.label}</span>
                  <span className="text-slate-400 text-xs">[{status.count}]</span>
                </label>
              ))}
              <button className="text-slate-500 text-xs text-left mt-1 hover:text-slate-800 transition-colors font-medium">
                [+38 More]
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-slate-800">By Source</h4>
            <div className="flex flex-col gap-2">
              {filterData.source.map((source, i) => (
                <label key={i} className="flex items-start gap-2 text-sm text-slate-600 cursor-pointer group">
                  <input type="checkbox" className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer" />
                  <span className="flex-1 leading-tight group-hover:text-slate-900 transition-colors">{source.label}</span>
                  <span className="text-slate-400 text-xs">[{source.count}]</span>
                </label>
              ))}
              <button className="text-slate-500 text-xs text-left mt-1 hover:text-slate-800 transition-colors font-medium">
                [+15 More]
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-4 flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-slate-800">By Sub Source</h4>
            <div className="flex flex-col gap-2">
              {filterData.subSource.map((source, i) => (
                <label key={i} className="flex items-start gap-2 text-sm text-slate-600 cursor-pointer group">
                  <input type="checkbox" className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer" />
                  <span className="flex-1 leading-tight group-hover:text-slate-900 transition-colors">{source.label}</span>
                  <span className="text-slate-400 text-xs">[{source.count}]</span>
                </label>
              ))}
              <button className="text-slate-500 text-xs text-left mt-1 hover:text-slate-800 transition-colors font-medium">
                [+44 More]
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      
      {/* Move Modal */}
      <Modal isOpen={activeModal === 'move'} onClose={closeModal} title="Move applicant to a job" maxWidth="max-w-2xl">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input type="radio" name="moveType" defaultChecked className="text-blue-600 focus:ring-blue-600" />
              Move with history
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input type="radio" name="moveType" className="text-blue-600 focus:ring-blue-600" />
              Move as fresh apply
            </label>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-700">Select job to move</label>
            <div className="relative">
              <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                <option>Select an option</option>
                <option>10082, BI Analyst, Gurugram, Haryana, India</option>
                <option>10081, Hubspot specialist, Gurgaon, Haryana, India</option>
                <option>10080, CRM Business Analyst, Gurgaon, Haryana, India</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-700">Select reason for moving the applicant</label>
            <div className="relative">
              <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                <option>Select the reason</option>
                <option>Better fit for role</option>
                <option>Candidate requested</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-slate-300 text-blue-600 focus:ring-blue-600" />
              Send notification to the candidate
            </label>
            <button className="text-blue-600 text-sm hover:underline flex items-center gap-1">
              <Eye className="w-4 h-4" /> Show Preview
            </button>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <button onClick={closeModal} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors">Move</button>
            <button onClick={closeModal} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2 rounded-md text-sm font-medium transition-colors">Cancel</button>
          </div>
        </div>
      </Modal>

      {/* View Resume Modal */}
      <Modal isOpen={activeModal === 'view'} onClose={closeModal} maxWidth="max-w-4xl">
        {selectedCandidate && (
          <div className="flex flex-col gap-8 pt-4">
            <div className="flex items-start gap-6 bg-slate-50 p-6 rounded-xl border border-slate-100">
              <img src={`https://i.pravatar.cc/150?u=${selectedCandidate.id}`} alt="" className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm" />
              <div className="flex flex-col gap-2 flex-1">
                <h2 className="text-2xl font-bold text-slate-800">{selectedCandidate.name}</h2>
                <p className="text-blue-600 font-medium">{selectedCandidate.jobTitle.replace('\n', ' ')}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 text-sm text-slate-600">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-slate-400" /> {selectedCandidate.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-slate-400" /> {selectedCandidate.phone}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-slate-400" /> {selectedCandidate.location}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-slate-400" /> 1997/02/17</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2">Profile</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Research Analyst with strong experience in B2B market research, lead generation, and data management. Skilled in sourcing and validating high-quality prospect data, supporting sales pipelines, and maintaining CRM accuracy using LinkedIn Sales Navigator, Apollo.io, ZoomInfo, Seamless.ai, Hubspot, and Lusha. Focused on delivering clean, reliable data that improves sales efficiency and decision-making.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold text-slate-800 border-b border-slate-200 pb-2 text-center">Professional Experience</h3>
              
              <div className="flex gap-6">
                <div className="w-48 shrink-0 text-sm text-slate-500 font-medium text-right pt-1">
                  2025/04 - 2025/10
                </div>
                <div className="flex flex-col gap-1 flex-1">
                  <h4 className="font-semibold text-slate-800">NextZen Minds</h4>
                  <p className="text-sm text-slate-600 font-medium">Research Analyst</p>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    I support the sales team by understanding their requirements and delivering accurate, high-quality data to maintain a strong sales pipeline. I conduct B2B research to identify high-intent leads that enable faster deal closures and improved conversion rates. I use tools like ZoomInfo, Lusha, Sales Navigator, Seamless.AI, MailChimp, Hubspot, and Apollo.io to source, validate, and enrich prospect data, ensuring the team focuses on qualified opportunities.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 mt-4">
                <div className="w-48 shrink-0 text-sm text-slate-500 font-medium text-right pt-1">
                  2024/08 - 2025/04<br/>Gurgaon, India
                </div>
                <div className="flex flex-col gap-1 flex-1">
                  <h4 className="font-semibold text-slate-800">Excelgence (Client Gartner)</h4>
                  <p className="text-sm text-slate-600 font-medium">Data Analyst</p>
                  <ul className="list-disc list-inside text-sm text-slate-600 mt-2 leading-relaxed space-y-1">
                    <li>B2B Market Research & Lead Generation - Expertise in identifying high-quality leads, industry trends, and key decision-makers. Sales Navigator, Apollo.io, Lusha, ZoomInfo, Seamless.ai.</li>
                    <li>CRM & Data Management - Proficient in handling and maintaining structured databases in Hubspot ensuring accuracy and compliance.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Note Modal */}
      <Modal isOpen={activeModal === 'note'} onClose={closeModal} title="Add Note" maxWidth="max-w-xl">
        <div className="flex flex-col gap-4">
          <textarea 
            placeholder="Enter Note" 
            className="w-full border border-slate-300 rounded-md p-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-h-[120px] resize-y"
          ></textarea>
          <div className="flex items-center gap-3 mt-2">
            <button onClick={closeModal} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors">Save</button>
            <button onClick={closeModal} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2 rounded-md text-sm font-medium transition-colors">Cancel</button>
          </div>
        </div>
      </Modal>

      {/* Edit Profile Modal */}
      <Modal isOpen={activeModal === 'edit'} onClose={closeModal} title="Edit Profile" maxWidth="max-w-4xl">
        {selectedCandidate && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">First Name *</label>
                <input type="text" defaultValue={selectedCandidate.name.split(' ')[0]} className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">Last Name *</label>
                <input type="text" defaultValue={selectedCandidate.name.split(' ')[1] || ''} className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">Email</label>
                <input type="email" defaultValue={selectedCandidate.email} className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">Phone Number *</label>
                <input type="text" defaultValue={selectedCandidate.phone} className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">Current Location *</label>
                <input type="text" defaultValue={selectedCandidate.location} className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">Preferred Location *</label>
                <input type="text" defaultValue="Gurugram" className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">Notice Period *</label>
                <div className="relative">
                  <select className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                    <option>Immediate</option>
                    <option>15 Days</option>
                    <option>30 Days</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">Gender *</label>
                <div className="relative">
                  <select className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">Total Experience (in years) *</label>
                <input type="text" defaultValue={parseFloat(selectedCandidate.experience)} className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">10th marks *</label>
                <input type="text" className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">10th Board *</label>
                <input type="text" className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">12th marks *</label>
                <input type="text" className="w-full border border-slate-300 rounded-md p-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
            </div>
            
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-100">
              <button onClick={closeModal} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors">Save Changes</button>
              <button onClick={closeModal} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2 rounded-md text-sm font-medium transition-colors">Cancel</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
