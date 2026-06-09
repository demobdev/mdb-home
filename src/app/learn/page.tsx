'use client';

import React from 'react';
import Link from 'next/link';
import ArticleCard from '@/components/Learn/ArticleCard';
import { ACADEMY_DATA } from '@/lib/academyData';
import { useLearningProgress } from '@/hooks/useLearningProgress';
import styles from './page.module.css';

export default function LearnPage() {
  const { isCompleted, getProgressStats, getNextLesson, isLoaded } = useLearningProgress();
  const stats = getProgressStats();
  const nextLesson = getNextLesson();

  // Calculate stroke-dasharray for circular chart
  // Full circle is 100 (approximately 2 * PI * R)
  const strokeDash = isLoaded ? `${stats.percentage}, 100` : '0, 100';

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <span className={styles.kicker}>MyDexBot Academy</span>
          <h1 className={styles.title}>Master Automated Trading</h1>
          <p className={styles.subtitle}>
            From wallet basics to advanced arbitrage strategies. Everything you need to win in the markets.
          </p>
          <div className={styles.searchContainer}>
            <span className={styles.searchIcon}>🔍</span>
            <input 
              type="text" 
              placeholder="Search lessons, topics, strategies..." 
              className={styles.searchInput}
            />
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {ACADEMY_DATA.map((cat) => (
          <section key={cat.name} className={styles.section}>
            <h2 className={styles.sectionTitle}>{cat.name}</h2>
            <div className={styles.grid}>
              {cat.articles.map((article) => (
                <ArticleCard 
                  key={article.slug} 
                  {...article} 
                  isCompleted={isCompleted(article.slug)}
                />
              ))}
            </div>
          </section>
        ))}
      </main>

      <aside className={styles.sidebar}>
        <div className={styles.sidebarCard}>
          <h3 className={styles.sidebarTitle}>Trending Topics</h3>
          <ul className={styles.sidebarList}>
            <li><span>📈</span> Grid Bot Strategies</li>
            <li><span>👛</span> Secure Wallet Connection</li>
            <li><span>⇄</span> Arbitrage Opportunities</li>
            <li><span>🛡️</span> Spotting Rugpulls</li>
          </ul>
        </div>

        <div className={styles.sidebarCard}>
          <h3 className={styles.sidebarTitle}>My Learning Progress</h3>
          <div className={styles.progressSummary}>
            <div className={styles.totalProgress}>
              <svg viewBox="0 0 36 36" className={styles.circularChart}>
                <path className={styles.circleBg} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path 
                  className={styles.circle} 
                  strokeDasharray={strokeDash} 
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                />
              </svg>
              <div className={styles.percentage}>{stats.percentage}%</div>
            </div>
            <div className={styles.progressDetails}>
              <p>{stats.completed} of {stats.total} lessons completed</p>
              <Link href={`/learn/${nextLesson.slug}`} className={styles.resumeBtn}>
                {stats.completed === 0 ? 'Start Learning' : 'Resume Learning'}
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.sidebarCard}>
          <h3 className={styles.sidebarTitle}>Join the Community</h3>
          <p className={styles.sidebarText}>
            Discuss strategies and learn from 50,000+ traders in our Discord.
          </p>
          <button className={styles.communityBtn}>Enter Discord</button>
        </div>
      </aside>
    </div>
  );
}
