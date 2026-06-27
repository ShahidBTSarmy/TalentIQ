import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Employee, PlaybookRecommendation } from '../types';
import { INITIAL_EMPLOYEES, ATTENTION_RECOMMENDATIONS } from '../data';
import { 
  ShieldAlert, TrendingUp, DollarSign, ArrowUpCircle, Users, Check, 
  X, HelpCircle, Activity, Award, Sparkles, AlertTriangle, FileText, BarChart
} from 'lucide-react';

export const AttritionEngine: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(
    INITIAL_EMPLOYEES.filter(emp => emp.attritionRisk === 'High' || emp.attritionRisk === 'Critical' || emp.attritionRisk === 'Moderate')
  );
  
  const [selectedEmp, setSelectedEmp] = useState<Employee>(employees[0]);
  const [selectedDept, setSelectedDept] = useState<string | null>(null);

  // Modal actions states
  const [activePlaybookModal, setActivePlaybookModal] = useState<'letter' | 'budget' | 'nominate' | 'schedule' | null>(null);
  const [playbookApplied, setPlaybookApplied] = useState<{ [empId: string]: boolean }>({});
  const [isApplyingActions, setIsApplyingActions] = useState(false);

  // Filter list by selected department from heatmap
  const filteredAtRiskList = selectedDept 
    ? employees.filter(emp => emp.department === selectedDept)
    : employees;

  // Handle Action playbooks
  const handleApproveAllActions = (empId: string) => {
    setIsApplyingActions(true);
    setTimeout(() => {
      // Modify employee state globally
      setEmployees(prev => prev.map(emp => {
        if (emp.id === empId) {
          const updated = {
            ...emp,
            attritionRiskValue: 15,
            attritionRisk: 'Low' as any,
            engagementLevel: 94,
            compGap: 2,
            recent1on1s: 'Retention playbook fully executed. Base compensation adjusted +12.5%. VP Mentorship established. Risk successfully minimized.'
          };
          // Synchronize active selection
          if (selectedEmp.id === empId) {
            setSelectedEmp(updated);
          }
          return updated;
        }
        return emp;
      }));
      setPlaybookApplied({ ...playbookApplied, [empId]: true });
      setIsApplyingActions(false);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Predictive Diagnostics</span>
          <h1 className="font-display text-3xl font-black text-brand-on-surface">Attrition Engine</h1>
        </div>
        <div className="flex items-center space-x-4">
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs px-3 py-1.5 rounded-xl font-bold flex items-center space-x-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
            </span>
            <span>Exposure Index: $4.2M (Critical)</span>
          </div>
        </div>
      </div>

      {/* Grid: Heatmap + Risk Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* At-Risk Count Overview */}
        <div className="bg-white border border-brand-outline-variant/40 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black text-brand-on-surface-variant uppercase">Risk Profile Summary</span>
            <h3 className="font-display font-black text-2xl text-brand-primary mt-1">42 High-Risk Core Assets</h3>
            <p className="text-xs text-brand-on-surface-variant mt-1">Identified across 8 leadership and critical pipeline categories.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-brand-background/40 border border-brand-outline-variant/30 p-3.5 rounded-xl text-center">
              <span className="text-[9px] font-black text-brand-on-surface-variant uppercase block">Critical Nodes</span>
              <strong className="text-xl font-display font-black text-rose-600 mt-0.5 block">8 Assets</strong>
            </div>
            <div className="bg-brand-background/40 border border-brand-outline-variant/30 p-3.5 rounded-xl text-center">
              <span className="text-[9px] font-black text-brand-on-surface-variant uppercase block">Budget Required</span>
              <strong className="text-xl font-display font-black text-brand-primary mt-0.5 block">$145k</strong>
            </div>
          </div>
        </div>

        {/* Company Risk Distribution Heatmap (Bento-style Grid) */}
        <div className="lg:col-span-2 bg-white border border-brand-outline-variant/40 rounded-2xl p-5 shadow-sm space-y-4">
          <div>
            <h3 className="font-display font-extrabold text-base text-brand-on-surface">Department Risk Concentration Heatmap</h3>
            <p className="text-xs text-brand-on-surface-variant">Click segments to isolate department churn vectors</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {/* segment 1 */}
            <div 
              onClick={() => setSelectedDept(selectedDept === 'Engineering' ? null : 'Engineering')}
              className={`p-4 rounded-xl cursor-pointer transition-all border ${
                selectedDept === 'Engineering' 
                  ? 'bg-rose-50 border-rose-500 shadow-md scale-[1.02]' 
                  : 'bg-rose-50/40 border-rose-200/50 hover:bg-rose-50 hover:border-rose-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-rose-900">Engineering</span>
                <span className="bg-rose-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">18.4%</span>
              </div>
              <p className="text-[10px] text-rose-700/80 mt-2 font-medium">Critical Risk cluster</p>
            </div>

            {/* segment 2 */}
            <div 
              onClick={() => setSelectedDept(selectedDept === 'Product' ? null : 'Product')}
              className={`p-4 rounded-xl cursor-pointer transition-all border ${
                selectedDept === 'Product' 
                  ? 'bg-amber-50 border-amber-500 shadow-md scale-[1.02]' 
                  : 'bg-amber-50/40 border-amber-200/50 hover:bg-amber-50 hover:border-amber-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-amber-900">Product</span>
                <span className="bg-amber-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">9.2%</span>
              </div>
              <p className="text-[10px] text-amber-700/80 mt-2 font-medium">Moderate Cluster</p>
            </div>

            {/* segment 3 */}
            <div 
              onClick={() => setSelectedDept(selectedDept === 'Sales & Growth' ? null : 'Sales & Growth')}
              className={`p-4 rounded-xl cursor-pointer transition-all border ${
                selectedDept === 'Sales & Growth' 
                  ? 'bg-indigo-50 border-indigo-500 shadow-md scale-[1.02]' 
                  : 'bg-indigo-50/40 border-indigo-200/50 hover:bg-indigo-50 hover:border-indigo-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-indigo-900">Sales & Growth</span>
                <span className="bg-indigo-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">5.8%</span>
              </div>
              <p className="text-[10px] text-indigo-700/80 mt-2 font-medium">Low/Mod Risk</p>
            </div>

            {/* segment 4 */}
            <div 
              onClick={() => setSelectedDept(selectedDept === 'Experience' ? null : 'Experience')}
              className={`p-4 rounded-xl cursor-pointer transition-all border ${
                selectedDept === 'Experience' 
                  ? 'bg-emerald-50 border-emerald-500 shadow-md scale-[1.02]' 
                  : 'bg-emerald-50/40 border-emerald-200/50 hover:bg-emerald-50 hover:border-emerald-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-emerald-900">Experience</span>
                <span className="bg-emerald-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">2.1%</span>
              </div>
              <p className="text-[10px] text-emerald-700/80 mt-2 font-medium">Stable cluster</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Churn Workspace Splitter */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left list panel: At-risk Employees */}
        <div className="bg-white border border-brand-outline-variant/40 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-brand-outline-variant/20 pb-3">
            <div>
              <h4 className="font-display font-extrabold text-sm text-brand-on-surface">At-Risk Core Assets</h4>
              <p className="text-[10px] text-brand-on-surface-variant">Isolated for immediate evaluation</p>
            </div>
            {selectedDept && (
              <button 
                onClick={() => setSelectedDept(null)}
                className="text-[10px] font-bold text-brand-primary bg-brand-secondary-container px-2 py-0.5 rounded-full hover:underline"
              >
                Clear Heatmap
              </button>
            )}
          </div>

          <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
            {filteredAtRiskList.map((emp) => (
              <div
                key={emp.id}
                onClick={() => { setSelectedEmp(emp); }}
                className={`flex items-center justify-between p-3.5 rounded-xl cursor-pointer border transition-all ${
                  selectedEmp.id === emp.id 
                    ? 'bg-brand-background border-brand-primary shadow-md scale-[1.01]' 
                    : 'bg-white border-brand-outline-variant/30 hover:border-brand-primary/35'
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <img src={emp.avatar} alt={emp.name} className="h-10 w-10 rounded-xl object-cover" />
                  <div>
                    <strong className="block text-xs text-brand-on-surface">{emp.name}</strong>
                    <span className="block text-[10px] text-brand-on-surface-variant font-medium">{emp.role}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-xs font-black font-display ${
                    emp.attritionRiskValue > 80 ? 'text-rose-600' : 
                    emp.attritionRiskValue > 40 ? 'text-amber-600' : 'text-emerald-600'
                  }`}>
                    {emp.attritionRiskValue}% Risk
                  </span>
                  <span className="block text-[9px] text-brand-on-surface-variant font-mono uppercase mt-0.5">{emp.department}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center/Right detailed panel: selected Employee Risk profile & Playbook */}
        <div className="lg:col-span-2 bg-white border border-brand-outline-variant/40 rounded-2xl p-6 shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Header profile brief */}
            <div className="flex items-start justify-between border-b border-brand-outline-variant/20 pb-4">
              <div className="flex items-center space-x-4">
                <img src={selectedEmp.avatar} alt={selectedEmp.name} className="h-14 w-14 rounded-2xl object-cover border border-brand-outline-variant/30" />
                <div>
                  <h3 className="font-display font-black text-lg text-brand-on-surface">{selectedEmp.name}</h3>
                  <p className="text-xs text-brand-primary font-bold">{selectedEmp.role} • {selectedEmp.department}</p>
                  <p className="text-[10px] text-brand-on-surface-variant mt-1">Tenure: {selectedEmp.tenure} | Criticality index: {selectedEmp.roleCriticality}/10</p>
                </div>
              </div>

              {/* Status flag */}
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                selectedEmp.attritionRiskValue > 80 ? 'bg-rose-50 border-rose-200 text-rose-700' :
                selectedEmp.attritionRiskValue > 40 ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-emerald-50 border-emerald-200 text-emerald-700'
              }`}>
                {selectedEmp.attritionRisk} Risk Index
              </span>
            </div>

            {/* Prediction details: Gauge & weights */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-brand-background/30 rounded-2xl p-5 border border-brand-outline-variant/20">
              
              {/* Gauge */}
              <div className="md:col-span-4 flex flex-col items-center justify-center py-2 border-r border-brand-outline-variant/20">
                <div className="relative h-28 w-28 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="56" cy="56" r="48" stroke="#e1e8e2" strokeWidth="9" fill="none" />
                    <circle 
                      cx="56" 
                      cy="56" 
                      r="48" 
                      stroke={selectedEmp.attritionRiskValue > 65 ? '#ba1a1a' : selectedEmp.attritionRiskValue > 30 ? '#d97706' : '#16a34a'} 
                      strokeWidth="9" 
                      fill="none" 
                      strokeDasharray={2 * Math.PI * 48} 
                      strokeDashoffset={(1 - selectedEmp.attritionRiskValue / 100) * (2 * Math.PI * 48)}
                      strokeLinecap="round" 
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="block text-2xl font-display font-black text-brand-primary">{selectedEmp.attritionRiskValue}%</span>
                    <span className="text-[9px] uppercase font-bold text-brand-on-surface-variant">CHURN CORRELATION</span>
                  </div>
                </div>
              </div>

              {/* Weights list */}
              <div className="md:col-span-8 space-y-3.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-on-surface">AI Predictor Weight Attribution</h4>
                
                <div className="space-y-2.5 text-xs">
                  {/* weight 1 */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-brand-on-surface-variant font-semibold">
                      <span>Market Comp Disparity</span>
                      <strong>{selectedEmp.compGap < 0 ? `${Math.abs(selectedEmp.compGap)}% Deficit` : 'Aligned'}</strong>
                    </div>
                    <div className="h-1.5 w-full bg-brand-background rounded-full overflow-hidden">
                      <div className="h-full bg-rose-500" style={{ width: `${selectedEmp.compGap < 0 ? Math.abs(selectedEmp.compGap) * 4 : 5}%` }} />
                    </div>
                  </div>

                  {/* weight 2 */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-brand-on-surface-variant font-semibold">
                      <span>Recent 1on1 Engagement</span>
                      <strong>{100 - selectedEmp.engagementLevel}% Friction</strong>
                    </div>
                    <div className="h-1.5 w-full bg-brand-background rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500" style={{ width: `${100 - selectedEmp.engagementLevel}%` }} />
                    </div>
                  </div>

                  {/* weight 3 */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-brand-on-surface-variant font-semibold">
                      <span>Growth Progression Node</span>
                      <strong>{selectedEmp.growthStatus.includes('Stagnant') ? 'High Bottleneck' : 'Low Bottleneck'}</strong>
                    </div>
                    <div className="h-1.5 w-full bg-brand-background rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: selectedEmp.growthStatus.includes('Stagnant') ? '80%' : '20%' }} />
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* AI Retention Playbook */}
            <div className="space-y-4">
              <div className="flex items-center space-x-1">
                <Sparkles className="h-4.5 w-4.5 text-brand-primary" />
                <h4 className="text-xs font-black uppercase text-brand-on-surface">Tailored AI Retention Playbook recommendations</h4>
              </div>

              <div className="space-y-3.5">
                {ATTENTION_RECOMMENDATIONS.map((rec) => (
                  <div key={rec.id} className="p-4 bg-brand-background/20 border border-brand-outline-variant/30 rounded-xl flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${rec.impactColor}`}>
                          {rec.impact}
                        </span>
                        <h5 className="font-bold text-xs text-brand-on-surface">{rec.title}</h5>
                      </div>
                      <p className="text-xs text-brand-on-surface-variant leading-relaxed font-normal">{rec.description}</p>
                    </div>

                    <div className="flex flex-col gap-1.5 shrink-0">
                      <button 
                        onClick={() => {
                          if (rec.id === 'rec-1') setActivePlaybookModal('letter');
                          if (rec.id === 'rec-2') setActivePlaybookModal('nominate');
                          if (rec.id === 'rec-3') setActivePlaybookModal('schedule');
                        }}
                        className="bg-white hover:bg-brand-background text-brand-primary border border-brand-outline-variant text-[10px] font-bold px-3 py-2 rounded-lg transition-colors shadow-sm"
                      >
                        {rec.primaryAction}
                      </button>
                      {rec.secondaryAction && (
                        <button 
                          onClick={() => { if (rec.id === 'rec-1') setActivePlaybookModal('budget'); }}
                          className="text-brand-on-surface-variant hover:text-brand-primary text-[9px] font-semibold text-center hover:underline"
                        >
                          {rec.secondaryAction}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Action Row */}
          <div className="border-t border-brand-outline-variant/20 pt-6 mt-6 flex items-center justify-between">
            <div>
              <span className="block text-[10px] font-bold text-brand-on-surface-variant">TOTAL AD-HOC BUDGET ASSIGN</span>
              <strong className="text-sm font-bold text-brand-primary">$12,500 Base Correction</strong>
            </div>

            {playbookApplied[selectedEmp.id] ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-5 py-3 rounded-xl flex items-center space-x-1.5">
                <Check className="h-4 w-4" />
                <span>Playbook Actions Executed</span>
              </div>
            ) : (
              <button
                onClick={() => handleApproveAllActions(selectedEmp.id)}
                disabled={isApplyingActions}
                className="bg-brand-primary hover:bg-brand-primary-container text-white text-xs font-bold px-6 py-3.5 rounded-xl transition-all shadow-md flex items-center space-x-2"
              >
                {isApplyingActions ? (
                  <>
                    <Activity className="h-4 w-4 animate-spin" />
                    <span>Processing actions...</span>
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Execute All Playbook Recommendations</span>
                  </>
                )}
              </button>
            )}
          </div>

        </div>

      </div>

      {/* COMPACT SUB-ACTION MODAL WINDOWS FOR PLAYBOOKS */}
      <AnimatePresence>
        {activePlaybookModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-on-surface/50 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full border border-brand-outline-variant/30 p-6 shadow-2xl relative space-y-4"
            >
              <button onClick={() => setActivePlaybookModal(null)} className="absolute top-4 right-4 text-brand-on-surface hover:bg-brand-background p-1.5 rounded-lg transition-colors">
                <X className="h-4 w-4" />
              </button>

              {activePlaybookModal === 'letter' && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2.5">
                    <FileText className="h-5.5 w-5.5 text-brand-primary" />
                    <h4 className="font-display font-extrabold text-lg text-brand-primary">Draft Offer Adjustment Letter</h4>
                  </div>
                  <div className="p-4 bg-brand-background/60 border border-brand-outline-variant/20 rounded-xl space-y-2 text-xs text-brand-on-surface-variant font-mono leading-relaxed">
                    <p><strong>To:</strong> {selectedEmp.name}</p>
                    <p><strong>Subject:</strong> Strategic Compensation & Role Adjustment Offer</p>
                    <p className="border-t border-brand-outline-variant/30 pt-2 italic">
                      "We are pleased to offer a base salary adjustment of +12.5% effective next payroll cycle. In addition, you will be fast-tracked for technical governance track evaluation..."
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      setActivePlaybookModal(null);
                      alert('Offer adjustment letter generated and sent to People Operations!');
                    }}
                    className="w-full bg-brand-primary hover:bg-brand-primary-container text-white py-3 rounded-xl font-bold text-xs shadow-md"
                  >
                    Approve and Send to Candidate
                  </button>
                </div>
              )}

              {activePlaybookModal === 'budget' && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2.5">
                    <BarChart className="h-5.5 w-5.5 text-brand-primary" />
                    <h4 className="font-display font-extrabold text-lg text-brand-primary">Budget Analysis Node</h4>
                  </div>
                  <div className="p-4 bg-brand-background/40 rounded-xl space-y-3.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-brand-on-surface-variant font-medium">Department Budget:</span>
                      <span className="font-bold text-brand-on-surface">$1,450,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-on-surface-variant font-medium">Committed Allocation:</span>
                      <span className="font-bold text-brand-on-surface">$1,120,000</span>
                    </div>
                    <div className="flex justify-between border-t border-brand-outline-variant/30 pt-2">
                      <span className="text-brand-on-surface font-bold">Remaining Available Pool:</span>
                      <span className="font-black text-brand-primary">$330,000</span>
                    </div>
                    <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-lg text-[11px] font-bold">
                      ✔ Budget adjustment fits cleanly inside current departmental reserve guidelines.
                    </div>
                  </div>
                  <button onClick={() => setActivePlaybookModal(null)} className="w-full bg-brand-primary text-white py-3 rounded-xl font-bold text-xs">
                    Acknowledge
                  </button>
                </div>
              )}

              {activePlaybookModal === 'nominate' && (
                <div className="text-center space-y-4 py-2">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto border border-indigo-100 shadow-inner">
                    <Award className="h-6 w-6 animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-lg text-brand-primary">Nomination Registered</h4>
                    <p className="text-xs text-brand-on-surface-variant leading-relaxed">
                      {selectedEmp.name} has been nominated to fast-track for Next-Gen Leadership track. Review panel notified.
                    </p>
                  </div>
                  <button onClick={() => setActivePlaybookModal(null)} className="w-full bg-brand-primary text-white py-2.5 rounded-xl font-bold text-xs">
                    Dismiss
                  </button>
                </div>
              )}

              {activePlaybookModal === 'schedule' && (
                <div className="text-center space-y-4 py-2">
                  <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto border border-amber-100 shadow-inner">
                    <Users className="h-6 w-6 animate-bounce" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-lg text-brand-primary">Alignment Session Confirmed</h4>
                    <p className="text-xs text-brand-on-surface-variant leading-relaxed">
                      Auto-scheduled 30-minute monthly mentoring alignment series for {selectedEmp.name} with Chief Strategy Architect.
                    </p>
                  </div>
                  <button onClick={() => setActivePlaybookModal(null)} className="w-full bg-brand-primary text-white py-2.5 rounded-xl font-bold text-xs">
                    Acknowledge
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
