'use client';

import { useState, useEffect } from 'react';
import { getAllArticles } from '@/lib/academyData';

const STORAGE_KEY = 'mdb_academy_progress';

export function useLearningProgress() {
  const [completedSlugs, setCompletedSlugs] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setCompletedSlugs(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse academy progress', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save progress to localStorage whenever it changes
  const markAsComplete = (slug: string) => {
    setCompletedSlugs(prev => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const isCompleted = (slug: string) => completedSlugs.includes(slug);

  const getProgressStats = () => {
    const allArticles = getAllArticles();
    const total = allArticles.length;
    const completed = completedSlugs.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      completed,
      percentage
    };
  };

  const getNextLesson = () => {
    const allArticles = getAllArticles();
    return allArticles.find(a => !completedSlugs.includes(a.slug)) || allArticles[0];
  };

  return {
    completedSlugs,
    markAsComplete,
    isCompleted,
    getProgressStats,
    getNextLesson,
    isLoaded
  };
}
