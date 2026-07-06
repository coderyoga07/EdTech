import React, { useState } from 'react';
import { useCourseStore } from '../store/courseStore';
import courseData from '../data/courseData.json';
import { VideoPlayer } from './VideoPlayer';
import type { Topic } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export const MainContent: React.FC = () => {
  const { activeModuleId, activeChapterId, activeTopicId, markTopicCompleted, isTheaterMode } = useCourseStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'doubts' | 'resources'>('overview');

  let activeTopic: Topic | null = null;
  if (activeModuleId && activeChapterId && activeTopicId) {
    const module = courseData.course.modules.find(m => m.id === activeModuleId);
    if (module) {
      const chapter = module.chapters.find(c => c.id === activeChapterId);
      if (chapter) {
        activeTopic = chapter.topics.find(t => t.id === activeTopicId) as Topic;
      }
    }
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'doubts', label: 'Doubts' },
    { id: 'resources', label: 'Resources' },
  ] as const;

  if (!activeTopic) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-950 text-slate-500">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-slate-300 mb-3 tracking-tight">Welcome to {courseData.course.title}</h2>
          <p className="text-slate-500 text-lg">Select a topic from the syllabus to start learning.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden bg-slate-950 scrollbar-slim relative">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.div 
        layout
        className={`w-full mx-auto p-6 space-y-8 z-10 transition-all duration-500 ${isTheaterMode ? 'max-w-[90%]' : 'max-w-5xl'}`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTopic.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {activeTopic.type === 'video' && (
              <VideoPlayer topic={activeTopic} />
            )}

            {activeTopic.type === 'notes' && (
              <div className="bg-slate-900/60 backdrop-blur-xl p-10 rounded-2xl shadow-2xl border border-slate-800 min-h-[500px]">
                <h2 className="text-3xl font-bold mb-6 text-slate-100">{activeTopic.title}</h2>
                <div className="p-6 bg-indigo-500/10 text-indigo-300 rounded-xl border border-indigo-500/20 mb-8 font-medium">
                  This is a mock Notes view. In a real app, this would render Markdown or a PDF from <code className="bg-slate-950/50 px-2 py-1 rounded mx-1">{activeTopic.contentUrl}</code>.
                </div>
                <button 
                  onClick={() => markTopicCompleted(activeTopic.id)}
                  className="px-6 py-3 bg-teal-600/90 hover:bg-teal-500 text-white rounded-xl transition-all duration-200 font-medium shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_25px_rgba(20,184,166,0.5)]"
                >
                  Mark Notes as Read
                </button>
              </div>
            )}

            {activeTopic.type === 'quiz' && (
              <div className="bg-slate-900/60 backdrop-blur-xl p-10 rounded-2xl shadow-2xl border border-slate-800 min-h-[500px]">
                <h2 className="text-3xl font-bold mb-8 text-slate-100">{activeTopic.title}</h2>
                <div className="space-y-8">
                  {activeTopic.questions.map((q, idx) => (
                    <div key={q.id} className="space-y-4">
                      <p className="font-medium text-xl text-slate-200">{idx + 1}. {q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((opt, oIdx) => (
                          <label key={oIdx} className="flex items-center space-x-4 p-4 border border-slate-800 rounded-xl cursor-pointer hover:bg-slate-800/50 hover:border-slate-700 transition-all bg-slate-900/30 group">
                            <input type="radio" name={`question-${q.id}`} className="w-5 h-5 text-teal-500 bg-slate-950 border-slate-700 focus:ring-teal-500 focus:ring-offset-slate-900" />
                            <span className="text-slate-300 group-hover:text-slate-200 text-lg">{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-10">
                  <button 
                    onClick={() => markTopicCompleted(activeTopic.id)}
                    className="px-8 py-3 bg-teal-600/90 hover:bg-teal-500 text-white rounded-xl transition-all duration-200 font-semibold shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_25px_rgba(20,184,166,0.5)] tracking-wide"
                  >
                    Submit Quiz
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Content Tabs (Below the main content) */}
        <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl shadow-xl border border-slate-800/60 overflow-hidden">
          <div className="flex border-b border-slate-800/60 px-2 pt-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`relative px-8 py-4 font-medium text-sm transition-colors ${
                  activeTab === tab.id ? 'text-teal-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.8)]"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="p-8 text-slate-400 min-h-[150px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'overview' && <p>This is the overview of the current topic. Watch the video, read notes, or take the quiz.</p>}
                {activeTab === 'doubts' && <p>Ask a question or view existing doubts from other students in this mock thread.</p>}
                {activeTab === 'resources' && <p>Download supplementary materials, PDFs, and slide decks here.</p>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </motion.div>
    </div>
  );
};
