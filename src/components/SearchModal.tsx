import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCourseStore } from '../store/courseStore';
import courseData from '../data/courseData.json';
import { Search, X, PlayCircle, FileText, HelpCircle } from 'lucide-react';
import type { Topic } from '../types';

interface SearchResult {
  moduleTitle: string;
  chapterTitle: string;
  topic: Topic;
  moduleId: string;
  chapterId: string;
}

export const SearchModal: React.FC = () => {
  const { isSearchOpen, toggleSearch, setActiveTopic } = useCourseStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        toggleSearch();
      }
      if (e.key === 'Escape' && isSearchOpen) {
        toggleSearch(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, toggleSearch]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const flatResults: SearchResult[] = [];
    const lowerQuery = query.toLowerCase();

    courseData.course.modules.forEach(module => {
      module.chapters.forEach(chapter => {
        chapter.topics.forEach(topic => {
          if (
            topic.title.toLowerCase().includes(lowerQuery) ||
            chapter.title.toLowerCase().includes(lowerQuery) ||
            module.title.toLowerCase().includes(lowerQuery)
          ) {
            flatResults.push({
              moduleTitle: module.title,
              chapterTitle: chapter.title,
              topic,
              moduleId: module.id,
              chapterId: chapter.id
            });
          }
        });
      });
    });

    setResults(flatResults);
  }, [query]);

  const handleSelect = (res: SearchResult) => {
    setActiveTopic(res.moduleId, res.chapterId, res.topic.id);
    toggleSearch(false);
  };

  const getTopicIcon = (type: string) => {
    switch (type) {
      case 'video': return <PlayCircle className="w-4 h-4 text-teal-500" />;
      case 'notes': return <FileText className="w-4 h-4 text-indigo-400" />;
      case 'quiz': return <HelpCircle className="w-4 h-4 text-purple-400" />;
      default: return null;
    }
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-start justify-center pt-[15vh]"
            onClick={() => toggleSearch(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl w-full max-w-2xl overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center px-4 py-3 border-b border-slate-800">
                <Search className="w-5 h-5 text-slate-400 mr-3" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search for lectures, notes, or subjects... (Cmd+K)"
                  className="flex-1 bg-transparent border-none outline-none text-slate-200 placeholder-slate-500 text-lg"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                />
                <button onClick={() => toggleSearch(false)} className="p-1 hover:bg-slate-800 rounded-md text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto scrollbar-slim p-2">
                {query.trim() && results.length === 0 && (
                  <div className="p-8 text-center text-slate-500">
                    No results found for "{query}".
                  </div>
                )}
                
                {results.length > 0 && (
                  <div className="space-y-1">
                    {results.map((res, idx) => (
                      <div
                        key={`${res.topic.id}-${idx}`}
                        className="flex items-center p-3 hover:bg-slate-800/80 rounded-xl cursor-pointer transition-colors group"
                        onClick={() => handleSelect(res)}
                      >
                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center mr-4 group-hover:bg-slate-700 transition-colors">
                          {getTopicIcon(res.topic.type)}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-slate-200 font-medium">{res.topic.title}</h4>
                          <p className="text-sm text-slate-500">{res.moduleTitle} &gt; {res.chapterTitle}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {!query.trim() && (
                  <div className="p-8 text-center text-slate-500">
                    Start typing to search the syllabus...
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
