"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ArticleInput } from './ArticleInput';
import { ArticleDisplay } from './ArticleDisplay';
import { FloatingControls } from './FloatingControls';
import { ArticleData, ReadingSegment } from '@/lib/types';
import { toast } from '@/hooks/use-toast';

export const ReaderContainer: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [articleData, setArticleData] = useState<ArticleData | null>(null);
  const [segments, setSegments] = useState<ReadingSegment[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentAudioUrl = useRef<string | null>(null);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleScrapeArticle = async (url: string) => {
    setIsLoading(true);
    setArticleData(null);
    stopPlayback();

    try {
      const response = await fetch(`/api/scrape?url=${encodeURIComponent(url)}`);
      const data = await response.json();

      if (data.error) {
        toast({ title: 'Error', description: data.error, variant: 'destructive' });
        return;
      }

      setArticleData(data);
      
      // Prepare segments for reading
      const newSegments: ReadingSegment[] = [
        { teks: data.judul, id: 'teks-0' }
      ];

      data.konten.forEach((item: any, index: number) => {
        if (item.tipe === 'teks') {
          newSegments.push({ 
            teks: item.isi, 
            id: `teks-${index + 1}` 
          });
        }
      });

      setSegments(newSegments);
      setCurrentIndex(-1);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to contact server.', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const playSegment = async (index: number) => {
    if (index >= segments.length) {
      stopPlayback();
      return;
    }

    const segment = segments[index];
    setCurrentIndex(index);
    setIsLoadingAudio(true);

    try {
      // Fetch TTS audio for this segment
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: segment.teks }),
      });

      const data = await response.json();

      if (data.error) throw new Error(data.error);

      // Scroll into view
      const element = document.getElementById(segment.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // Play the audio
      if (audioRef.current) {
        audioRef.current.pause();
      }

      currentAudioUrl.current = data.audioDataUri;
      audioRef.current = new Audio(data.audioDataUri);
      
      audioRef.current.onended = () => {
        playSegment(index + 1);
      };

      audioRef.current.oncanplaythrough = () => {
        setIsLoadingAudio(false);
        setIsPlaying(true);
        audioRef.current?.play();
      };

      audioRef.current.onerror = () => {
        toast({ title: 'Error', description: 'Audio playback failed.', variant: 'destructive' });
        setIsLoadingAudio(false);
        stopPlayback();
      };
    } catch (error: any) {
      toast({ title: 'Error', description: error.message || 'Failed to generate speech.', variant: 'destructive' });
      setIsLoadingAudio(false);
      setIsPlaying(false);
    }
  };

  const startPlayback = () => {
    if (isPaused && audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
      setIsPaused(false);
      return;
    }

    const nextIdx = currentIndex === -1 ? 0 : currentIndex;
    playSegment(nextIdx);
  };

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      setIsPaused(true);
    }
  };

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentIndex(-1);
  };

  const nextSegment = () => {
    if (currentIndex < segments.length - 1) {
      playSegment(currentIndex + 1);
    }
  };

  const prevSegment = () => {
    if (currentIndex > 0) {
      playSegment(currentIndex - 1);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <ArticleInput onProcess={handleScrapeArticle} isLoading={isLoading} />

      {articleData && (
        <ArticleDisplay 
          data={articleData} 
          currentSegmentId={currentIndex >= 0 ? segments[currentIndex]?.id : null} 
        />
      )}

      <FloatingControls 
        isVisible={!!articleData}
        isPlaying={isPlaying}
        isLoadingAudio={isLoadingAudio}
        onPlay={startPlayback}
        onPause={pausePlayback}
        onStop={stopPlayback}
        onNext={nextSegment}
        onPrev={prevSegment}
        progress={currentIndex === -1 ? 'Ready to read' : `${currentIndex + 1} / ${segments.length}`}
      />
    </div>
  );
};
