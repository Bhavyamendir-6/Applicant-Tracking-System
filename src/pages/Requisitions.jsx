import React, { useState } from 'react';
import { Search, MapPin, Filter, X, Calendar, ChevronDown, CheckCircle2, MoreHorizontal } from 'lucide-react';

const requisitionsData = [
  { id: 'Req#10082', title: 'BI Analyst', location: 'Gurugram, Haryana, India', status: 'Approved', dept: 'Backend', date: '09-Jan-2026', hiringManager: 'gaurav.gupta', applies: 8, shortlists: 7, offers: 0, joined: 0 },
  { id: 'Req#10081', title: 'Hubspot Specialist', location: 'Gurgaon, Haryana, India', status: 'Approved', dept: 'Backend', date: '09-Jan-2026', hiringManager: 'gaurav.gupta', applies: 8, shortlists: 8, offers: 0, joined: 0 },
  { id: 'Req#10080', title: 'CRM Business Analyst', location: 'Gurgaon, Haryana, India', status: 'Approved', dept: 'Backend', date: '07-Jan-2026', hiringManager: 'gaurav.gupta', applies: 18, shortlists: 12, offers: 0, joined: 0 },
  { id: 'Req#10079', title: 'Data Analyst', location: 'Noida, Uttar Pradesh, India', status: 'Approved', dept: 'Backend', date: '08-Dec-2025', hiringManager: 'rupinder.monga', applies: 28, shortlists: 28, offers: 0, joined: 0 },
  { id: 'Req#10078', title: 'Delivery Manager', location: 'Noida, Uttar Pradesh, India', status: 'Approved', dept: 'Backend', date: '08-Dec-2025', hiringManager: 'rupinder.monga', applies: 5, shortlists: 4, offers: 0, joined: 0 },
  { id: 'Req#10077', title: 'Prompt Engineer', location: 'Gurgaon, Haryana, India', status: 'Approved', dept: 'Backend', date: '08-Dec-2025', hiringManager: 'paramdeep', applies: 0, shortlists: 0, offers: 0, joined: 0 },
  { id: 'Req#10076', title: 'Product Analytics...', location: 'Gurgaon, Haryana, India', status: 'Approved', dept: 'Content Writing and...', date: '03-Dec-2025', hiringManager: 'avinav.goel', applies: 0, shortlists: 0, offers: 0, joined: 0 },
];

