import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, Square, SkipForward, SkipBack, Loader2 } from 'lucide-react';

interface FloatingControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onNext: () => void;
  onPrev: () => void;
  isVisible: boolean;
  isLoadingAudio: boolean;
  progress: string;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  isPlaying,
  onPlay,
  onPause,
  onStop,
  onNext,
  onPrev,
  isVisible,
  isLoadingAudio,
  progress
}) => {
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-10 duration-500">
      <div className="bg-slate-900 text-white rounded-full px-6 py-4 flex items-center gap-6 shadow-2xl border border-slate-700 backdrop-blur-sm bg-opacity-95">
        <div className="flex items-center gap-2">
           <Button 
            variant="ghost" 
            size="icon" 
            onClick={onPrev}
            className="hover:bg-slate-800 text-slate-300 rounded-full"
          >
            <SkipBack className="h-5 w-5" />
          </Button>

          {isPlaying ? (
            <Button 
              size="icon" 
              onClick={onPause}
              className="bg-white text-slate-900 hover:bg-slate-200 rounded-full h-12 w-12"
            >
              <Pause className="h-6 w-6" />
            </Button>
          ) : (
            <Button 
              size="icon" 
              onClick={onPlay}
              disabled={isLoadingAudio}
              className="bg-primary hover:bg-indigo-600 rounded-full h-12 w-12"
            >
              {isLoadingAudio ? (
                <Loader2 className="h-6 w-6 animate-spin text-white" />
              ) : (
                <Play className="h-6 w-6" />
              )}
            </Button>
          )}

          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onNext}
            className="hover:bg-slate-800 text-slate-300 rounded-full"
          >
            <SkipForward className="h-5 w-5" />
          </Button>
        </div>

        <div className="h-8 w-px bg-slate-700" />

        <div className="flex items-center gap-4">
          <span className="text-xs font-medium font-body text-slate-400 tracking-wider">
            {progress}
          </span>
          <Button 
            variant="destructive" 
            size="icon" 
            onClick={onStop}
            className="rounded-full h-9 w-9 bg-red-500 hover:bg-red-600"
          >
            <Square className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
