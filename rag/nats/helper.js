export function pickRandomIds(allIds, max = 10) {
  if (!Array.isArray(allIds) || allIds.length === 0) {
    return [];
  }

  // Shuffle (Fisher–Yates would be better later)
  const shuffled = [...allIds].sort(() => Math.random() - 0.5);

  // Decide how many images to return (RAG decides)
  const count = Math.floor(Math.random() * max) + 1;

  return shuffled.slice(0, Math.min(count, shuffled.length));
}

