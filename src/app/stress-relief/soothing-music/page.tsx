// src/app/stress-relief/soothing-music/page.tsx
"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { MUSIC_TRACKS, STRESS_RELIEF_ACTIVITIES } from '@/lib/constants';
import type { MusicTrack } from '@/lib/types';
import { ArrowLeft, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SoothingMusicPage() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);
  const activityInfo = STRESS_RELIEF_ACTIVITIES.find(a => a.id === 'soothing-music');
  const currentTrack: MusicTrack = MUSIC_TRACKS[currentTrackIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    // When track changes, update src, load, and play if it was playing.
    audio.src = currentTrack.audioSrc;
    audio.load();
    if (isPlaying) {
        audio.play().catch(e => console.error("Audio play failed on track change:", e));
    }

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => handleNextTrack();

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrackIndex]);


  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % MUSIC_TRACKS.length);
    // Don't set isPlaying here, the effect will handle it.
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex((prevIndex) => (prevIndex - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length);
     // Don't set isPlaying here, the effect will handle it.
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
    if (value[0] > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
        audioRef.current.currentTime = value[0];
        setCurrentTime(value[0]);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!activityInfo) {
    return (
      <AppLayout>
        <PageTitle>Error</PageTitle>
        <p>Soothing Music activity information not found.</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-6">
        <Button asChild variant="outline" size="sm">
          <Link href="/stress-relief">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Stress Relief
          </Link>
        </Button>
      </div>
      
      <PageTitle>{activityInfo.name}</PageTitle>
      <p className="mb-10 text-lg text-muted-foreground max-w-2xl">
        Select a track, close your eyes, and let the calming sounds wash over you.
      </p>

      <Card className="w-full max-w-md mx-auto shadow-xl overflow-hidden bg-card/80 backdrop-blur-sm">
        <CardHeader className="p-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="relative w-full h-64"
            >
              <Image
                src={currentTrack.coverImage || `https://placehold.co/400x400.png`}
                alt={currentTrack.title}
                layout="fill"
                objectFit="cover"
                data-ai-hint={!currentTrack.coverImage ? currentTrack.iconHint : undefined}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            </motion.div>
          </AnimatePresence>
        </CardHeader>
        <CardContent className="p-6 text-center space-y-4">
            <AnimatePresence mode="wait">
                 <motion.div
                    key={currentTrack.id + '-title'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    >
                    <CardTitle className="text-2xl">{currentTrack.title}</CardTitle>
                    <CardDescription>{currentTrack.artist}</CardDescription>
                </motion.div>
            </AnimatePresence>

          <div className="space-y-2">
             <Slider
                value={[currentTime]}
                max={duration || 100}
                onValueChange={handleSeek}
                className="w-full"
                aria-label="Track progress"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex justify-center items-center gap-6">
            <Button onClick={handlePrevTrack} variant="ghost" size="icon" className="rounded-full">
              <SkipBack className="h-6 w-6" />
            </Button>
            <Button onClick={togglePlayPause} variant="default" size="icon" className="h-16 w-16 rounded-full shadow-lg">
              {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
            </Button>
            <Button onClick={handleNextTrack} variant="ghost" size="icon" className="rounded-full">
              <SkipForward className="h-6 w-6" />
            </Button>
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-2 flex items-center gap-4">
          <Button onClick={() => setIsMuted(!isMuted)} variant="ghost" size="icon" className="rounded-full">
            {isMuted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </Button>
          <Slider
            value={[isMuted ? 0 : volume]}
            max={1}
            step={0.05}
            onValueChange={handleVolumeChange}
            className="w-full"
            aria-label="Volume control"
          />
        </CardFooter>
      </Card>

      <audio ref={audioRef} src={currentTrack.audioSrc} preload="metadata" />
    </AppLayout>
  );
}
