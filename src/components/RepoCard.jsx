import Icon from './Icon'
import { LANG_COLORS, formatNumber } from '../utils/helpers'
import styles from './RepoCard.module.css'

export default function RepoCard({ repo }) {
  const langColor = LANG_COLORS[repo.language] || '#8b949e'

  return (
    <a
      className={styles.card}
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
    >
      <div className={styles.name}>📁 {repo.name}</div>
      <div className={styles.desc}>
        {repo.description || 'No description provided.'}
      </div>
      <div className={styles.meta}>
        {repo.language && (
          <>
            <div className={styles.langDot} style={{ background: langColor }} />
            <span className={styles.lang}>{repo.language}</span>
          </>
        )}
        <span className={styles.stat}>
          <Icon name="star" /> {formatNumber(repo.stargazers_count)}
        </span>
        <span className={styles.stat}>
          <Icon name="fork" /> {formatNumber(repo.forks_count)}
        </span>
      </div>
    </a>
  )
}
