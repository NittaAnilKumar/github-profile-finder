import { useState } from 'react'

export function useGithub() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])

  const fetchProfile = async (username) => {
    if (!username.trim()) return

    setLoading(true)
    setError('')
    setUser(null)
    setRepos([])

    try {
      const [uRes, rRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=stars&per_page=6`),
      ])

      if (!uRes.ok) {
        if (uRes.status === 404) throw new Error('USER_NOT_FOUND')
        if (uRes.status === 403) throw new Error('RATE_LIMITED')
        throw new Error('REQUEST_FAILED')
      }

      const userData = await uRes.json()
      const reposData = rRes.ok ? await rRes.json() : []

      setUser(userData)
      setRepos(reposData.filter((r) => !r.fork).slice(0, 6))
    } catch (err) {
      const msg = err.message
      if (msg === 'USER_NOT_FOUND')
        setError(`// ERROR 404 — User "${username}" not found on GitHub`)
      else if (msg === 'RATE_LIMITED')
        setError(`// ERROR 403 — API rate limit exceeded. Try again in a moment.`)
      else
        setError(`// ERROR — Unable to fetch profile. Check the username and try again.`)
    } finally {
      setLoading(false)
    }
  }

  return { loading, error, user, repos, fetchProfile }
}
