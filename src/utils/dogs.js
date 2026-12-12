const API = 'https://dog.ceo/api'
const MAX_REQUESTS = 4

// Image URLs look like https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg
// The folder name is the breed, written as "breed-subbreed".
export function breedFromUrl(url) {
  const match = /\/breeds\/([^/]+)\//.exec(url)
  if (!match) return null
  const slug = match[1].toLowerCase()
  const name = slug
    .split('-')
    .reverse()
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
  return { id: slug, name }
}

// Asks the Dog API for random pictures until there is one picture for
// `count` different breeds, so no two cards show the same kind of dog.
export async function fetchDogs(count, signal) {
  const dogs = new Map()

  for (let request = 0; request < MAX_REQUESTS && dogs.size < count; request += 1) {
    const response = await fetch(`${API}/breeds/image/random/${Math.min(50, count * 2)}`, { signal })
    if (!response.ok) throw new Error(`The Dog API answered with status ${response.status}.`)

    const body = await response.json()
    if (body.status !== 'success' || !Array.isArray(body.message)) {
      throw new Error('The Dog API sent back something unexpected.')
    }

    for (const image of body.message) {
      const breed = breedFromUrl(image)
      if (breed && !dogs.has(breed.id) && dogs.size < count) {
        dogs.set(breed.id, { ...breed, image })
      }
    }
  }

  if (dogs.size < count) throw new Error('Could not find enough different dogs. Please try again.')
  return [...dogs.values()]
}