export default function Requisitions() {
  const [activeTab, setActiveTab] = useState('My Requisitions');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [generatedJd, setGeneratedJd] = useState('');

  const handleGenerateJd = () => {
    setIsAiGenerating(true);
    setTimeout(() => {
      setGeneratedJd(`Job Title: Frontend Developer
Company Name: Shorthills AI

Job Description:
Shorthills AI is seeking a skilled Frontend Developer to join our dynamic team. The ideal candidate will be responsible for designing, developing, and optimizing user interfaces for our web applications. You will collaborate closely with designers and backend developers to create seamless and engaging user experiences. Your role will require a strong understanding of web technologies and best practices in frontend development to ensure our applications are both functional and visually appealing.

Key Responsibilities:
- Develop responsive and interactive user interfaces using HTML, CSS, and JavaScript
- Collaborate with UX/UI designers to implement design specifications
- Optimize applications for maximum speed and scalability
- Ensure the technical feasibility of UI/UX designs
- Troubleshoot and debug applications
- Stay updated with the latest industry trends and technologies to enhance our frontend development processes

Skills and Tools Required:
- Proficiency in HTML, CSS, and JavaScript
- Experience with frontend frameworks such as React, Angular, or Vue.js
- Strong understanding of responsive design and web accessibility standards
- Familiarity with version control systems, such as Git
- Knowledge of testing frameworks and tools (e.g., Jest, Mocha, Cypress)
- Ability to work collaboratively in a team environment
- Good communication skills and a passion for web development

If you are enthusiastic about building user-friendly web applications and want to be part of an innovative team, we encourage you to apply for the Frontend Developer position at Shorthills AI.`);
      setIsAiGenerating(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="bg-slate-800 text-white px-6 py-3 flex items-center justify-between shrink-0">
        <h1 className="text-lg font-medium">Manage your Requisitions</h1>
        <div className="flex items-center gap-4 text-sm">
          <span>Welcome, Mrinali</span>
          <button className="hover:text-slate-300">Account</button>
        </div>
      </div>

      <div className="p-6 flex flex-col gap-6 h-full overflow-hidden">
        <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col min-h-0">
          {/* Tabs & Create Button */}
          <div className="flex items-center justify-between px-6 border-b border-slate-200">
            <div className="flex gap-6">
              {['My Requisitions', 'All Requisitions'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors shadow-sm"
            >
              Create Requisition
            </button>
          </div>

          {/* Search */}
          <div className="p-4 border-b border-slate-200 bg-white">
            <div className="flex items-center border border-slate-300 rounded-md overflow-hidden bg-white w-96 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
              <div className="flex-1 relative">
                <input type="text" placeholder="Search Keywords" className="w-full px-3 py-2 text-sm outline-none" />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-auto flex-1">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-slate-50 text-slate-700 font-semibold sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Requisition <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Status <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Department <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Created on <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200">
                    <div className="flex items-center gap-1">Hiring Manager <Filter className="w-3 h-3 text-slate-400 cursor-pointer hover:text-slate-600" /></div>
                  </th>
                  <th className="px-4 py-3 border-b border-slate-200 text-center">Applies</th>
                  <th className="px-4 py-3 border-b border-slate-200 text-center">Shortlists</th>
                  <th className="px-4 py-3 border-b border-slate-200 text-center">Offers</th>
                  <th className="px-4 py-3 border-b border-slate-200 text-center">Joined</th>
                  <th className="px-4 py-3 border-b border-slate-200 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {requisitionsData.map((req, i) => (
                  <tr key={i} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="px-4 py-4 align-top">
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold text-slate-800 text-sm hover:text-blue-600 cursor-pointer">{req.id}, {req.title}</span>
                        <span className="flex items-center gap-1.5 text-slate-500 text-xs"><MapPin className="w-3 h-3 text-slate-400" /> {req.location}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
                        <CheckCircle2 className="w-4 h-4" />
                        {req.status}
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top text-slate-600">{req.dept}</td>
                    <td className="px-4 py-4 align-top text-slate-600">{req.date}</td>
                    <td className="px-4 py-4 align-top text-slate-600">{req.hiringManager}</td>
                    <td className="px-4 py-4 align-top text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-slate-100 text-slate-700 font-semibold">{req.applies}</span>
                    </td>
                    <td className="px-4 py-4 align-top text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-blue-50 text-blue-700 font-semibold">{req.shortlists}</span>
                    </td>
                    <td className="px-4 py-4 align-top text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-slate-100 text-slate-700 font-semibold">{req.offers}</span>
                    </td>
                    <td className="px-4 py-4 align-top text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-slate-100 text-slate-700 font-semibold">{req.joined}</span>
                    </td>
                    <td className="px-4 py-4 align-top text-center">
                      <button className="text-slate-400 hover:text-slate-600 transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create Requisition Modal (Full Screen) */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-50 animate-in fade-in duration-200">
          {/* Modal Header */}
          <div className="bg-slate-800 text-white px-6 py-3 flex items-center justify-between shrink-0">
            <h1 className="text-lg font-medium">Manage your Jobs & Applications</h1>
            <div className="flex items-center gap-4 text-sm">
              <span>Welcome, Mrinali</span>
              <button className="hover:text-slate-300">Account</button>
            </div>
          </div>
          
          <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-2 text-sm text-slate-600 shrink-0">
            <button onClick={() => setIsCreateModalOpen(false)} className="hover:text-slate-900">Requisitions</button>
            <span>/</span>
            <span className="font-semibold text-slate-900">Create Requisition</span>
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-auto p-6">
            <div className="max-w-5xl mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-8">Create Requisition</h2>
              
              <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                {/* Dep */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Dep: *</label>
                  <div className="relative">
                    <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                      <option>Technology</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Sub Vertical 2 */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Sub Vertical 2: *</label>
                  <div className="relative">
                    <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                      <option>NA</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Sub Vertical 1 */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Sub Vertical 1: *</label>
                  <div className="relative">
                    <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                      <option>Front End</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Requisition Title */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Requisition Title: *</label>
                  <input type="text" defaultValue="Frontend developer" className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                  <span className="text-xs text-slate-500">The title of requisition will be used later as job title</span>
                </div>

                {/* Requisition Description */}
                <div className="flex flex-col gap-2 col-span-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                      Requisition Description* <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px]">i</span>
                    </label>
                    <button onClick={handleGenerateJd} className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1">
                      <span className="text-lg leading-none">✨</span> Generate
                    </button>
                  </div>
                  <div className="border border-slate-300 rounded-md overflow-hidden focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
                    <div className="bg-slate-50 border-b border-slate-300 p-2 flex items-center gap-2">
                      <button className="p-1 hover:bg-slate-200 rounded font-bold">B</button>
                      <button className="p-1 hover:bg-slate-200 rounded italic">I</button>
                      <button className="p-1 hover:bg-slate-200 rounded underline">U</button>
                    </div>
                    <textarea 
                      className="w-full p-4 text-sm outline-none min-h-[200px] resize-y bg-white"
                      value={generatedJd}
                      onChange={(e) => setGeneratedJd(e.target.value)}
                      placeholder="Anything that the candidate needs to know about the Job"
                    ></textarea>
                  </div>
                </div>

                {/* Priority */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Priority: *</label>
                  <div className="relative">
                    <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                      <option>High</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Type of Employment */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Type of Employment: *</label>
                  <div className="relative">
                    <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                      <option>Permanent</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Requisition Type */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Requisition Type: *</label>
                  <div className="relative">
                    <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                      <option>New</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Client's Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Client's Name: *</label>
                  <input type="text" defaultValue="PWC" className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                </div>

                {/* Location */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Location: *</label>
                  <input type="text" defaultValue="Gurgaon" className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                  <span className="text-xs text-slate-500">Can be multiple comma separated locations</span>
                </div>

                {/* Annual CTC Range */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                    Annual CTC Range: * <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px]">i</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative w-24">
                      <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-slate-50">
                        <option>INR</option>
                      </select>
                      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                    <input type="text" defaultValue="10,00,000" className="flex-1 border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                    <span className="text-slate-500 text-sm px-2">to</span>
                    <input type="text" defaultValue="20,00,000" className="flex-1 border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                  </div>
                </div>

                {/* Years of Experience */}
                <div className="flex flex-col gap-2 col-start-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                    Years of Experience: * <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px]">i</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input type="text" defaultValue="4" className="flex-1 border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-center" />
                    <span className="text-slate-500 text-sm px-2">to</span>
                    <input type="text" defaultValue="6" className="flex-1 border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-center" />
                    <span className="text-slate-500 text-sm pl-2">Years</span>
                  </div>
                </div>

                {/* Designation */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Designation: *</label>
                  <input type="text" defaultValue="SSE" className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                </div>

                {/* Open Positions */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Open Positions: *</label>
                  <input type="text" defaultValue="1" className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                  <span className="text-xs text-slate-500">No of positions required</span>
                </div>

                {/* Expected Start Date */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Expected Start Date: *</label>
                  <div className="relative">
                    <input type="text" defaultValue="18-Feb-2026" className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Mandatory Skills */}
                <div className="flex flex-col gap-2 col-span-2">
                  <label className="text-sm font-medium text-slate-700">Mandatory Skills: *</label>
                  <div className="border border-slate-300 rounded-md p-2 min-h-[100px] focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all bg-white">
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm flex items-center gap-1 border border-blue-100">Frontend Web Developer <X className="w-3 h-3 cursor-pointer" /></span>
                      <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm flex items-center gap-1 border border-blue-100">Javascript <X className="w-3 h-3 cursor-pointer" /></span>
                      <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm flex items-center gap-1 border border-blue-100">React.js <X className="w-3 h-3 cursor-pointer" /></span>
                    </div>
                    <input type="text" placeholder="Please add at least 3 comma separated mandatory skills." className="w-full outline-none text-sm" />
                  </div>
                </div>

                {/* Hiring Manager */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Hiring Manager: *</label>
                  <input type="text" defaultValue="paramdeep@shorthills.ai" className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-blue-50/50" />
                </div>

                {/* Project Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Project Name: *</label>
                  <input type="text" defaultValue="PWC" className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                </div>

                {/* Qualifications */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700">Qualifications: *</label>
                  <input type="text" defaultValue="Btech" className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                </div>

                {/* Level 1 Approval */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                    Level 1 Approval: * <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px]">i</span>
                  </label>
                  <div className="relative">
                    <select className="w-full border border-slate-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                      <option>paramdeep@shorthillstech.com</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

              </div>

              <div className="flex items-center justify-end gap-4 mt-12 pt-6 border-t border-slate-200">
                <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-600 hover:text-slate-900 font-medium text-sm px-4 py-2">Cancel</button>
                <button onClick={() => setIsCreateModalOpen(false)} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-md text-sm font-medium transition-colors shadow-sm">Save</button>
              </div>
            </div>
          </div>

          {/* AI Generating Overlay */}
          {isAiGenerating && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
              <div className="bg-white rounded-xl shadow-xl p-8 flex flex-col items-center gap-4 animate-in zoom-in-95 duration-200">
                <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-slate-800 font-medium">Generating Requisition Description...</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
