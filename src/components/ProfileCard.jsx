import Icon from './Icon'
import RepoCard from './RepoCard'
import { formatNumber, getJoinedYear } from '../utils/helpers'
import styles from './ProfileCard.module.css'

export default function ProfileCard({ user, repos }) {
  const joinedYear = getJoinedYear(user.created_at)

  return (
    <div className={styles.card}>
      {/* Top Section */}
      <div className={styles.top}>
        <div className={styles.avatarWrap}>
          <img className={styles.avatar} src={user.avatar_url} alt={user.login} />
        </div>
        <div className={styles.info}>
          <div className={styles.name}>{user.name || user.login}</div>
          <div className={styles.login}>@{user.login}</div>
          {user.bio && <div className={styles.bio}>{user.bio}</div>}
          <div className={styles.links}>
            {user.location && (
              <span className={styles.link}>
                <Icon name="map" /> {user.location}
              </span>
            )}
            {user.company && (
              <span className={styles.link}>
                <Icon name="building" /> {user.company}
              </span>
            )}
            {user.blog && (
              <a
                className={styles.link}
                href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="link" /> {user.blog.replace(/^https?:\/\//, '')}
              </a>
            )}
            {user.twitter_username && (
              <a
                className={styles.link}
                href={`https://twitter.com/${user.twitter_username}`}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="twitter" /> @{user.twitter_username}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {[
          { label: 'Repos', value: formatNumber(user.public_repos) },
          { label: 'Followers', value: formatNumber(user.followers) },
          { label: 'Following', value: formatNumber(user.following) },
          { label: 'Gists', value: formatNumber(user.public_gists) },
        ].map((s) => (
          <div className={styles.stat} key={s.label}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Repos */}
      {repos.length > 0 && (
        <div className={styles.reposSection}>
          <div className={styles.sectionTitle}>Top Repositories</div>
          <div className={styles.reposGrid}>
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className={styles.footer}>
        <span>
          {user.hireable && <span className={styles.badge}>HIREABLE</span>}
          JOINED {joinedYear}
        </span>
        <a
          className={styles.viewBtn}
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
        >
          VIEW ON GITHUB <Icon name="external" />
        </a>
      </div>
    </div>
  )
}
