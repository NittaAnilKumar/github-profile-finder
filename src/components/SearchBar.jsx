import styles from './SearchBar.module.css'

export default function SearchBar({ query, setQuery, onSearch, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch()
  }

  return (
    <form onSubmit={handleSubmit} className={styles.wrap}>
      <div className={styles.box}>
        <span className={styles.prefix}>github.com /</span>
        <input
          className={styles.input}
          placeholder="username"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          autoFocus
        />
        <button
          className={styles.btn}
          type="submit"
          disabled={loading || !query.trim()}
        >
          {loading ? '...' : 'SEARCH'}
        </button>
      </div>
    </form>
  )
}
