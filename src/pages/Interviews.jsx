import React, { useState, useRef, useEffect } from 'react';
import { Download, Filter, MapPin, Phone, Mail, Briefcase, DownloadCloud } from 'lucide-react';

const interviewsData = [
  {
    id: 1,
    applicant: {
      name: 'PARAS ARORA',
      phone: '8875616691',
      email: 'parastakkar88@...',
      location: 'Gurugram',
      experience: '4 years'
    },
    jobTitle: 'Data Engineer\n(#10013)',
    interviewers: ['Satyam Jain'],
    stage: 'Evaluation Round\n1 - Tech',
    date: '13-Feb-2026\nAsia/Calcutta 06:00PM - 07:00PM'
  },
  {
    id: 2,
    applicant: {
      name: 'Shivam Garg',
      phone: '8950627527',
      email: 'shivamgarg014...',
      location: 'Gurugram',
      experience: '4 years'
    },
    jobTitle: 'Data Engineer\n(#10013)',
    interviewers: ['Satyam Jain'],
    stage: 'Evaluation Round\n1 - Tech',
    date: '13-Feb-2026\nAsia/Calcutta 03:30PM - 04:30PM'
  },
  {
    id: 3,
    applicant: {
      name: 'Manmeet Singh',
      phone: '+91-858807...',
      email: 'ianmanmeet25...',
      location: 'Delhi',
      experience: '4 years'
    },
    jobTitle: 'Security And Compliance\nLead\n(#10073)',
    interviewers: ['Amir Hasan'],
    stage: 'Evaluation Round\n1 - Tech Interview',
    date: '13-Feb-2026\nAsia/Calcutta 11:00AM - 11:30AM'
  },
  {
    id: 4,
    applicant: {
      name: 'Aaryan Sharma',
      phone: '+91-956058748...',
      email: 'aaryansharma.of...',
      location: 'Delhi',
      experience: '0 years'
    },
    jobTitle: 'BI Analyst\n(#10082)',
    interviewers: ['Gaurav Gupta'],
    stage: 'Evaluation Round\n1 - Tech Interview',
    date: '13-Feb-2026\nAsia/Calcutta 10:30AM - 11:30AM'
  }
];

export default function Interviews() {
  const [activeTab, setActiveTab] = useState('Scheduled by me');
  const [isDateFilterOpen, setIsDateFilterOpen] = useState(false);
  const filterRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsDateFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="bg-slate-800 text-white px-6 py-3 flex items-center justify-between shrink-0">
        <h1 className="text-lg font-medium">Manage your Interviews</h1>
        <div className="flex items-center gap-4 text-sm">
          <span>Welcome, Mrinali</span>
          <button className="hover:text-slate-300">Account</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-slate-200 px-6 flex gap-6 shrink-0">
        {['My Interviews', 'Scheduled by me', 'All Schedules'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-6 flex flex-col gap-6 h-full overflow-hidden">
        {/* Summary Cards */}
        <div className="flex gap-4 shrink-0 overflow-x-auto pb-2">
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-4 min-w-[200px] shadow-sm">
            <div className="bg-blue-100 text-blue-700 text-3xl font-bold w-14 h-14 flex items-center justify-center rounded-md shrink-0">
              0
            </div>
            <span className="text-slate-600 text-sm font-medium leading-tight">Pending<br/>Confirmation</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-4 min-w-[200px] shadow-sm">
            <div className="bg-slate-100 text-slate-700 text-3xl font-bold w-14 h-14 flex items-center justify-center rounded-md shrink-0">
              20
            </div>
            <span className="text-slate-600 text-sm font-medium leading-tight">Upcoming<br/>Interviews</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-4 min-w-[200px] shadow-sm">
            <div className="bg-slate-100 text-slate-700 text-3xl font-bold w-14 h-14 flex items-center justify-center rounded-md shrink-0">
              16...
            </div>
            <span className="text-slate-600 text-sm font-medium leading-tight">Pending<br/>Feedback</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-4 min-w-[200px] shadow-sm">
            <div className="bg-slate-100 text-slate-700 text-3xl font-bold w-14 h-14 flex items-center justify-center rounded-md shrink-0">
              916
            </div>
            <span className="text-slate-600 text-sm font-medium leading-tight">Interviews<br/>Completed</span>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-4 min-w-[200px] shadow-sm">
            <div className="bg-slate-100 text-slate-700 text-3xl font-bold w-14 h-14 flex items-center justify-center rounded-md shrink-0">
              0
            </div>
            <span className="text-slate-600 text-sm font-medium leading-tight">Archived<br/>Interviews</span>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col min-h-0">
          <div className="overflow-auto flex-1">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-slate-50 text-slate-700 font-semibold sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Applicant <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Job Title <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Interviewers <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Stage <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200 relative">
                    <div className="flex items-center gap-1">
                      Scheduled Date 
                      <button onClick={() => setIsDateFilterOpen(!isDateFilterOpen)} className="focus:outline-none">
                        <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" />
                      </button>
                    </div>
                    {isDateFilterOpen && (
                      <div ref={filterRef} className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg p-4 z-50 w-64">
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-slate-600 w-8">From</span>
                            <button className="flex-1 border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-50 text-left">Click to Set Date</button>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-slate-600 w-8">To</span>
                            <button className="flex-1 border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-50 text-left">Click to Set Date</button>
                          </div>
                        </div>
                      </div>
                    )}
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {interviewsData.map((item) => (
                  <tr key={item.id} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="px-4 py-4 align-top">
                      <div className="flex items-start gap-3">
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-800 text-sm hover:text-blue-600 cursor-pointer uppercase">{item.applicant.name}</span>
                            <DownloadCloud className="w-4 h-4 text-blue-500 cursor-pointer" />
                          </div>
                          <div className="flex flex-col gap-1 text-slate-500 text-xs">
                            <span className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-slate-400" /> {item.applicant.phone}</span>
                            <span className="flex items-center gap-1.5"><Mail className="w-3 h-3 text-slate-400" /> {item.applicant.email}</span>
                            <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-slate-400" /> {item.applicant.location}</span>
                            <span className="flex items-center gap-1.5"><Briefcase className="w-3 h-3 text-slate-400" /> {item.applicant.experience}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <span className="text-slate-700 text-sm whitespace-pre-line leading-relaxed block">{item.jobTitle}</span>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <div className="flex flex-col gap-1">
                        {item.interviewers.map((interviewer, idx) => (
                          <span key={idx} className="text-slate-700 text-sm">{interviewer}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <span className="text-slate-700 text-sm whitespace-pre-line leading-relaxed block">{item.stage}</span>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <span className="text-slate-600 text-sm whitespace-pre-line leading-relaxed block">{item.date}</span>
                    </td>
                    <td className="px-4 py-4 align-top text-center">
                      <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors shadow-sm whitespace-nowrap">
                        View Feedback
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
