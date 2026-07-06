import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TopicProgress {
  completed: boolean;
  watchTimeSeconds: number;
}

interface CourseState {
  activeModuleId: string | null;
  activeChapterId: string | null;
  activeTopicId: string | null;
  topicProgress: Record<string, TopicProgress>;
  
  isTheaterMode: boolean;
  isSearchOpen: boolean;

  setActiveTopic: (moduleId: string, chapterId: string, topicId: string) => void;
  updateVideoProgress: (topicId: string, watchTimeSeconds: number) => void;
  markTopicCompleted: (topicId: string) => void;
  toggleTheaterMode: () => void;
  toggleSearch: (isOpen?: boolean) => void;
}

export const useCourseStore = create<CourseState>()(
  persist(
    (set) => ({
      activeModuleId: null,
      activeChapterId: null,
      activeTopicId: null,
      topicProgress: {},
      isTheaterMode: false,
      isSearchOpen: false,

      setActiveTopic: (moduleId, chapterId, topicId) =>
        set({ activeModuleId: moduleId, activeChapterId: chapterId, activeTopicId: topicId }),

      updateVideoProgress: (topicId, watchTimeSeconds) =>
        set((state) => ({
          topicProgress: {
            ...state.topicProgress,
            [topicId]: {
              ...state.topicProgress[topicId],
              watchTimeSeconds,
              // Keep completed true if it was already true
              completed: state.topicProgress[topicId]?.completed || false,
            },
          },
        })),

      markTopicCompleted: (topicId) =>
        set((state) => ({
          topicProgress: {
            ...state.topicProgress,
            [topicId]: {
              ...state.topicProgress[topicId],
              watchTimeSeconds: state.topicProgress[topicId]?.watchTimeSeconds || 0,
              completed: true,
            },
          },
        })),

      toggleTheaterMode: () =>
        set((state) => ({ isTheaterMode: !state.isTheaterMode })),

      toggleSearch: (isOpen) =>
        set((state) => ({ isSearchOpen: isOpen !== undefined ? isOpen : !state.isSearchOpen })),
    }),
    {
      name: 'edtech-course-storage',
    }
  )
);
