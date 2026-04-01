import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function Settings() {
  const [openSection, setOpenSection] = useState(null);

  const settingsItems = [
    'Email',
    'Apply Experience',
    'Company Information',
    'Employee Referral Configuration',
    'Partner Management',
    'Integration',
    'Outlook Configurations',
    'SEO',
    'Job Settings',
    'Offer Template',
    'Document Settings',
    'Department Settings',
    'Job Distribution',
    'FB Tab Settings',
    'Manage Users',
    'Candidate Email Update'
  ];

  const toggleSection = (section) => {
    if (openSection === section) {
      setOpenSection(null);
    } else {
      setOpenSection(section);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-slate-200 bg-slate-50">
        <h1 className="text-xl font-bold text-slate-800">Settings</h1>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex flex-col max-w-5xl mx-auto">
          {settingsItems.map((item, i) => (
            <div key={i} className="border-b border-slate-200 last:border-b-0">
              <button 
                onClick={() => toggleSection(item)}
                className="w-full py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <span className="text-lg text-slate-700">{item}</span>
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  {openSection === item ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>
              
              {openSection === item && item === 'Manage Users' && (
                <div className="py-6">
                  <div className="flex items-center gap-4 flex-wrap">
                    <input 
                      type="text" 
                      placeholder="Enter Employee Name/Email" 
                      className="border border-slate-300 rounded px-4 py-2 w-80 outline-none focus:border-blue-500"
                    />
                    <button className="bg-blue-50 text-blue-700 border border-blue-200 px-6 py-2 rounded font-medium hover:bg-blue-100 transition-colors">
                      Search
                    </button>
                    <button className="bg-blue-50 text-blue-700 border border-blue-200 px-6 py-2 rounded font-medium hover:bg-blue-100 transition-colors">
                      Add New User
                    </button>
                    <button className="bg-blue-50 text-blue-700 border border-blue-200 px-6 py-2 rounded font-medium hover:bg-blue-100 transition-colors">
                      Download User List
                    </button>
                    <button className="bg-blue-50 text-blue-700 border border-blue-200 px-6 py-2 rounded font-medium hover:bg-blue-100 transition-colors">
                      Download Audit Logs
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          
          <div className="flex gap-4 mt-8 pt-6 border-t border-slate-200">
            <button className="bg-blue-600 text-white px-8 py-2 rounded font-medium hover:bg-blue-700 transition-colors">
              Save
            </button>
            <button className="bg-slate-100 text-slate-700 px-8 py-2 rounded font-medium hover:bg-slate-200 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
