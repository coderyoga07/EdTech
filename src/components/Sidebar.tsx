import React, { useState } from 'react';
import courseData from '../data/courseData.json';
import { useCourseStore } from '../store/courseStore';
import { ChevronDown, ChevronRight, CheckCircle2, PlayCircle, FileText, HelpCircle } from 'lucide-react';
import type { Topic, Chapter, Module } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

export const Sidebar: React.FC = () => {
  const course = courseData.course;
  const { activeModuleId, activeChapterId, activeTopicId, topicProgress, setActiveTopic, isTheaterMode } = useCourseStore();

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    course.modules.forEach(m => {
      initial[m.id] = true;
    });
    return initial;
  });
  
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    course.modules.forEach(m => {
      m.chapters.forEach(c => {
        initial[c.id] = true;
      });
    });
    return initial;
  });

  const toggleModule = (id: string) => {
    setExpandedModules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleChapter = (id: string) => {
    setExpandedChapters(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getTopicIcon = (type: string) => {
    switch (type) {
      case 'video': return <PlayCircle className="w-4 h-4 mr-2 text-teal-500" />;
      case 'notes': return <FileText className="w-4 h-4 mr-2 text-indigo-400" />;
      case 'quiz': return <HelpCircle className="w-4 h-4 mr-2 text-purple-400" />;
      default: return null;
    }
  };

  return (
    <motion.aside 
      initial={false}
      animate={{ 
        width: isTheaterMode ? 0 : 320, 
        opacity: isTheaterMode ? 0 : 1,
        x: isTheaterMode ? -320 : 0
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-slate-900/50 backdrop-blur-md border-r border-slate-800 h-full overflow-y-auto overflow-x-hidden flex flex-col shrink-0 scrollbar-slim z-10 relative"
      style={{ whiteSpace: 'nowrap' }}
    >
      <div className="p-4 border-b border-slate-800 sticky top-0 bg-slate-900/80 backdrop-blur-md z-20">
        <h2 className="font-bold text-lg text-slate-100">{course.title}</h2>
      </div>

      <div className="flex-1 p-4 space-y-4">
        {course.modules.map((module: Module) => (
          <div key={module.id} className="select-none">
            <div 
              className="flex items-center justify-between font-semibold text-slate-300 cursor-pointer p-2 hover:bg-slate-800/50 rounded transition-colors"
              onClick={() => toggleModule(module.id)}
            >
              <span>{module.title}</span>
              <motion.div
                animate={{ rotate: expandedModules[module.id] ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </div>

            <AnimatePresence initial={false}>
              {expandedModules[module.id] && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="ml-2 mt-1 space-y-2">
                    {module.chapters.map((chapter: Chapter) => (
                      <div key={chapter.id}>
                        <div 
                          className="flex items-center text-sm font-medium text-slate-400 cursor-pointer p-2 hover:bg-slate-800/50 rounded transition-colors"
                          onClick={() => toggleChapter(chapter.id)}
                        >
                          <motion.div
                            animate={{ rotate: expandedChapters[chapter.id] ? 90 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="mr-1"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </motion.div>
                          {chapter.title}
                        </div>

                        <AnimatePresence initial={false}>
                          {expandedChapters[chapter.id] && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="ml-6 mt-1 space-y-1">
                                {chapter.topics.map((topic: Topic) => {
                                  const isActive = topic.id === activeTopicId;
                                  const isCompleted = topicProgress[topic.id]?.completed;

                                  return (
                                    <div 
                                      key={topic.id}
                                      className={`flex items-center text-sm cursor-pointer p-2 rounded transition-all duration-200 hover:scale-[1.01] ${
                                        isActive ? 'bg-teal-500/10 text-teal-400 font-medium border border-teal-500/20 shadow-[0_0_10px_rgba(20,184,166,0.1)]' : 'text-slate-400 hover:bg-slate-800/50'
                                      }`}
                                      onClick={() => setActiveTopic(module.id, chapter.id, topic.id)}
                                    >
                                      <div className="flex-1 flex items-center overflow-hidden">
                                        {getTopicIcon(topic.type)}
                                        <span className="truncate" title={topic.title}>{topic.title}</span>
                                      </div>
                                      {isCompleted && <CheckCircle2 className="w-4 h-4 text-teal-500 ml-2 shrink-0" />}
                                    </div>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.aside>
  );
};
