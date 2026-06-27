import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KPI, AIInsight } from '../types';
import { INITIAL_KPIS, AI_INSIGHTS } from '../data';
import { 
  Smile, Users, TrendingUp, Award, Activity, ShieldAlert, Globe, Clock,
  Sparkles, Check, ChevronRight, Play, RefreshCw, Plus, X, Server, MessageSquare, Mail, AlertTriangle
} from 'lucide-react';

interface CommandCenterProps {
  onNavigate: (tab: string) => void;
}

interface CustomRule {
  id: string;
  metric: string;
  operator: string;
  threshold: string;
  action: string;
  status: 'Active' | 'Triggered';
}

export const CommandCenter: React.FC<CommandCenterProps> = ({ onNavigate }) => {
  const [kpis, setKpis] = useState<KPI[]>(INITIAL_KPIS);
  const [chartRange, setChartRange] = useState<'6m' | 'ytd'>('6m');
  const [insights, setInsights] = useState<AIInsight[]>(AI_INSIGHTS);
  
  // Custom intelligence rules
  const [rules, setRules] = useState<CustomRule[]>([
    { id: 'rule-1', metric: 'Attrition Risk', operator: '>', threshold: '15%', action: 'Alert HR Executive Slack', status: 'Active' },
    { id: 'rule-2', metric: 'Engagement Score', operator: '<', threshold: '3.8/5', status: 'Active', action: 'Trigger 1-on-1 survey' }
  ]);
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [newRule, setNewRule] = useState({ metric: 'Attrition Risk', operator: '>', threshold: '20%', action: 'Alert HR Executive Slack' });

  // Insight modal handlers
  const [activeModal, setActiveModal] = useState<'simulation' | 'slate' | 'workflow' | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [simApplied, setSimApplied] = useState(false);
  
  // Workflow automation state
  const [workflowState, setWorkflowState] = useState<'idle' | 'running' | 'completed'>('idle');

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    const rule: CustomRule = {
      id: `rule-${Date.now()}`,
      metric: newRule.metric,
      operator: newRule.operator,
      threshold: newRule.threshold,
      action: newRule.action,
      status: 'Active'
    };
    setRules([...rules, rule]);
    setShowRuleModal(false);
  };

  const startSimulation = () => {
    setIsSimulating(true);
    setSimulationProgress(0);
    setSimApplied(false);
    const interval = setInterval(() => {
      setSimulationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSimulating(false);
          setSimApplied(true);
          // Modifies Attrition risk KPI state dynamically to show positive outcomes!
          setKpis(prevKpis => prevKpis.map(kpi => {
            if (kpi.id === 'kpi-6') { // Attrition risk
              return { ...kpi, value: 'Low', change: '-42% Risk', isNegative: false };
            }
            if (kpi.id === 'kpi-2') { // Engagement score
              return { ...kpi, value: '4.6/5', change: '+9.4%' };
            }
            return kpi;
          }));
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  const runWorkflowAutomation = () => {
    setWorkflowState('running');
    setTimeout(() => {
      setWorkflowState('completed');
      // Update hiring KPI dynamically
      setKpis(prevKpis => prevKpis.map(kpi => {
        if (kpi.id === 'kpi-8') { // Hiring Efficiency
          return { ...kpi, value: '27.8 Days', change: '-8.2 Days' };
        }
        return kpi;
      }));
    }, 2000);
  };

  // Sparkline color picker
  const getKpiIcon = (iconName: string) => {
    const props = { className: "h-5 w-5" };
    switch (iconName) {
      case 'Users': return <Users {...props} />;
      case 'Smile': return <Smile {...props} />;
      case 'TrendingUp': return <TrendingUp {...props} />;
      case 'Award': return <Award {...props} />;
      case 'Activity': return <Activity {...props} />;
      case 'ShieldAlert': return <ShieldAlert {...props} />;
      case 'Globe': return <Globe {...props} />;
      case 'Clock': return <Clock {...props} />;
      default: return <Activity {...props} />;
    }
  };

  // Dynamic charts data depending on range
  const chartPoints = chartRange === '6m' 
    ? {
        labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'],
        health: [85, 87, 86, 88, 87, 89],
        attrition: [25, 23, 28, 22, 19, 15]
      }
    : {
        labels: ['Q1 25', 'Q2 25', 'Q3 25', 'Q4 25', 'Q1 26', 'YTD'],
        health: [81, 83, 85, 86, 87, 88],
        attrition: [34, 30, 27, 24, 21, 18]
      };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">Predictive Control Panel</span>
          <h1 className="font-display text-3xl font-black text-brand-on-surface">Command Center</h1>
        </div>
        <div className="flex items-center space-x-3 self-start md:self-auto">
          <button
            onClick={() => setShowRuleModal(true)}
            className="bg-white hover:bg-brand-background border border-brand-outline-variant text-brand-on-surface hover:text-brand-primary text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-300 shadow-sm flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Create Intelligence Rule</span>
          </button>
          <button 
            onClick={() => onNavigate('attrition-engine')}
            className="bg-brand-primary hover:bg-brand-primary-container text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-300 shadow-sm shadow-brand-primary/10 flex items-center space-x-2"
          >
            <span>Run Predictors</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 8 KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div 
            key={kpi.id}
            className="bg-white border border-brand-outline-variant/40 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 relative overflow-hidden group hover:-translate-y-0.5"
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-brand-on-surface-variant/80 uppercase tracking-wide">{kpi.title}</span>
              <div className={`p-2.5 rounded-xl ${kpi.isNegative && idx === 5 ? 'bg-rose-50 text-rose-700' : 'bg-brand-background/80 text-brand-primary'}`}>
                {getKpiIcon(kpi.icon)}
              </div>
            </div>

            <div className="mt-4 flex items-baseline space-x-2">
              <span className="text-2xl font-display font-black text-brand-on-surface">{kpi.value}</span>
              <span className={`text-xs font-bold ${kpi.isNegative ? 'text-rose-600' : 'text-emerald-600'}`}>
                {kpi.change}
              </span>
            </div>

            {/* Sparkline visualization */}
            <div className="h-10 mt-4 flex items-end">
              <svg className="w-full h-8 overflow-visible" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path 
                  d={kpi.sparklinePath} 
                  fill="none" 
                  stroke={kpi.isNegative && idx === 5 ? '#e11d48' : '#3B82F6'} 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Main Graph & Custom Rules Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Interactive Dual Line Chart */}
        <div className="lg:col-span-2 bg-white border border-brand-outline-variant/40 rounded-2xl p-6 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-extrabold text-lg text-brand-on-surface">Workforce Health & Attrition Trends</h3>
              <p className="text-xs text-brand-on-surface-variant">Real-time mapping of health coefficients versus predictive churn vectors</p>
            </div>
            <div className="bg-brand-background/80 p-1 rounded-xl flex items-center space-x-1 border border-brand-outline-variant/30">
              <button 
                onClick={() => setChartRange('6m')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${chartRange === '6m' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-on-surface-variant hover:text-brand-primary'}`}
              >
                6 Months
              </button>
              <button 
                onClick={() => setChartRange('ytd')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${chartRange === 'ytd' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-on-surface-variant hover:text-brand-primary'}`}
              >
                Year-to-Date
              </button>
            </div>
          </div>

          {/* Fully custom interactive SVG line plot */}
          <div className="h-64 relative bg-brand-background/30 rounded-2xl border border-dashed border-brand-outline-variant/40 p-4 flex flex-col justify-between">
            {/* Legend indicators */}
            <div className="flex items-center space-x-6 text-xs font-semibold justify-end">
              <div className="flex items-center space-x-1.5">
                <span className="w-3 h-0.5 bg-brand-primary border-t-2 border-brand-primary" />
                <span className="text-brand-on-surface-variant">Workforce Health (Target: &gt;85)</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-rose-500" />
                <span className="text-brand-on-surface-variant">Attrition Probability Index</span>
              </div>
            </div>

            {/* Plot Area */}
            <div className="relative flex-1">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                {/* Horizontal guide grids */}
                <line x1="0" y1="37.5" x2="500" y2="37.5" stroke="#e1e8e2" strokeDasharray="4 4" strokeWidth="0.8" />
                <line x1="0" y1="75" x2="500" y2="75" stroke="#e1e8e2" strokeDasharray="4 4" strokeWidth="0.8" />
                <line x1="0" y1="112.5" x2="500" y2="112.5" stroke="#e1e8e2" strokeDasharray="4 4" strokeWidth="0.8" />

                {/* Draw Workforce Health curve */}
                <path
                  d={`M0,${150 - chartPoints.health[0] * 1.3} 
                     L100,${150 - chartPoints.health[1] * 1.3} 
                     L200,${150 - chartPoints.health[2] * 1.3} 
                     L300,${150 - chartPoints.health[3] * 1.3} 
                     L400,${150 - chartPoints.health[4] * 1.3} 
                     L500,${150 - chartPoints.health[5] * 1.3}`}
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Draw Attrition risk dashed line */}
                <path
                  d={`M0,${150 - chartPoints.attrition[0] * 1.8} 
                     L100,${150 - chartPoints.attrition[1] * 1.8} 
                     L200,${150 - chartPoints.attrition[2] * 1.8} 
                     L300,${150 - chartPoints.attrition[3] * 1.8} 
                     L400,${150 - chartPoints.attrition[4] * 1.8} 
                     L500,${150 - chartPoints.attrition[5] * 1.8}`}
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />

                {/* Active hover node dots */}
                {chartPoints.health.map((val, i) => (
                  <g key={`nodes-${i}`} className="cursor-pointer group">
                    <circle cx={i * 100} cy={150 - val * 1.3} r="4.5" fill="#3B82F6" />
                    <circle cx={i * 100} cy={150 - val * 1.3} r="9" fill="#3B82F6" fillOpacity="0" className="hover:fill-opacity-15 transition-all" />
                    <circle cx={i * 100} cy={150 - chartPoints.attrition[i] * 1.8} r="4" fill="#f43f5e" />
                  </g>
                ))}
              </svg>
            </div>

            {/* Labels */}
            <div className="flex justify-between text-[10px] font-bold font-mono text-brand-on-surface-variant/80 mt-2">
              {chartPoints.labels.map((lbl, idx) => (
                <span key={idx} className="w-16 text-center">{lbl}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Live Intelligence Rules Sidebar Panel */}
        <div className="bg-white border border-brand-outline-variant/40 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-brand-outline-variant/30 pb-3">
              <div>
                <h4 className="font-display font-extrabold text-base text-brand-on-surface">Active Rules</h4>
                <p className="text-xs text-brand-on-surface-variant">Real-time automation listeners</p>
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 px-2.5 py-0.5 rounded-full uppercase">
                {rules.length} Listening
              </span>
            </div>

            <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
              {rules.map((rule) => (
                <div key={rule.id} className="p-3 bg-brand-background/60 border border-brand-outline-variant/40 rounded-xl space-y-1 hover:border-brand-primary/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <strong className="text-xs text-brand-on-surface">{rule.metric} {rule.operator} {rule.threshold}</strong>
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-100 text-emerald-800">
                      ● Active
                    </span>
                  </div>
                  <p className="text-[11px] text-brand-on-surface-variant flex items-center space-x-1 font-mono">
                    <Server className="h-3 w-3 text-brand-primary" />
                    <span>Action: {rule.action}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setShowRuleModal(true)}
            className="w-full mt-4 border border-dashed border-brand-outline-variant hover:border-brand-primary bg-brand-background/40 hover:bg-white text-brand-on-surface hover:text-brand-primary transition-all font-bold text-xs py-3 rounded-xl flex items-center justify-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Create Custom Intel Rule</span>
          </button>
        </div>
      </div>

      {/* AI Executive Insights */}
      <div className="bg-white border border-brand-outline-variant/40 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex items-center space-x-3.5 border-b border-brand-outline-variant/30 pb-4">
          <div className="p-2 bg-brand-secondary-container/45 text-brand-primary rounded-xl">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-lg text-brand-on-surface">AI Executive Insights</h3>
            <p className="text-xs text-brand-on-surface-variant">Intelligent alerts derived from real-time evaluation models</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
          {insights.map((ins) => (
            <div 
              key={ins.id}
              className="border border-brand-outline-variant/30 bg-brand-background/25 rounded-2xl p-5 hover:bg-brand-background/50 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <span className={`px-2 py-0.5 rounded-full border ${ins.badgeColor}`}>
                    {ins.badge}
                  </span>
                  <span className="text-brand-on-surface-variant">{ins.timeframe}</span>
                </div>
                <h4 className="font-display font-bold text-sm text-brand-on-surface leading-snug">{ins.title}</h4>
                <p className="text-xs text-brand-on-surface-variant leading-relaxed font-normal">{ins.description}</p>
              </div>

              <button 
                onClick={() => setActiveModal(ins.type)}
                className="mt-6 w-full text-xs font-bold text-brand-primary hover:text-white bg-brand-secondary-container/30 hover:bg-brand-primary border border-brand-secondary/10 px-4 py-2.5 rounded-xl transition-all flex items-center justify-center space-x-2 group"
              >
                <span>{ins.actionText}</span>
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* RULE CREATION MODAL */}
      {showRuleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-on-surface/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full border border-brand-outline-variant/30 p-6 shadow-2xl relative">
            <button onClick={() => setShowRuleModal(false)} className="absolute top-4 right-4 text-brand-on-surface hover:bg-brand-background p-1.5 rounded-lg transition-colors">
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center space-x-2.5 mb-4">
              <Server className="h-6 w-6 text-brand-primary" />
              <h3 className="font-display font-extrabold text-xl text-brand-primary">New Intelligence Rule</h3>
            </div>
            <form onSubmit={handleCreateRule} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1">Target Metric</label>
                <select 
                  value={newRule.metric}
                  onChange={(e) => setNewRule({ ...newRule, metric: e.target.value })}
                  className="w-full px-3 py-2.5 border border-brand-outline-variant bg-brand-background/40 rounded-xl focus:outline-none focus:border-brand-primary text-sm font-medium"
                >
                  <option value="Attrition Risk">Attrition Risk</option>
                  <option value="Engagement Score">Engagement Score</option>
                  <option value="Productivity Index">Productivity Index</option>
                  <option value="Hiring Cycle Time">Hiring Cycle Time</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1">Operator</label>
                  <select 
                    value={newRule.operator}
                    onChange={(e) => setNewRule({ ...newRule, operator: e.target.value })}
                    className="w-full px-3 py-2.5 border border-brand-outline-variant bg-brand-background/40 rounded-xl focus:outline-none focus:border-brand-primary text-sm font-medium"
                  >
                    <option value=">">Greater than (&gt;)</option>
                    <option value="<">Less than (&lt;)</option>
                    <option value="=">Equals (=)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1">Threshold</label>
                  <input 
                    type="text"
                    required
                    value={newRule.threshold}
                    onChange={(e) => setNewRule({ ...newRule, threshold: e.target.value })}
                    className="w-full px-3 py-2.5 border border-brand-outline-variant bg-brand-background/40 rounded-xl focus:outline-none focus:border-brand-primary text-sm font-semibold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1">Alert Channel / Action</label>
                <select 
                  value={newRule.action}
                  onChange={(e) => setNewRule({ ...newRule, action: e.target.value })}
                  className="w-full px-3 py-2.5 border border-brand-outline-variant bg-brand-background/40 rounded-xl focus:outline-none focus:border-brand-primary text-sm font-medium"
                >
                  <option value="Alert HR Executive Slack">Post to HR Slack Channel</option>
                  <option value="Email VP of Engineering">Dispatch urgent Executive Email</option>
                  <option value="Trigger 1-on-1 survey">Automate custom survey delivery</option>
                </select>
              </div>

              <button 
                type="submit"
                className="w-full bg-brand-primary hover:bg-brand-primary-container text-white py-3.5 rounded-xl font-bold transition-all duration-300 mt-2 shadow-md"
              >
                Deploy Active Rule
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DYNAMIC INSIGHT MODAL COMPONENT */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-on-surface/50 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-2xl w-full border border-brand-outline-variant/30 p-8 shadow-2xl relative"
            >
              <button 
                onClick={() => { setActiveModal(null); setIsSimulating(false); }} 
                className="absolute top-4 right-4 text-brand-on-surface hover:bg-brand-background p-2 rounded-full transition-colors"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {/* RENDER ACTIVE MODAL CONTENT */}
              {activeModal === 'simulation' && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-rose-50 text-rose-700 rounded-xl">
                      <Play className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-2xl text-brand-primary">AI Retention Simulation</h3>
                      <p className="text-xs text-brand-on-surface-variant">Testing retention playbooks across all at-risk Engineering nodes</p>
                    </div>
                  </div>

                  {/* Sandbox configuration info */}
                  <div className="bg-brand-background/60 rounded-2xl p-5 border border-brand-outline-variant/40 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-on-surface-variant">Simulation Variables configured</h4>
                    <div className="grid grid-cols-3 gap-4 text-xs font-semibold">
                      <div className="p-3 bg-white rounded-xl border border-brand-outline-variant/20">
                        <span className="block text-brand-on-surface-variant text-[10px] uppercase">Base Comp Adjust</span>
                        <span className="text-brand-primary font-bold text-sm mt-0.5 block">+12.5% Average</span>
                      </div>
                      <div className="p-3 bg-white rounded-xl border border-brand-outline-variant/20">
                        <span className="block text-brand-on-surface-variant text-[10px] uppercase">Promotion Velocity</span>
                        <span className="text-brand-primary font-bold text-sm mt-0.5 block">Fast-Track (30d)</span>
                      </div>
                      <div className="p-3 bg-white rounded-xl border border-brand-outline-variant/20">
                        <span className="block text-brand-on-surface-variant text-[10px] uppercase">Mentorship Node</span>
                        <span className="text-brand-primary font-bold text-sm mt-0.5 block">Active VP Assign</span>
                      </div>
                    </div>
                  </div>

                  {/* Simulator control area */}
                  {isSimulating ? (
                    <div className="space-y-3 py-4">
                      <div className="flex justify-between text-xs font-bold text-brand-primary">
                        <span className="flex items-center space-x-1">
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                          <span>Generating Monte Carlo churn paths...</span>
                        </span>
                        <span>{simulationProgress}%</span>
                      </div>
                      <div className="h-2 w-full bg-brand-background rounded-full overflow-hidden">
                        <div className="h-full bg-brand-primary transition-all duration-100" style={{ width: `${simulationProgress}%` }} />
                      </div>
                    </div>
                  ) : simApplied ? (
                    <motion.div 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      className="p-5 bg-emerald-50 border border-emerald-100 rounded-2xl text-left space-y-3 text-xs"
                    >
                      <h5 className="font-bold text-emerald-800 text-sm flex items-center space-x-1.5">
                        <Check className="h-4 w-4" />
                        <span>Simulation Succeeded: Churn Mitigated</span>
                      </h5>
                      <p className="text-emerald-700 font-medium leading-relaxed">
                        Applying the playbook base adjusts and mentorship alignments successfully drops the Engineering Attrition Probability Index from <strong className="text-emerald-900 font-bold">92% to 15%</strong> globally.
                      </p>
                      <div className="text-emerald-800 font-bold flex space-x-4 pt-1 font-mono">
                        <span>EST. SAVINGS: $1.2M</span>
                        <span>HEALTH DELTA: +9.4%</span>
                      </div>
                    </motion.div>
                  ) : (
                    <p className="text-xs text-brand-on-surface-variant leading-relaxed">
                      This simulation evaluates the potential outcome of allocating a <strong className="text-brand-on-surface">$145,000 budget adjustment</strong> across the six highest-priority systems architects. Run the engine to calculate attrition delta.
                    </p>
                  )}

                  <div className="flex space-x-3 pt-2">
                    <button 
                      onClick={() => { setActiveModal(null); setIsSimulating(false); }}
                      className="flex-1 bg-brand-background hover:bg-brand-outline-variant/30 text-brand-on-surface text-sm font-bold py-3 rounded-xl transition-all"
                    >
                      Close Sandbox
                    </button>
                    {!simApplied && (
                      <button 
                        onClick={startSimulation}
                        disabled={isSimulating}
                        className="flex-1 bg-brand-primary hover:bg-brand-primary-container text-white text-sm font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2"
                      >
                        {isSimulating ? <span>Processing...</span> : <>
                          <Play className="h-4 w-4 fill-current" />
                          <span>Run Retention Simulation</span>
                        </>}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {activeModal === 'slate' && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-amber-50 text-amber-700 rounded-xl">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-2xl text-brand-primary">Succession Candidates</h3>
                      <p className="text-xs text-brand-on-surface-variant">Interactive 9-box list matching critical PM leader criteria</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-3 bg-amber-50/50 border border-amber-200/60 rounded-xl text-xs text-amber-800 flex items-start space-x-2">
                      <AlertTriangle className="h-4 w-4 mt-0.5 text-amber-600 shrink-0" />
                      <span>These candidates meet the minimum required Cloud Architecture or ML Product Management certifications to backfill strategic L5+ vacancies.</span>
                    </div>

                    <div className="space-y-3">
                      {/* Candidate 1 */}
                      <div className="flex items-center justify-between p-3.5 bg-brand-background/60 rounded-xl border border-brand-outline-variant/20 hover:border-brand-primary/30 transition-all">
                        <div className="flex items-center space-x-3">
                          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" alt="Eleanor Vance" className="h-10 w-10 rounded-xl object-cover" />
                          <div>
                            <span className="block font-bold text-sm text-brand-on-surface">Eleanor Vance</span>
                            <span className="block text-xs text-brand-on-surface-variant font-medium">Principal Architect • Engineering</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 px-2 py-0.5 rounded-full">94% Fit Score</span>
                          <span className="block text-[10px] text-brand-on-surface-variant font-mono mt-1">Readiness: High (6m)</span>
                        </div>
                      </div>

                      {/* Candidate 2 */}
                      <div className="flex items-center justify-between p-3.5 bg-brand-background/60 rounded-xl border border-brand-outline-variant/20 hover:border-brand-primary/30 transition-all">
                        <div className="flex items-center space-x-3">
                          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Sasha Kroll" className="h-10 w-10 rounded-xl object-cover" />
                          <div>
                            <span className="block font-bold text-sm text-brand-on-surface">Sasha Kroll</span>
                            <span className="block text-xs text-brand-on-surface-variant font-medium">UI/UX Lead • Experience</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 px-2 py-0.5 rounded-full">87% Fit Score</span>
                          <span className="block text-[10px] text-brand-on-surface-variant font-mono mt-1">Readiness: High (12m)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-2">
                    <button 
                      onClick={() => onNavigate('intelligence-hub')}
                      className="flex-1 bg-brand-primary hover:bg-brand-primary-container text-white text-sm font-bold py-3.5 rounded-xl transition-all shadow-md text-center"
                    >
                      Assess Candidate Skill Map
                    </button>
                  </div>
                </div>
              )}

              {activeModal === 'workflow' && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl">
                      <Activity className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-2xl text-brand-primary">Workflow Automation</h3>
                      <p className="text-xs text-brand-on-surface-variant">Streamlining regional templates for executive contract sign-off</p>
                    </div>
                  </div>

                  <div className="bg-brand-background/50 rounded-2xl p-5 border border-brand-outline-variant/40 space-y-4">
                    <h4 className="text-xs font-bold uppercase text-brand-on-surface">Automation Sequence</h4>
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-brand-outline-variant/10">
                        <span className="font-semibold text-brand-on-surface">1. Standardize Regional Templates</span>
                        <span className="text-emerald-600 font-bold flex items-center"><Check className="h-3.5 w-3.5 mr-1" /> Active</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-brand-outline-variant/10">
                        <span className="font-semibold text-brand-on-surface">2. Direct Docusign/Drizzle API Trigger</span>
                        <span className="text-emerald-600 font-bold flex items-center"><Check className="h-3.5 w-3.5 mr-1" /> Bound</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-brand-outline-variant/10">
                        <span className="font-semibold text-brand-on-surface">3. AI Review for Compliance Exceptions</span>
                        <span className="text-brand-primary font-bold flex items-center">Pre-authorized</span>
                      </div>
                    </div>
                  </div>

                  {workflowState === 'running' && (
                    <div className="flex items-center justify-center space-x-3 py-4 text-sm font-bold text-brand-primary">
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>Executing webhook sequences and template updates...</span>
                    </div>
                  )}

                  {workflowState === 'completed' && (
                    <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-800 space-y-1.5">
                      <h5 className="font-bold flex items-center"><Check className="h-3.5 w-3.5 mr-1" /> Sequence Deployed Successfully!</h5>
                      <p>Corporate legal review bottlenecks have been optimized. Predicted hiring times dropped by <strong>4.2 days</strong> for APAC roles.</p>
                    </div>
                  )}

                  <div className="flex space-x-3 pt-2">
                    {workflowState === 'idle' ? (
                      <button 
                        onClick={runWorkflowAutomation}
                        className="w-full bg-brand-primary hover:bg-brand-primary-container text-white py-3.5 rounded-xl font-bold transition-all shadow-md"
                      >
                        Deploy Automation Sequence
                      </button>
                    ) : (
                      <button 
                        onClick={() => { setActiveModal(null); setWorkflowState('idle'); }}
                        className="w-full bg-brand-background hover:bg-brand-outline-variant/30 text-brand-on-surface py-3.5 rounded-xl font-bold transition-all"
                      >
                        Dismiss
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
