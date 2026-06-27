import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ParticleNetwork } from './ParticleNetwork';
import { ArrowUpRight, TrendingUp, Sparkles, Shield, Compass, Brain, Check, Calendar, Mail, Clock } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (tab: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [demoStep, setDemoStep] = useState(1);
  const [demoForm, setDemoForm] = useState({ name: '', email: '', company: '' });

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoForm.name || !demoForm.email || !demoForm.company) return;
    setDemoStep(2);
  };

  return (
    <div className="relative min-h-screen bg-brand-background text-brand-on-surface overflow-hidden">
      {/* Background canvas */}
      <ParticleNetwork />

      {/* Decorative gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-radial from-brand-secondary/15 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-radial from-brand-primary/10 to-transparent blur-3xl pointer-events-none" />

      {/* Nav bar for landing page */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-brand-outline-variant/30">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-brand-primary flex items-center justify-center text-white font-display font-black text-xl shadow-md shadow-brand-primary/20">
            T
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-tight text-xl text-brand-primary">TalentIQ</span>
            <span className="text-xs font-mono uppercase tracking-wider text-brand-on-surface-variant/85">
              Built by <span className="text-brand-secondary font-extrabold font-sans">Shahid Pasha</span>
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => onNavigate('command-center')} 
            className="text-sm font-medium hover:text-brand-primary transition-all duration-300"
          >
            Dashboard
          </button>
          <button 
            onClick={() => onNavigate('intelligence-hub')} 
            className="text-sm font-medium hover:text-brand-primary transition-all duration-300"
          >
            Intelligence Hub
          </button>
          <button 
            onClick={() => setShowDemoModal(true)} 
            className="bg-brand-primary hover:bg-brand-primary-container text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-sm transition-all duration-300 hover:shadow-md"
          >
            Schedule Demo
          </button>
        </div>
      </header>

      {/* Hero section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-brand-secondary-container/55 border border-brand-secondary/20 px-3.5 py-1.5 rounded-full text-brand-on-secondary-container text-xs font-semibold"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Next-Generation Predictive Workforce Intelligence</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl font-black tracking-tight leading-[1.05] text-brand-on-surface"
          >
            Unlock <span className="text-brand-primary">Predictive</span> Employee Insight.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-brand-on-surface-variant max-w-xl font-normal leading-relaxed"
          >
            TalentIQ uses advanced machine learning models to analyze attrition factors, simulate retention plans, map hidden skills, and build a high-performance leadership pipeline.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="inline-flex items-center space-x-4 bg-white border-2 border-brand-primary p-4 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
          >
            <div className="h-10 w-10 rounded-full bg-brand-secondary text-white flex items-center justify-center font-display font-black text-lg shadow-sm">
              SP
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-brand-on-surface-variant/80 font-bold">Lead Developer & Designer</p>
              <p className="text-sm md:text-base text-brand-on-surface font-medium">
                Product Concept Designed & Built by <span className="text-brand-primary font-black border-b-2 border-brand-secondary pb-0.5 text-base md:text-lg">Shahid Pasha</span>
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={() => onNavigate('command-center')}
              className="bg-brand-primary hover:bg-brand-primary-container text-white font-medium px-8 py-4 rounded-2xl flex items-center justify-center space-x-2.5 transition-all duration-300 shadow-md shadow-brand-primary/10 hover:shadow-xl hover:translate-y-[-2px] group"
            >
              <span>Access Command Center</span>
              <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:translate-y-[-1px] transition-transform" />
            </button>
            <button
              onClick={() => setShowDemoModal(true)}
              className="border border-brand-outline-variant/80 hover:border-brand-primary bg-white/50 backdrop-blur-md hover:bg-white text-brand-on-surface font-medium px-8 py-4 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md hover:translate-y-[-2px]"
            >
              Request Custom Demo
            </button>
          </motion.div>

          {/* Social Proof */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="pt-8 border-t border-brand-outline-variant/30 grid grid-cols-3 gap-6"
          >
            <div>
              <div className="font-display font-black text-2xl text-brand-primary">98.2%</div>
              <div className="text-xs text-brand-on-surface-variant font-medium">Average Retention Rate</div>
            </div>
            <div>
              <div className="font-display font-black text-2xl text-brand-primary">+18%</div>
              <div className="text-xs text-brand-on-surface-variant font-medium">Skill Alignment Score</div>
            </div>
            <div>
              <div className="font-display font-black text-2xl text-brand-primary">4.2x</div>
              <div className="text-xs text-brand-on-surface-variant font-medium">ROI on Recruitment Cost</div>
            </div>
          </motion.div>
        </div>

        {/* Right side teaser visualizations */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6 relative z-10"
          >
            {/* KPI Teaser Card */}
            <div className="bg-white/80 backdrop-blur-xl border border-brand-outline-variant/40 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-secondary/5 rounded-full blur-xl transition-all group-hover:bg-brand-secondary/10" />
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-semibold text-brand-on-surface-variant/80 uppercase tracking-wider">Overall Engagement Score</span>
                  <h3 className="text-3xl font-display font-black text-brand-primary mt-1">92%</h3>
                  <div className="flex items-center space-x-1.5 mt-2 text-emerald-600 text-xs font-semibold">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>+4.2% Growth (Q2)</span>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-brand-secondary-container/30 text-brand-on-secondary-container">
                  <Brain className="h-6 w-6" />
                </div>
              </div>

              {/* Animated mini chart */}
              <div className="h-16 mt-6 flex items-end space-x-1">
                {[45, 60, 55, 75, 80, 72, 85, 92].map((height, i) => (
                  <div key={i} className="flex-1 bg-brand-secondary-container hover:bg-brand-primary transition-all duration-300 rounded-t-md" style={{ height: `${height}%` }}>
                    <div className="h-full w-full bg-brand-primary/20 opacity-0 hover:opacity-100 transition-opacity rounded-t-md" />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick interactive widget: Hiring Efficiency Chart */}
            <div className="bg-white/80 backdrop-blur-xl border border-brand-outline-variant/40 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-sm font-bold text-brand-on-surface">Hiring Efficiency Curve</h4>
                  <p className="text-xs text-brand-on-surface-variant">Click segments to review regional metrics</p>
                </div>
                <div className="flex space-x-1">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-brand-primary" />
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-brand-secondary" />
                </div>
              </div>

              <div className="relative h-28 flex items-center justify-center bg-brand-background/40 rounded-2xl border border-dashed border-brand-outline-variant/40">
                <svg className="w-full h-24 px-4 overflow-visible" viewBox="0 0 300 80">
                  <defs>
                    <linearGradient id="gradient-hiring" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Area fill */}
                  <path d="M 0 60 Q 50 40 100 50 T 200 20 T 300 10 L 300 80 L 0 80 Z" fill="url(#gradient-hiring)" />
                  {/* Curve Line */}
                  <path d="M 0 60 Q 50 40 100 50 T 200 20 T 300 10" fill="none" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
                  {/* Interactive Dot */}
                  <circle cx="200" cy="20" r="5" fill="#3B82F6" className="animate-pulse" />
                  <text x="210" y="16" className="text-[10px] font-mono font-bold fill-brand-primary">20 Days Target Achieved</text>
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Bento Section */}
      <section className="bg-white/60 border-t border-brand-outline-variant/30 py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-3xl md:text-4xl font-black tracking-tight text-brand-primary">
              The Enterprise Talent Intelligence Suite
            </h2>
            <p className="text-brand-on-surface-variant text-sm md:text-base">
              A comprehensive executive dashboard empowering people leaders with secure predictive analytics and interactive simulators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Bento Card 1 */}
            <div 
              onClick={() => onNavigate('attrition-engine')}
              className="group bg-brand-background/40 hover:bg-white border border-brand-outline-variant/40 hover:border-brand-primary/50 rounded-3xl p-8 space-y-6 transition-all duration-300 hover:shadow-xl cursor-pointer"
            >
              <div className="p-4 rounded-2xl bg-rose-50 text-rose-700 w-fit">
                <Brain className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-xl group-hover:text-brand-primary transition-colors">AI Attrition Prediction</h3>
                <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                  Analyze individual exit indicators with custom weights. Spot risks weeks before resignation letters are signed.
                </p>
              </div>
              <div className="flex items-center space-x-1.5 text-brand-primary font-semibold text-xs pt-4 group-hover:translate-x-1 transition-transform">
                <span>Configure Predictors</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>

            {/* Bento Card 2 */}
            <div 
              onClick={() => onNavigate('intelligence-hub')}
              className="group bg-brand-background/40 hover:bg-white border border-brand-outline-variant/40 hover:border-brand-primary/50 rounded-3xl p-8 space-y-6 transition-all duration-300 hover:shadow-xl cursor-pointer"
            >
              <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-700 w-fit">
                <Compass className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-xl group-hover:text-brand-primary transition-colors">Skill Mapping</h3>
                <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                  Map exact skill proficiencies, identify succession pipelines, and match internal talent with priority strategic projects.
                </p>
              </div>
              <div className="flex items-center space-x-1.5 text-brand-primary font-semibold text-xs pt-4 group-hover:translate-x-1 transition-transform">
                <span>View Asset Map</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>

            {/* Bento Card 3 */}
            <div 
              onClick={() => onNavigate('command-center')}
              className="group bg-brand-background/40 hover:bg-white border border-brand-outline-variant/40 hover:border-brand-primary/50 rounded-3xl p-8 space-y-6 transition-all duration-300 hover:shadow-xl cursor-pointer"
            >
              <div className="p-4 rounded-2xl bg-amber-50 text-amber-700 w-fit">
                <Shield className="h-6 w-6 group-hover:scale-110 transition-transform" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-xl group-hover:text-brand-primary transition-colors">Executive Alert System</h3>
                <p className="text-brand-on-surface-variant text-sm leading-relaxed">
                  Receive priority alerts regarding skills gaps, leadership shortfalls, or hiring bottlenecks before they impact delivery.
                </p>
              </div>
              <div className="flex items-center space-x-1.5 text-brand-primary font-semibold text-xs pt-4 group-hover:translate-x-1 transition-transform">
                <span>Access Alerts</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="bg-brand-primary text-white rounded-[2.5rem] p-12 md:p-16 space-y-8 shadow-2xl relative overflow-hidden">
          {/* Radial flare */}
          <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] rounded-full bg-radial from-brand-secondary-container/20 to-transparent pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h3 className="font-display text-4xl font-black leading-tight">
              Ready to unlock your workforce's full potential?
            </h3>
            <p className="text-white/85 text-base font-normal">
              Empower your HR, executive leadership, and engineering heads with accurate data. Setup takes under five minutes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10">
            <button
              onClick={() => onNavigate('command-center')}
              className="bg-white hover:bg-brand-background text-brand-primary font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg"
            >
              Get Started Now
            </button>
            <button
              onClick={() => setShowDemoModal(true)}
              className="bg-brand-primary-container border border-white/20 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300"
            >
              Schedule Live Call
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-brand-primary bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-brand-primary flex items-center justify-center text-white font-display font-black text-lg">
              T
            </div>
            <span className="font-display font-bold tracking-tight text-lg text-brand-primary">TalentIQ</span>
          </div>
          <div className="text-sm font-medium text-brand-on-surface-variant flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} TalentIQ. All rights reserved.</span>
          </div>
          <div className="bg-brand-secondary-container/85 border-2 border-brand-primary px-6 py-3 text-xs md:text-sm font-mono font-black uppercase text-brand-on-secondary-container flex items-center gap-3 shadow-md hover:shadow-lg transition-all duration-300">
            <span className="h-3 w-3 rounded-full bg-brand-secondary animate-pulse" />
            Designed & Built by <span className="text-brand-primary font-black underline decoration-brand-secondary decoration-2 underline-offset-4 tracking-wide text-sm md:text-base">Shahid Pasha</span>
          </div>
        </div>
      </footer>

      {/* Demo Booking Dialog Modal */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-on-surface/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full border border-brand-outline-variant/30 overflow-hidden shadow-2xl relative">
            <button 
              onClick={() => { setShowDemoModal(false); setDemoStep(1); }} 
              className="absolute top-4 right-4 p-2 text-brand-on-surface-variant hover:bg-brand-background rounded-full transition-colors font-bold"
            >
              ✕
            </button>

            {demoStep === 1 ? (
              <form onSubmit={handleDemoSubmit} className="p-8 space-y-6">
                <div className="space-y-2">
                  <div className="h-10 w-10 bg-brand-secondary-container/50 text-brand-primary rounded-xl flex items-center justify-center font-bold">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-black text-2xl text-brand-primary">Schedule a Custom Demo</h3>
                  <p className="text-xs text-brand-on-surface-variant leading-relaxed">
                    Schedule a 15-minute executive walkthrough of TalentIQ’s capabilities, designed specifically for your organization's scale.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1.5">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={demoForm.name}
                      onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-xl border border-brand-outline-variant/60 focus:outline-none focus:border-brand-primary bg-brand-background/40 font-medium text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1.5">Corporate Email</label>
                    <input 
                      type="email" 
                      required
                      value={demoForm.email}
                      onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                      placeholder="e.g. sarah@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-brand-outline-variant/60 focus:outline-none focus:border-brand-primary bg-brand-background/40 font-medium text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-brand-on-surface-variant mb-1.5">Company Name</label>
                    <input 
                      type="text" 
                      required
                      value={demoForm.company}
                      onChange={(e) => setDemoForm({ ...demoForm, company: e.target.value })}
                      placeholder="e.g. Stripe, Inc."
                      className="w-full px-4 py-3 rounded-xl border border-brand-outline-variant/60 focus:outline-none focus:border-brand-primary bg-brand-background/40 font-medium text-sm"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-primary hover:bg-brand-primary-container text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-md"
                >
                  Request Appointment
                </button>
              </form>
            ) : (
              <div className="p-8 text-center space-y-6">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100 shadow-inner">
                  <Check className="h-8 w-8 animate-bounce" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-black text-2xl text-brand-primary">Demo Request Submitted!</h3>
                  <p className="text-sm text-brand-on-surface-variant leading-relaxed">
                    Thank you, <span className="font-bold text-brand-on-surface">{demoForm.name}</span>. We've sent a calendar invitation link to <span className="font-semibold text-brand-primary">{demoForm.email}</span> to choose an executive slot.
                  </p>
                </div>
                <div className="bg-brand-background/50 rounded-2xl p-4 text-xs space-y-2 text-left">
                  <div className="flex items-center space-x-2 text-brand-on-surface-variant">
                    <Clock className="h-4 w-4 text-brand-primary" />
                    <span>Duration: <strong className="text-brand-on-surface">15 mins</strong></span>
                  </div>
                  <div className="flex items-center space-x-2 text-brand-on-surface-variant">
                    <Mail className="h-4 w-4 text-brand-primary" />
                    <span>Presenter: <strong className="text-brand-on-surface">Workforce Strategy Architect</strong></span>
                  </div>
                </div>
                <button 
                  onClick={() => { setShowDemoModal(false); setDemoStep(1); }}
                  className="w-full bg-brand-primary hover:bg-brand-primary-container text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Got It
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
