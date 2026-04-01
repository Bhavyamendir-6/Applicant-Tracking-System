import React from 'react';
import MetricCard from '../components/MetricCard';
import RightPanel from '../components/RightPanel';
import { Download, ChevronDown, Maximize2 } from 'lucide-react';

export default function Dashboard({ setActiveTab }) {
  const metrics = [
    { 
      title: 'Jobs', 
      value: '0', 
      trend: 'LAST WEEK 0%', 
      trendUp: null, 
      type: 'empty', 
      data: [],
      onClick: () => setActiveTab && setActiveTab('Jobs')
    },
    { 
      title: 'Views', 
      value: '20', 
      valueColor: 'text-blue-500',
      trend: 'LAST WEEK 67%', 
      trendUp: true, 
      type: 'line', 
      data: [
        { name: '27-Jan-2026', value: 3 },
        { name: '02-Feb-2026', value: 6 },
        { name: '08-Feb-2026', value: 10 },
        { name: '13-Feb-2026', value: 1 }
      ] 
    },
    { 
      title: 'Applies', 
      value: '80', 
      trend: 'LAST WEEK 52%', 
      trendUp: false, 
      type: 'bar', 
      data: [
        { name: '2-Feb-2026', value: 42 },
        { name: '9-Feb-2026', value: 20 },
        { name: '16-Feb-2026', value: 18 }
      ],
      onClick: () => setActiveTab && setActiveTab('Jobs')
    },
    { 
      title: 'Pending', 
      value: '6', 
      trend: 'LAST WEEK 100%', 
      trendUp: true, 
      type: 'bar', 
      data: [
        { name: '2-Feb-2026', value: 2 },
        { name: '9-Feb-2026', value: 4 }
      ] 
    },
    { 
      title: 'Shortlists', 
      value: '16', 
      trend: 'LAST WEEK 13%', 
      trendUp: false, 
      type: 'bar', 
      data: [
        { name: '2-Feb-2026', value: 8 },
        { name: '9-Feb-2026', value: 5 },
        { name: '16-Feb-2026', value: 3 }
      ] 
    },
    { 
      title: 'Interviews', 
      value: '82', 
      trend: 'LAST WEEK 4%', 
      trendUp: true, 
      type: 'bar', 
      data: [
        { name: '2-Feb-2026', value: 29 },
        { name: '9-Feb-2026', value: 20 },
        { name: '16-Feb-2026', value: 33 }
      ] 
    },
    { 
      title: 'Final Selects', 
      value: '0', 
      trend: 'LAST WEEK 0%', 
      trendUp: null, 
      type: 'empty', 
      data: [] 
    },
    { 
      title: 'Offers', 
      value: '0', 
      trend: 'LAST WEEK 0%', 
      trendUp: null, 
      type: 'empty', 
      data: [] 
    },
    { 
      title: 'Joined', 
      value: '0', 
      trend: 'LAST WEEK 0%', 
      trendUp: null, 
      type: 'empty', 
      data: [] 
    },
    { 
      title: 'On Hold', 
      value: '3', 
      trend: 'LAST WEEK 100%', 
      trendUp: false, 
      type: 'bar', 
      data: [
        { name: '2-Feb-2026', value: 2 },
        { name: '16-Feb-2026', value: 1 }
      ] 
    },
    { 
      title: 'Rejects', 
      value: '11', 
      trend: 'LAST WEEK 40%', 
      trendUp: false, 
      type: 'bar', 
      data: [
        { name: '2-Feb-2026', value: 5 },
        { name: '9-Feb-2026', value: 4 },
        { name: '16-Feb-2026', value: 2 }
      ] 
    },
    { 
      title: 'Not Joined', 
      value: '0', 
      trend: 'LAST WEEK 0%', 
      trendUp: null, 
      type: 'empty', 
      data: [] 
    }
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-end items-center mb-6 gap-6">
        <div className="flex items-center gap-2">
          <button className="bg-blue-500 hover:bg-blue-600 text-white p-1.5 rounded transition-colors">
            <Maximize2 className="w-4 h-4" />
          </button>
          <div className="border-b-2 border-slate-800 pb-1 flex items-center gap-1 cursor-pointer">
            <span className="text-sm font-semibold text-slate-800">Current Month</span>
            <ChevronDown className="w-4 h-4 text-slate-800" />
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-slate-600">
          <label className="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="status" defaultChecked className="accent-blue-500" /> Open</label>
          <label className="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="status" className="accent-blue-500" /> Hidden</label>
          <label className="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="status" className="accent-blue-500" /> Closed</label>
          <label className="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="status" className="accent-blue-500" /> All</label>
        </div>
        
        <button className="bg-blue-500 hover:bg-blue-600 text-white p-1.5 rounded transition-colors">
          <Download className="w-4 h-4" />
        </button>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        <div className="flex-1 overflow-y-auto pr-2 pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-min mb-6">
            {metrics.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-slate-800 text-lg font-semibold mb-6 text-center">Recruitment Progress</h3>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium text-slate-700">All Candidates</div>
                <div className="flex-1 flex items-center">
                  <div className="bg-blue-500 h-10 flex items-center justify-center text-white font-medium text-sm" style={{ width: '95%' }}>
                    878
                  </div>
                  <div className="bg-blue-300 h-10 flex items-center justify-center text-white font-medium text-sm" style={{ width: '5%' }}>
                    14
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-32 text-sm font-medium text-slate-700">Progressed Candidates</div>
                <div className="flex-1 flex items-center">
                  <div className="bg-blue-500 h-10 flex items-center justify-center text-white font-medium text-sm" style={{ width: '99%' }}>
                    412
                  </div>
                  <div className="bg-blue-300 h-10 flex items-center justify-center text-white font-medium text-sm" style={{ width: '1%' }}>
                    1
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <RightPanel />
      </div>
    </div>
  );
}
