export type TopicType = 'video' | 'notes' | 'quiz' | 'doubts';

export interface BaseTopic {
  id: string;
  title: string;
  type: TopicType;
}

export interface VideoTopic extends BaseTopic {
  type: 'video';
  videoUrl: string;
  duration: string;
}

export interface NotesTopic extends BaseTopic {
  type: 'notes';
  contentUrl: string;
}

export interface QuizTopic extends BaseTopic {
  type: 'quiz';
  questions: {
    id: string;
    text: string;
    options: string[];
    correctAnswerIndex: number;
  }[];
}

export type Topic = VideoTopic | NotesTopic | QuizTopic;

export interface Chapter {
  id: string;
  title: string;
  topics: Topic[];
}

export interface Module {
  id: string;
  title: string;
  chapters: Chapter[];
}

export interface Course {
  id: string;
  title: string;
  modules: Module[];
}

export interface CourseData {
  course: Course;
}
