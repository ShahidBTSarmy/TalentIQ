import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LandingPage } from './components/LandingPage';
import { CommandCenter } from './components/CommandCenter';
import { IntelligenceHub } from './components/IntelligenceHub';
import { AttritionEngine } from './components/AttritionEngine';
import { 
  LayoutDashboard, Brain, Compass, Home, Menu, X, 
  ChevronRight, LogOut, Bell, Settings, HelpCircle, User
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [notifications, setNotifications] = useState<number>(3);

  // Quick navigation handler
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-background text-brand-on-surface font-sans antialiased flex flex-col">
      
      {/* RENDER MASTER LAYOUT DEPENDING ON ACTIVE TAB */}
      {activeTab === 'landing' ? (
        <LandingPage onNavigate={handleTabChange} />
      ) : (
        <div className="flex flex-1 relative overflow-hidden">
          
          {/* MOBILE SIDEBAR TOGGLE BUTTON */}
          <div className="lg:hidden absolute top-4 left-4 z-40">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2.5 bg-white border border-brand-outline-variant/40 rounded-xl shadow-md text-brand-on-surface hover:text-brand-primary"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* SIDEBAR NAVIGATION PANEL */}
          <aside 
            className={`fixed inset-y-0 left-0 z-30 w-72 bg-white border-r border-brand-outline-variant/30 transform lg:transform-none transition-transform duration-300 ease-out flex flex-col justify-between ${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            } lg:relative`}
          >
            {/* Top Logo cluster */}
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleTabChange('landing')}>
                  <div className="h-10 w-10 rounded-xl bg-brand-primary flex items-center justify-center text-white font-display font-black text-xl shadow-md shadow-brand-primary/20">
                    T
                  </div>
                  <div>
                    <span className="font-display font-black tracking-tight text-lg text-brand-primary block leading-none">TalentIQ</span>
                    <span className="text-[10px] font-bold text-brand-on-surface-variant/80 uppercase tracking-widest mt-0.5 block">Intelligence Hub</span>
                  </div>
                </div>

                <button 
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden p-1.5 hover:bg-brand-background rounded-lg text-brand-on-surface-variant"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Navigation list */}
              <nav className="space-y-1.5 pt-4">
                <button
                  onClick={() => handleTabChange('landing')}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-brand-on-surface-variant hover:bg-brand-background hover:text-brand-primary"
                >
                  <Home className="h-4 w-4 shrink-0" />
                  <span>Product Home</span>
                </button>

                <div className="h-px bg-brand-outline-variant/20 my-3" />

                {/* Dashboard Tab */}
                <button
                  onClick={() => handleTabChange('command-center')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'command-center' 
                      ? 'bg-brand-secondary-container text-brand-primary shadow-sm' 
                      : 'text-brand-on-surface-variant hover:bg-brand-background hover:text-brand-primary'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <LayoutDashboard className="h-4 w-4 shrink-0" />
                    <span>Command Center</span>
                  </div>
                  <ChevronRight className={`h-3 w-3 opacity-60 transition-transform ${activeTab === 'command-center' ? 'rotate-90 text-brand-primary' : ''}`} />
                </button>

                {/* Search / Asset map Tab */}
                <button
                  onClick={() => handleTabChange('intelligence-hub')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'intelligence-hub' 
                      ? 'bg-brand-secondary-container text-brand-primary shadow-sm' 
                      : 'text-brand-on-surface-variant hover:bg-brand-background hover:text-brand-primary'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Compass className="h-4 w-4 shrink-0" />
                    <span>Intelligence Hub</span>
                  </div>
                  <ChevronRight className={`h-3 w-3 opacity-60 transition-transform ${activeTab === 'intelligence-hub' ? 'rotate-90 text-brand-primary' : ''}`} />
                </button>

                {/* Churn Tab */}
                <button
                  onClick={() => handleTabChange('attrition-engine')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'attrition-engine' 
                      ? 'bg-brand-secondary-container text-brand-primary shadow-sm' 
                      : 'text-brand-on-surface-variant hover:bg-brand-background hover:text-brand-primary'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Brain className="h-4 w-4 shrink-0" />
                    <span>Attrition Engine</span>
                  </div>
                  <ChevronRight className={`h-3 w-3 opacity-60 transition-transform ${activeTab === 'attrition-engine' ? 'rotate-90 text-brand-primary' : ''}`} />
                </button>
              </nav>
            </div>

            {/* Profile Drawer Footer Section */}
            <div className="p-6 border-t border-brand-outline-variant/20 space-y-4">
              <div className="flex items-center space-x-3">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" 
                  alt="Marcus Aurelius" 
                  className="h-10 w-10 rounded-xl object-cover border border-brand-outline-variant/30"
                />
                <div className="overflow-hidden">
                  <span className="block font-bold text-xs text-brand-on-surface leading-tight">Marcus Aurelius</span>
                  <span className="block text-[10px] text-brand-on-surface-variant font-semibold mt-0.5">VP of People Operations</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-brand-on-surface-variant pt-2 border-t border-brand-outline-variant/10">
                <button className="p-2 hover:bg-brand-background hover:text-brand-primary rounded-lg transition-colors flex items-center justify-center" title="Global Settings">
                  <Settings className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setNotifications(0)}
                  className="p-2 hover:bg-brand-background hover:text-brand-primary rounded-lg transition-colors flex items-center justify-center relative" 
                  title="Notifications"
                >
                  <Bell className="h-4 w-4" />
                  {notifications > 0 && (
                    <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-rose-600" />
                  )}
                </button>
                <button 
                  onClick={() => handleTabChange('landing')}
                  className="p-2 hover:bg-brand-background hover:text-brand-error rounded-lg transition-colors flex items-center justify-center" 
                  title="Logout / Exit Session"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </aside>

          {/* CONTENT WORKSPACE VIEWPORT */}
          <main className="flex-1 min-w-0 overflow-y-auto px-6 lg:px-12 py-10 relative">
            {/* Top header margin space for mobile hamburger */}
            <div className="lg:hidden h-8" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === 'command-center' && <CommandCenter onNavigate={handleTabChange} />}
                {activeTab === 'intelligence-hub' && <IntelligenceHub onNavigate={handleTabChange} />}
                {activeTab === 'attrition-engine' && <AttritionEngine />}
              </motion.div>
            </AnimatePresence>
          </main>

        </div>
      )}

    </div>
  );
}
