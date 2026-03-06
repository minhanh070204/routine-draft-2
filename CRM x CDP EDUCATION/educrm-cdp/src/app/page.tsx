'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import CRMPipeline from '@/components/CRMPipeline';
import QuizPage from '@/components/QuizPage';
import MiniAppAnalytics from '@/components/MiniAppAnalytics';
import Profile360 from '@/components/Profile360';
import RFMReport from '@/components/RFMReport';
import CampaignPage from '@/components/CampaignPage';
import LeadScoring from '@/components/LeadScoring';
import CoursesPage from '@/components/CoursesPage';
import SettingsPage from '@/components/SettingsPage';

const pageMotion = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

export default function Home() {
  const [page, setPage] = useState('crm');
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => { setTimeout(() => setLoading(false), 600); }, []);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);

  const navigate = (p: string) => {
    setLoading(true);
    setPage(p);
    setTimeout(() => setLoading(false), 300);
  };

  const PAGES: Record<string, React.ReactNode> = {
    crm: <CRMPipeline />,
    quiz: <QuizPage />,
    'miniapp-analytics': <MiniAppAnalytics />,
    profile360: <Profile360 />,
    rfm: <RFMReport />,
    campaigns: <CampaignPage />,
    'setup-campaign': <CampaignPage />,
    'lead-scoring': <LeadScoring />,
    courses: <CoursesPage />,
    settings: <SettingsPage />,
  };

  return (
    <div className={`flex h-screen overflow-hidden ${dark ? 'dark' : ''}`} style={{ background: 'var(--bg)' }}>
      <Sidebar activePage={page} onPageChange={navigate} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <TopBar currentPage={page} darkMode={dark} onToggleDark={() => setDark(d => !d)} />
        <AnimatePresence mode="wait">
          <motion.main key={page} variants={pageMotion} initial="initial" animate="animate" exit="exit"
            className="flex-1 overflow-auto">
            {loading ? <Skeleton /> : (PAGES[page] || <CRMPipeline />)}
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="p-6 space-y-5 anim-fade">
      <div className="grid grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(i => <div key={i} className="skeleton h-[80px] rounded-xl" />)}
      </div>
      <div className="grid grid-cols-3 gap-5">
        {[1, 2, 3].map(i => <div key={i} className="skeleton h-[240px] rounded-xl" />)}
      </div>
    </div>
  );
}
