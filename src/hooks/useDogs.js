import { useEffect, useState } from 'react'
import { fetchDogs } from '../utils/dogs.js'

// Loads `count` dogs. Changing `round` loads a fresh set.
export function useDogs(count, round) {
  const key = `${count}-${round}`
  const [result, setResult] = useState({ key: null, dogs: [], error: null })

  useEffect(() => {
    const controller = new AbortController()

    fetchDogs(count, controller.signal)
      .then((dogs) => setResult({ key, dogs, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        const message = error instanceof TypeError ? 'Could not reach the Dog API. Check your connection.' : error.message
        setResult({ key, dogs: [], error: message })
      })

    // Ignore the answer if the player has already asked for something else.
    return () => controller.abort()
  }, [count, round, key])

  if (result.key !== key) return { status: 'loading', dogs: [], error: null }
  if (result.error) return { status: 'error', dogs: [], error: result.error }
  return { status: 'ready', dogs: result.dogs, error: null }
}
