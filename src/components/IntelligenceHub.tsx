import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Employee } from '../types';
import { INITIAL_EMPLOYEES } from '../data';
import { 
  Search, Filter, ChevronDown, RefreshCw, X, Plus, Star, Check, 
  MapPin, UserCheck, Calendar, Briefcase, Award, TrendingUp, Sparkles, Smile, Percent, ShieldAlert
} from 'lucide-react';

interface IntelligenceHubProps {
  onNavigate: (tab: string) => void;
}

export const IntelligenceHub: React.FC<IntelligenceHubProps> = ({ onNavigate }) => {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  
  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All');
  const [perfFilter, setPerfFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Selected profile drawer/modal
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  // Strategic Hire Assessment Modal
  const [showHireModal, setShowHireModal] = useState(false);
  const [hireForm, setHireForm] = useState({ name: '', department: 'Engineering', skills: 'React, TypeScript', targetSalary: '$120,000' });
  const [hireResult, setHireResult] = useState<{ score: number; fit: string; description: string } | null>(null);
  const [isAssessing, setIsAssessing] = useState(false);

  // Handle Refreshing data
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  // Run Strategic Hire model
  const runHireAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAssessing(true);
    setHireResult(null);

    setTimeout(() => {
      const skillsCount = hireForm.skills.split(',').length;
      const computedScore = Math.min(65 + (skillsCount * 8) + (Math.random() * 8), 98);
      let fitRating = 'Highly Compatible';
      let desc = '';

      if (computedScore > 88) {
        fitRating = 'Highly Compatible (Strong Match)';
        desc = `Excellent alignment for the ${hireForm.department} cluster. Core competency is high, with low predicted training lead-time.`;
      } else if (computedScore > 75) {
        fitRating = 'Moderately Compatible';
        desc = `Solid fit with the ${hireForm.department} division. May require slight skill alignment onboarding support to match core targets.`;
      } else {
        fitRating = 'Limited Alignment';
        desc = 'Lower fit profile relative to existing strategic team assets. Potential learning curve expected.';
      }

      setHireResult({
        score: Math.round(computedScore),
        fit: fitRating,
        description: desc
      });
      setIsAssessing(false);
    }, 1500);
  };

  // Profile Simulation Adjustments (MUTABLE STATE)
  const applyRaise = (empId: string) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === empId) {
        const newVal = Math.max(emp.attritionRiskValue - 25, 5);
        const newRisk = newVal < 30 ? 'Low' : newVal < 65 ? 'Moderate' : 'High';
        const updated = {
          ...emp,
          compGap: Math.min(emp.compGap + 10, 15),
          engagementLevel: Math.min(emp.engagementLevel + 12, 100),
          attritionRiskValue: newVal,
          attritionRisk: newRisk as any,
          recent1on1s: `Applied 10% Compensation adjustments. ${emp.name} showed positive satisfaction score shifts.`
        };
        // Also keep selected employee modal in sync!
        if (selectedEmployee?.id === empId) {
          setSelectedEmployee(updated);
        }
        return updated;
      }
      return emp;
    }));
  };

  const applyPromotion = (empId: string) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === empId) {
        const newVal = Math.max(emp.attritionRiskValue - 30, 8);
        const newRisk = newVal < 30 ? 'Low' : newVal < 65 ? 'Moderate' : 'High';
        const updated = {
          ...emp,
          role: emp.role.includes('•') ? emp.role.split('•')[0] + ' (Promoted)' : emp.role + ' (Lead)',
          performanceScore: Math.min(emp.performanceScore + 0.3, 10),
          roleCriticality: Math.min(emp.roleCriticality + 0.5, 10),
          engagementLevel: Math.min(emp.engagementLevel + 15, 100),
          attritionRiskValue: newVal,
          attritionRisk: newRisk as any,
          recent1on1s: `Promoted to next technical track. Progression blocks cleared.`
        };
        if (selectedEmployee?.id === empId) {
          setSelectedEmployee(updated);
        }
        return updated;
      }
      return emp;
    }));
  };

  const assignMentor = (empId: string) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === empId) {
        const newVal = Math.max(emp.attritionRiskValue - 20, 10);
        const newRisk = newVal < 30 ? 'Low' : newVal < 65 ? 'Moderate' : 'High';
        const updated = {
          ...emp,
          engagementLevel: Math.min(emp.engagementLevel + 18, 100),
          attritionRiskValue: newVal,
          attritionRisk: newRisk as any,
          recent1on1s: `Assigned Direct VP Executive Mentor. Mentorship loops are now active.`
        };
        if (selectedEmployee?.id === empId) {
          setSelectedEmployee(updated);
        }
        return updated;
      }
      return emp;
    }));
  };

  const toggleStar = (empId: string) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === empId) {
        const updated = { ...emp, starred: !emp.starred };
        if (selectedEmployee?.id === empId) {
          setSelectedEmployee(updated);
        }
        return updated;
      }
      return emp;
    }));
  };

  // Filter implementation
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          emp.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDept = deptFilter === 'All' || emp.department === deptFilter;
    
    const matchesSkill = skillFilter === 'All' || emp.skills.includes(skillFilter);
    
    const matchesPerf = perfFilter === 'All' || 
                        (perfFilter === 'Top' && emp.performanceScore >= 9.4) || 
                        (perfFilter === 'High' && emp.performanceScore >= 8.5 && emp.performanceScore < 9.4) ||
                        (perfFilter === 'Solid' && emp.performanceScore < 8.5);

    const matchesRisk = riskFilter === 'All' || emp.attritionRisk === riskFilter;

    return matchesSearch && matchesDept && matchesSkill && matchesPerf && matchesRisk;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Top Header metrics block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Strategic Directory</span>
          <h1 className="font-display text-3xl font-black text-brand-on-surface">Intelligence Hub</h1>
        </div>
        <div className="flex items-center space-x-3 self-start md:self-auto">
          <button
            onClick={() => setShowHireModal(true)}
            className="bg-brand-primary hover:bg-brand-primary-container text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-300 shadow-md flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Strategic Hire Assessment</span>
          </button>
        </div>
      </div>

      {/* Filter and search panel */}
      <div className="bg-white border border-brand-outline-variant/40 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          {/* Search Input */}
          <div className="relative w-full lg:w-1/3">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-brand-on-surface-variant/60" />
            <input
              type="text"
              placeholder="Search by name, role, or skill tag..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-outline-variant focus:outline-none focus:border-brand-primary bg-brand-background/30 text-sm font-medium"
            />
          </div>

          {/* Core Filters */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex gap-3 w-full lg:w-auto flex-1 justify-end">
            {/* Department */}
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="px-3.5 py-3 rounded-xl border border-brand-outline-variant bg-white text-xs font-bold focus:outline-none focus:border-brand-primary text-brand-on-surface"
            >
              <option value="All">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Sales & Growth">Sales & Growth</option>
              <option value="Experience">Experience</option>
              <option value="Product">Product</option>
              <option value="Data">Data</option>
              <option value="People Operations">People Ops</option>
            </select>

            {/* Core Skill */}
            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              className="px-3.5 py-3 rounded-xl border border-brand-outline-variant bg-white text-xs font-bold focus:outline-none focus:border-brand-primary text-brand-on-surface"
            >
              <option value="All">All Core Skills</option>
              <option value="Cloud Architecture">Cloud Architecture</option>
              <option value="Machine Learning">Machine Learning</option>
              <option value="Strategic Negotiation">Strategic Negotiation</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Distributed Databases">Distributed Databases</option>
            </select>

            {/* Performance */}
            <select
              value={perfFilter}
              onChange={(e) => setPerfFilter(e.target.value)}
              className="px-3.5 py-3 rounded-xl border border-brand-outline-variant bg-white text-xs font-bold focus:outline-none focus:border-brand-primary text-brand-on-surface"
            >
              <option value="All">All Performance Levels</option>
              <option value="Top">Top Talent (9.4+)</option>
              <option value="High">High Potential (8.5+)</option>
              <option value="Solid">Solid Contributors</option>
            </select>

            {/* Expand Advanced & Reset */}
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={`px-3.5 py-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors ${showAdvanced ? 'bg-brand-secondary-container text-brand-primary border-brand-secondary/30' : 'bg-white border-brand-outline-variant text-brand-on-surface hover:bg-brand-background'}`}
            >
              <Filter className="h-3.5 w-3.5" />
              <span>Advanced</span>
            </button>

            <button
              onClick={handleRefresh}
              className="p-3 rounded-xl border border-brand-outline-variant bg-white hover:bg-brand-background transition-colors flex items-center justify-center text-brand-on-surface-variant"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin text-brand-primary' : ''}`} />
            </button>
          </div>
        </div>

        {/* Advanced Filters Drawer */}
        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-brand-outline-variant/30 pt-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase text-brand-on-surface-variant/80 mb-1">Attrition Churn Risk</label>
                  <select
                    value={riskFilter}
                    onChange={(e) => setRiskFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-brand-outline-variant rounded-lg bg-brand-background/40 text-xs font-semibold focus:outline-none"
                  >
                    <option value="All">All Risk Profiles</option>
                    <option value="Low">Low Risk</option>
                    <option value="Moderate">Moderate Risk</option>
                    <option value="High">High Risk</option>
                    <option value="Critical">Critical Risk</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-brand-on-surface-variant/80 mb-1">Total Assets Tracked</label>
                  <div className="w-full px-3 py-2 bg-brand-background/50 rounded-lg text-xs font-bold text-brand-primary flex items-center justify-between">
                    <span>Strategic Core:</span>
                    <strong>12 active profiles</strong>
                  </div>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setDeptFilter('All');
                      setSkillFilter('All');
                      setPerfFilter('All');
                      setRiskFilter('All');
                    }}
                    className="w-full py-2 bg-brand-background hover:bg-brand-outline-variant/30 text-brand-on-surface font-bold text-xs rounded-lg transition-colors border border-brand-outline-variant/50"
                  >
                    Reset All Constraints
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Grid of employees */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map((emp) => (
            <div 
              key={emp.id}
              className="bg-white border border-brand-outline-variant/40 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-0.5"
            >
              <div className="space-y-4">
                {/* Avatar, name, title */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3.5">
                    <div className="relative">
                      <img src={emp.avatar} alt={emp.name} className="h-12 w-12 rounded-xl object-cover border border-brand-outline-variant/30" />
                      {emp.verified && (
                        <span className="absolute bottom-[-2px] right-[-2px] bg-brand-primary border-2 border-white rounded-full p-0.5" title="Verified Asset">
                          <UserCheck className="h-2.5 w-2.5 text-white" />
                        </span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">{emp.department}</span>
                      <h4 className="font-display font-black text-base text-brand-on-surface leading-tight">{emp.name}</h4>
                      <p className="text-xs text-brand-on-surface-variant font-medium mt-0.5">{emp.role}</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => toggleStar(emp.id)}
                    className={`p-1.5 rounded-lg transition-colors ${emp.starred ? 'text-amber-500 bg-amber-50' : 'text-brand-on-surface-variant hover:bg-brand-background'}`}
                  >
                    <Star className="h-4 w-4 fill-current" />
                  </button>
                </div>

                {/* Key indicators */}
                <div className="grid grid-cols-3 gap-2 py-1.5 border-t border-b border-brand-outline-variant/30 text-center bg-brand-background/25 rounded-xl">
                  <div>
                    <span className="block text-[9px] uppercase font-bold text-brand-on-surface-variant">Perf Score</span>
                    <strong className="text-sm font-display font-bold text-brand-primary">{emp.performanceScore}/10</strong>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-bold text-brand-on-surface-variant">Engagement</span>
                    <strong className="text-sm font-display font-bold text-brand-primary">{emp.engagementLevel}%</strong>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase font-bold text-brand-on-surface-variant">Churn Risk</span>
                    <strong className={`text-xs font-bold ${
                      emp.attritionRisk === 'Low' ? 'text-emerald-600' :
                      emp.attritionRisk === 'Moderate' ? 'text-amber-600' : 'text-rose-600'
                    }`}>{emp.attritionRisk}</strong>
                  </div>
                </div>

                {/* Skills chips */}
                <div className="flex flex-wrap gap-1.5">
                  {emp.skills.slice(0, 3).map((skill, i) => (
                    <span key={i} className="bg-brand-secondary-container/30 text-brand-on-secondary-container border border-brand-secondary/15 px-2 py-0.5 rounded-md text-[10px] font-semibold">
                      {skill}
                    </span>
                  ))}
                  {emp.skills.length > 3 && (
                    <span className="bg-brand-background text-brand-on-surface-variant px-1.5 py-0.5 rounded-md text-[9px] font-bold">
                      +{emp.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action row */}
              <div className="flex space-x-2 pt-2 border-t border-brand-outline-variant/20">
                <button 
                  onClick={() => setSelectedEmployee(emp)}
                  className="flex-1 bg-brand-background hover:bg-brand-outline-variant/30 text-brand-on-surface text-xs font-bold py-2.5 rounded-xl transition-all"
                >
                  View Profile
                </button>
                <button 
                  onClick={() => { setSelectedEmployee(emp); }}
                  className="bg-brand-primary hover:bg-brand-primary-container text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Simulate</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center space-y-3 bg-white rounded-2xl border border-brand-outline-variant/40">
            <Filter className="h-10 w-10 text-brand-on-surface-variant/40 mx-auto" />
            <h4 className="font-display font-extrabold text-brand-on-surface">No strategic assets matched</h4>
            <p className="text-xs text-brand-on-surface-variant max-w-sm mx-auto leading-relaxed">
              We couldn't find any profiles matching your currently configured query. Try clearing your filters or search constraints.
            </p>
          </div>
        )}
      </div>

      {/* STRATEGIC HIRE ASSESSMENT DIALOG */}
      {showHireModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-on-surface/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-brand-outline-variant/30 overflow-hidden shadow-2xl relative">
            <button onClick={() => { setShowHireModal(false); setHireResult(null); }} className="absolute top-4 right-4 text-brand-on-surface hover:bg-brand-background p-1.5 rounded-lg transition-colors font-bold">
              ✕
            </button>

            <form onSubmit={runHireAssessment} className="p-8 space-y-6">
              <div className="flex items-center space-x-3 border-b border-brand-outline-variant/30 pb-4">
                <div className="p-2.5 bg-brand-secondary-container/40 text-brand-primary rounded-xl">
                  <Sparkles className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl text-brand-primary">Candidate Evaluation Model</h3>
                  <p className="text-xs text-brand-on-surface-variant">Validate market capability alignment using predictive score nodes</p>
                </div>
              </div>

              {!hireResult ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1">Candidate Name</label>
                    <input 
                      type="text" 
                      required
                      value={hireForm.name}
                      onChange={(e) => setHireForm({ ...hireForm, name: e.target.value })}
                      placeholder="e.g. Thomas Alvarez"
                      className="w-full px-3.5 py-2.5 border border-brand-outline-variant focus:outline-none focus:border-brand-primary bg-brand-background/40 rounded-xl font-medium text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1">Target Department</label>
                      <select 
                        value={hireForm.department}
                        onChange={(e) => setHireForm({ ...hireForm, department: e.target.value })}
                        className="w-full px-3 py-2.5 border border-brand-outline-variant bg-brand-background/40 rounded-xl focus:outline-none focus:border-brand-primary text-sm font-medium"
                      >
                        <option value="Engineering">Engineering</option>
                        <option value="Sales & Growth">Sales & Growth</option>
                        <option value="Experience">Experience</option>
                        <option value="Product">Product</option>
                        <option value="Data">Data</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1">Target Salary (Comp)</label>
                      <input 
                        type="text" 
                        required
                        value={hireForm.targetSalary}
                        onChange={(e) => setHireForm({ ...hireForm, targetSalary: e.target.value })}
                        placeholder="$135,000"
                        className="w-full px-3 py-2.5 border border-brand-outline-variant focus:outline-none focus:border-brand-primary bg-brand-background/40 rounded-xl font-semibold text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1">Key Core Skills (Comma Separated)</label>
                    <input 
                      type="text" 
                      required
                      value={hireForm.skills}
                      onChange={(e) => setHireForm({ ...hireForm, skills: e.target.value })}
                      placeholder="React, TypeScript, Cloud Architecture, Node.js"
                      className="w-full px-3.5 py-2.5 border border-brand-outline-variant focus:outline-none focus:border-brand-primary bg-brand-background/40 rounded-xl font-medium text-sm"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isAssessing}
                    className="w-full bg-brand-primary hover:bg-brand-primary-container text-white py-3.5 rounded-xl font-bold transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    {isAssessing ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>Running fit projection algorithms...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        <span>Run Compatibility Assessment</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center space-x-6 p-4 bg-brand-background/50 rounded-2xl border border-brand-outline-variant/30">
                    {/* SVG Circular Fit dial */}
                    <div className="relative h-20 w-20 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="40" cy="40" r="34" stroke="#e1e8e2" strokeWidth="6.5" fill="none" />
                        <circle 
                          cx="40" 
                          cy="40" 
                          r="34" 
                          stroke="#3B82F6" 
                          strokeWidth="6.5" 
                          fill="none" 
                          strokeDasharray={2 * Math.PI * 34} 
                          strokeDashoffset={(1 - hireResult.score / 100) * (2 * Math.PI * 34)}
                          strokeLinecap="round" 
                        />
                      </svg>
                      <span className="absolute text-base font-display font-black text-brand-primary">{hireResult.score}%</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-wide">COMPATIBILITY VERDICT</span>
                      <h4 className="font-display font-extrabold text-lg text-brand-primary leading-tight mt-0.5">{hireResult.fit}</h4>
                      <p className="text-xs text-brand-on-surface-variant leading-relaxed mt-1">{hireResult.description}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-800 space-y-2">
                    <strong className="font-bold flex items-center"><Check className="h-3.5 w-3.5 mr-1" /> Approved for Talent Slate</strong>
                    <p>The candidate matches <strong>{hireForm.skills.split(',').length} core skill matrices</strong>. Recommended offer range aligns comfortably with current budget parameters.</p>
                  </div>

                  <div className="flex space-x-3">
                    <button 
                      onClick={() => setHireResult(null)}
                      className="flex-1 border border-brand-outline-variant bg-white hover:bg-brand-background text-brand-on-surface py-3 rounded-xl font-bold transition-all text-sm"
                    >
                      Assess New Candidate
                    </button>
                    <button 
                      onClick={() => {
                        // Dynamically inject candidate into lists
                        const newEmp: Employee = {
                          id: `emp-${Date.now()}`,
                          name: hireForm.name,
                          role: 'Strategic Asset Candidate',
                          department: hireForm.department as any,
                          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
                          verified: true,
                          starred: false,
                          performanceScore: Math.round((hireResult.score / 10) * 10) / 10,
                          engagementLevel: 90,
                          attritionRisk: 'Low',
                          attritionRiskValue: 12,
                          tenure: '0.0 Years (New Slate)',
                          roleCriticality: 8.0,
                          compGap: 0,
                          skills: hireForm.skills.split(',').map(s => s.trim()),
                          recent1on1s: 'Pre-hiring evaluation successful.',
                          growthStatus: 'Incoming Hire pipeline'
                        };
                        setEmployees([newEmp, ...employees]);
                        setShowHireModal(false);
                        setHireResult(null);
                      }}
                      className="flex-1 bg-brand-primary hover:bg-brand-primary-container text-white py-3 rounded-xl font-bold transition-all text-sm shadow-md"
                    >
                      Add to Asset Directory
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* DETAILED EMPLOYEE PROFILE DRAWER */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-brand-on-surface/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white h-full max-w-lg w-full border-l border-brand-outline-variant/30 overflow-y-auto shadow-2xl relative p-8 space-y-6 flex flex-col justify-between">
            
            <div className="space-y-6">
              {/* Close and top handles */}
              <div className="flex items-center justify-between border-b border-brand-outline-variant/20 pb-4">
                <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Asset Inspection Profile</span>
                <button 
                  onClick={() => setSelectedEmployee(null)}
                  className="p-1.5 hover:bg-brand-background rounded-lg text-brand-on-surface transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Identity Hero */}
              <div className="flex items-center space-x-4">
                <img src={selectedEmployee.avatar} alt={selectedEmployee.name} className="h-16 w-16 rounded-2xl object-cover border border-brand-outline-variant/40" />
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h3 className="font-display font-black text-xl text-brand-on-surface">{selectedEmployee.name}</h3>
                    {selectedEmployee.verified && <span className="bg-brand-primary text-white rounded-full p-0.5"><Check className="h-2.5 w-2.5" /></span>}
                  </div>
                  <p className="text-xs text-brand-primary font-bold mt-0.5">{selectedEmployee.role} • {selectedEmployee.department}</p>
                  <p className="text-[10px] text-brand-on-surface-variant font-medium mt-1">Tenure: {selectedEmployee.tenure} | Criticality: {selectedEmployee.roleCriticality}/10</p>
                </div>
              </div>

              {/* Live Metric Progress Bars */}
              <div className="bg-brand-background/40 rounded-2xl p-5 border border-brand-outline-variant/30 space-y-3.5">
                <h4 className="text-xs font-bold uppercase text-brand-on-surface tracking-wider">Dynamic Strategic Metrics</h4>
                
                {/* Performance */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-brand-on-surface-variant">
                    <span>Performance Rating</span>
                    <strong className="text-brand-primary">{selectedEmployee.performanceScore} / 10</strong>
                  </div>
                  <div className="h-2 w-full bg-brand-background rounded-full overflow-hidden">
                    <div className="h-full bg-brand-primary" style={{ width: `${selectedEmployee.performanceScore * 10}%` }} />
                  </div>
                </div>

                {/* Engagement */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-brand-on-surface-variant">
                    <span>Engagement Index</span>
                    <strong className="text-brand-primary">{selectedEmployee.engagementLevel}%</strong>
                  </div>
                  <div className="h-2 w-full bg-brand-background rounded-full overflow-hidden">
                    <div className="h-full bg-brand-secondary" style={{ width: `${selectedEmployee.engagementLevel}%` }} />
                  </div>
                </div>

                {/* Attrition Risk Gauge */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-brand-on-surface-variant">
                    <span>Predictive Churn Risk</span>
                    <strong className={`${
                      selectedEmployee.attritionRiskValue > 65 ? 'text-rose-600' :
                      selectedEmployee.attritionRiskValue > 30 ? 'text-amber-600' : 'text-emerald-600'
                    }`}>{selectedEmployee.attritionRiskValue}% ({selectedEmployee.attritionRisk})</strong>
                  </div>
                  <div className="h-2 w-full bg-brand-background rounded-full overflow-hidden">
                    <div className={`h-full ${
                      selectedEmployee.attritionRiskValue > 65 ? 'bg-rose-500' :
                      selectedEmployee.attritionRiskValue > 30 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} style={{ width: `${selectedEmployee.attritionRiskValue}%` }} />
                  </div>
                </div>
              </div>

              {/* Comp Gap and Growth Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white border border-brand-outline-variant/30 rounded-xl text-center">
                  <span className="block text-[9px] uppercase font-black text-brand-on-surface-variant">Compensation Gap</span>
                  <strong className={`text-base font-bold font-mono block mt-1 ${selectedEmployee.compGap < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {selectedEmployee.compGap}% {selectedEmployee.compGap < 0 ? 'vs market' : 'above market'}
                  </strong>
                </div>
                <div className="p-3 bg-white border border-brand-outline-variant/30 rounded-xl text-center">
                  <span className="block text-[9px] uppercase font-black text-brand-on-surface-variant">Growth Index</span>
                  <strong className="text-xs font-bold block mt-1 text-brand-primary truncate">
                    {selectedEmployee.growthStatus}
                  </strong>
                </div>
              </div>

              {/* Skills and Recent Notes */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-brand-on-surface">Key Skill competencies</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedEmployee.skills.map((skill, idx) => (
                    <span key={idx} className="bg-brand-secondary-container/45 text-brand-on-secondary-container border border-brand-secondary/15 px-3 py-1 rounded-lg text-xs font-semibold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-brand-on-surface">Recent 1-on-1 Context Log</h4>
                <p className="text-xs bg-brand-background/50 p-4 rounded-xl border border-brand-outline-variant/20 italic text-brand-on-surface-variant leading-relaxed font-normal">
                  "{selectedEmployee.recent1on1s}"
                </p>
              </div>
            </div>

            {/* REAL-TIME STATE SIMULATOR ACTIONS PANEL */}
            <div className="border-t border-brand-outline-variant/30 pt-6 space-y-4 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Sparkles className="h-4 w-4 text-brand-primary" />
                  <span className="text-xs font-black uppercase text-brand-on-surface">Retention & Growth Simulator</span>
                </div>
                <span className="text-[10px] font-mono text-brand-on-surface-variant bg-brand-background px-2 py-0.5 rounded-full">Interactive Sandbox</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => applyRaise(selectedEmployee.id)}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-extrabold py-3 rounded-xl transition-all flex flex-col items-center justify-center space-y-1 shadow-sm"
                >
                  <Percent className="h-4 w-4" />
                  <span>Give 10% Raise</span>
                </button>
                <button
                  onClick={() => applyPromotion(selectedEmployee.id)}
                  className="bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-[10px] font-extrabold py-3 rounded-xl transition-all flex flex-col items-center justify-center space-y-1 shadow-sm"
                >
                  <Award className="h-4 w-4" />
                  <span>Promote Level</span>
                </button>
                <button
                  onClick={() => assignMentor(selectedEmployee.id)}
                  className="bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-extrabold py-3 rounded-xl transition-all flex flex-col items-center justify-center space-y-1 shadow-sm"
                >
                  <Smile className="h-4 w-4" />
                  <span>VP Mentorship</span>
                </button>
              </div>

              <button 
                onClick={() => setSelectedEmployee(null)}
                className="w-full bg-brand-primary hover:bg-brand-primary-container text-white py-3 rounded-xl font-bold transition-all text-xs text-center"
              >
                Save Simulated Profile State
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
