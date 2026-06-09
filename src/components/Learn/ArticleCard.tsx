import React from 'react';
import Link from 'next/link';
import styles from './ArticleCard.module.css';

export type ArticleDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

interface ArticleCardProps {
  slug: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  difficulty: ArticleDifficulty;
  icon?: string;
  isCompleted?: boolean;
  featured?: boolean;
}

export default function ArticleCard({
  slug,
  title,
  description,
  category,
  duration,
  difficulty,
  icon,
  isCompleted = false,
  featured = false
}: ArticleCardProps) {
  const diffClass = styles[`diff${difficulty}`];

  return (
    <Link href={`/learn/${slug}`} className={`${styles.card} ${featured ? styles.featured : ''}`}>
      <div className={styles.top}>
        <div className={styles.categoryBadge}>{category}</div>
        <div className={styles.durationBadge}>{duration}</div>
      </div>
      
      <div className={styles.content}>
        {icon && <div className={styles.iconWrapper}>{icon}</div>}
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.footer}>
        <div className={`${styles.difficulty} ${diffClass}`}>{difficulty}</div>
        {isCompleted && (
          <div className={styles.completedBadge}>
            <span className={styles.checkIcon}>✓</span> Completed
          </div>
        )}
      </div>
    </Link>
  );
}
