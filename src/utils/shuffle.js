// Fisher-Yates shuffle. Returns a new array and leaves the original alone.
export function shuffle(items) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// Shuffles until the order really changes, so every click visibly moves the cards.
export function reshuffle(items) {
  if (items.length < 2) return [...items]
  let next = shuffle(items)
  while (next.every((item, index) => item === items[index])) {
    next = shuffle(items)
  }
  return next
}
