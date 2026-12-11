//Posiblemente el helper más chorra del proyecto, preparamos el context.
import type { SearchResult } from '../rag/types.js';

const MAX_WORDS = 600;
// Umbral calibrado con este corpus y text-embedding-3-small:
// consultas fuera de tema puntúan < 0.25; consultas relevantes, > 0.7.
const MIN_SCORE = 0.4;

function truncateText(text: string, maxWords: number): string {
  return text.split(' ').slice(0, maxWords).join(' ');
}

export function buildContext(results: SearchResult[]): string {
  const topResult = results[0];
  if (!topResult || topResult.score < MIN_SCORE) {
    return '';
  }

  return truncateText(topResult.document.text, MAX_WORDS);
}
