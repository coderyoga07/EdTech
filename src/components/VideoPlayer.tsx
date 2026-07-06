import React, { useRef, useState, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { useCourseStore } from '../store/courseStore';
import type { VideoTopic } from '../types';
import { Maximize, Minimize } from 'lucide-react';

interface VideoPlayerProps {
  topic: VideoTopic;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ topic }) => {
  const playerRef = useRef<ReactPlayer>(null);
  const { topicProgress, updateVideoProgress, markTopicCompleted, isTheaterMode, toggleTheaterMode } = useCourseStore();
  
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);

  // Resume playback from saved time
  const savedProgress = topicProgress[topic.id];
  const startTime = savedProgress?.watchTimeSeconds || 0;
  const [hasSeeked, setHasSeeked] = useState(false);

  useEffect(() => {
    setHasSeeked(false);
  }, [topic.id]);

  const handleReady = () => {
    if (!hasSeeked && startTime > 0 && playerRef.current) {
      playerRef.current.seekTo(startTime, 'seconds');
      setHasSeeked(true);
    }
  };

  const handleProgress = (state: { played: number; playedSeconds: number; loaded: number; loadedSeconds: number }) => {
    updateVideoProgress(topic.id, state.playedSeconds);
    if (state.played > 0.9 && !savedProgress?.completed) {
      markTopicCompleted(topic.id);
    }
  };

  const speeds = [1, 1.5, 2];

  return (
    <div className="flex flex-col bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-800 transition-all duration-300">
      <div className="relative aspect-video w-full bg-black group">
        <ReactPlayer
          ref={playerRef}
          url={topic.videoUrl}
          width="100%"
          height="100%"
          playing={isPlaying}
          controls={true}
          playbackRate={playbackRate}
          onReady={handleReady}
          onProgress={handleProgress}
          onEnded={() => markTopicCompleted(topic.id)}
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
          config={{
            youtube: {
              playerVars: { showinfo: 1 }
            }
          }}
        />
        <button
          onClick={toggleTheaterMode}
          className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur text-slate-300 p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:text-white hover:bg-slate-800 transition-all z-10"
          title={isTheaterMode ? "Exit Theater Mode" : "Theater Mode"}
        >
          {isTheaterMode ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
        </button>
      </div>
      
      <div className="p-4 bg-slate-900/80 backdrop-blur-md text-white flex justify-between items-center border-t border-slate-800">
        <div>
          <h3 className="font-semibold text-lg text-slate-200">{topic.title}</h3>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-slate-400 font-medium">Speed:</span>
          <div className="flex bg-slate-800/80 rounded-lg p-1 border border-slate-700/50 shadow-inner">
            {speeds.map(speed => (
              <button
                key={speed}
                onClick={() => setPlaybackRate(speed)}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-all duration-200 ${
                  playbackRate === speed 
                    ? 'bg-teal-500/20 text-teal-400 shadow-sm' 
                    : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-300'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
