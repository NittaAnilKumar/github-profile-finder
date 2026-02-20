import { useState } from 'react'
import Background from './components/Background'
import SearchBar from './components/SearchBar'
import ProfileCard from './components/ProfileCard'
import { useGithub } from './hooks/useGithub'
import styles from './App.module.css'

export default function App() {
  const [query, setQuery] = useState('')
  const { loading, error, user, repos, fetchProfile } = useGithub()

  const handleSearch = () => fetchProfile(query)

  return (
    <div className={styles.app}>
      <Background />

      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          {/* <span className={styles.headerTag}>// open source intelligence</span> */}
          <h1 className={styles.title}>
            GH Profile<br />Finder
          </h1>
          <p className={styles.subtitle}>
            Search any GitHub user &amp; inspect their digital footprint
          </p>
        </header>

        {/* Search */}
        <SearchBar
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          loading={loading}
        />

        {/* States */}
        {loading && (
          <div className={styles.loading}>
            FETCHING_DATA
            <span className={styles.dots}>
              <span>.</span><span>.</span><span>.</span>
            </span>
          </div>
        )}

        {error && <div className={styles.error}>{error}</div>}

        {user && <ProfileCard user={user} repos={repos} />}

        {!user && !loading && !error && (
          <div className={styles.placeholder}>ENTER A USERNAME TO BEGIN_</div>
        )}
      </div>
    </div>
  )
}
