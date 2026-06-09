'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getAllArticles } from '@/lib/academyData';
import { useLearningProgress } from '@/hooks/useLearningProgress';
import styles from './page.module.css';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ArticlePage({ params }: PageProps) {
  const resolvedParams = use(params);
  const article = getArticleBySlug(resolvedParams.slug);
  const { markAsComplete, isCompleted } = useLearningProgress();

  if (!article) {
    notFound();
  }

  const allArticles = getAllArticles();
  const currentIndex = allArticles.findIndex(a => a.slug === article.slug);
  const nextArticle = allArticles[currentIndex + 1];

  return (
    <div className={styles.container}>
      <nav className={styles.breadcrumb}>
        <Link href="/learn">Academy</Link>
        <span className={styles.separator}>/</span>
        <span className={styles.active}>{article.category}</span>
      </nav>

      <header className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.category}>{article.category}</span>
          <span className={styles.dot}>•</span>
          <span className={styles.duration}>{article.duration}</span>
          <span className={styles.dot}>•</span>
          <span className={`${styles.difficulty} ${styles[article.difficulty.toLowerCase()]}`}>
            {article.difficulty}
          </span>
        </div>
        <h1 className={styles.title}>{article.title}</h1>
      </header>

      <main className={styles.content}>
        <div className={styles.articleBody}>
          {/* In a real app, we'd use a markdown renderer here */}
          {article.content.split('\n').map((line, i) => {
            if (line.startsWith('# ')) return <h1 key={i}>{line.replace('# ', '')}</h1>;
            if (line.startsWith('## ')) return <h2 key={i}>{line.replace('## ', '')}</h2>;
            if (line.startsWith('- ')) return <li key={i}>{line.replace('- ', '')}</li>;
            if (line.startsWith('> [!')) {
              const type = line.match(/\[!(.*)\]/)?.[1] || 'NOTE';
              return (
                <div key={i} className={`${styles.alert} ${styles[type.toLowerCase()]}`}>
                  {line.split(']')[1]}
                </div>
              );
            }
            if (line.trim() === '') return <br key={i} />;
            return <p key={i}>{line}</p>;
          })}
        </div>

        <div className={styles.actions}>
          {!isCompleted(article.slug) ? (
            <button 
              className={styles.completeBtn}
              onClick={() => markAsComplete(article.slug)}
            >
              Mark as Complete
            </button>
          ) : (
            <div className={styles.completedStatus}>
              <span className={styles.check}>✓</span> Lesson Completed
            </div>
          )}
        </div>

        {nextArticle && (
          <div className={styles.nextLesson}>
            <span className={styles.nextLabel}>Next Lesson</span>
            <Link href={`/learn/${nextArticle.slug}`} className={styles.nextCard}>
              <div className={styles.nextIcon}>{nextArticle.icon}</div>
              <div className={styles.nextInfo}>
                <h4 className={styles.nextTitle}>{nextArticle.title}</h4>
                <p className={styles.nextDesc}>{nextArticle.description}</p>
              </div>
              <span className={styles.arrow}>→</span>
            </Link>
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <Link href="/learn" className={styles.backBtn}>
          ← Back to Academy
        </Link>
      </footer>
    </div>
  );
}
