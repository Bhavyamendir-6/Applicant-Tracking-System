import React from 'react';
import { Clock, CheckCircle2, XCircle, Search, ChevronDown, FolderSearch } from 'lucide-react';

export default function Approvals() {
  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white border-2 border-blue-500 rounded-xl p-6 flex justify-between items-start shadow-sm">
          <div className="flex flex-col gap-1">
            <span className="text-5xl font-bold text-blue-600">0</span>
            <span className="text-slate-600 font-medium">Pending</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <Clock className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white border-2 border-emerald-500 rounded-xl p-6 flex justify-between items-start shadow-sm">
          <div className="flex flex-col gap-1">
            <span className="text-5xl font-bold text-emerald-600">0</span>
            <span className="text-slate-600 font-medium">Approved</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-white border-2 border-rose-500 rounded-xl p-6 flex justify-between items-start shadow-sm">
          <div className="flex flex-col gap-1">
            <span className="text-5xl font-bold text-rose-600">0</span>
            <span className="text-slate-600 font-medium">Rejected</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
            <XCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 w-96">
            <Search className="w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search by Keywords" className="bg-transparent outline-none text-sm w-full" />
          </div>
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
            <span className="text-sm text-slate-600">Keywords</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
          <div className="ml-auto flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
            <span className="text-sm text-slate-600">By Freshness</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>
        
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 text-sm font-semibold text-slate-700">
          Table
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center text-slate-500 gap-4">
          <FolderSearch className="w-24 h-24 text-slate-300 stroke-[1]" />
          <p className="text-lg font-medium text-slate-800">No profiles found. Try adjusting your filters.</p>
        </div>
      </div>
    </div>
  );
}
