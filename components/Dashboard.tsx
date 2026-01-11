import React, { useEffect, useState } from 'react';
import { mockFetchProjects } from '../services/api';
import { Project } from '../types';
import { Briefcase, Calendar, Users, Activity, FolderOpen } from 'lucide-react';

const StatusBadge = ({ status }: { status: Project['status'] }) => {
  const styles = {
    ACTIVE: 'bg-green-100 text-green-700 border-green-200',
    PENDING: 'bg-amber-100 text-amber-700 border-amber-200',
    ARCHIVED: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      {status}
    </span>
  );
};

const Dashboard: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await mockFetchProjects();
        setProjects(data);
      } catch (error) {
        console.error('Failed to load projects', error);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-slate-500 font-medium">Loading Projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-bold text-slate-800">Project Overview</h1>
            <p className="text-slate-500 mt-1">Manage and track your active security audits and developments.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
            <FolderOpen size={16} />
            New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow duration-300 flex flex-col h-full"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600">
                <Briefcase size={20} />
              </div>
              <StatusBadge status={project.status} />
            </div>

            <h3 className="text-lg font-semibold text-slate-800 mb-2">{project.name}</h3>
            <p className="text-slate-600 text-sm mb-6 flex-1 leading-relaxed">{project.description}</p>

            <div className="border-t border-slate-100 pt-4 mt-auto space-y-3">
              <div className="flex items-center text-sm text-slate-500 gap-2">
                <Calendar size={16} className="text-slate-400" />
                <span>Started: {new Date(project.startDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-500">
                    <Users size={16} className="text-slate-400" />
                    <span>Team</span>
                </div>
                <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">
                            {['A', 'B', 'C'][i-1]}
                        </div>
                    ))}
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-indigo-600 font-medium mt-2 pt-2 cursor-pointer hover:underline">
                  <Activity size={16} />
                  View Activity Log
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;