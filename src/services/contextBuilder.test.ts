import { describe, expect, it } from 'vitest';
import { buildContext } from './contextBuilder.js';
import type { SearchResult } from '../rag/types.js';

function result(score: number, text = 'texto del documento'): SearchResult {
  return { document: { id: 'doc', text, embedding: [] }, score };
}

describe('buildContext', () => {
  it('devuelve vacío si no hay resultados', () => {
    expect(buildContext([])).toBe('');
  });

  it('devuelve vacío si el mejor score no supera el umbral', () => {
    expect(buildContext([result(0.24)])).toBe('');
  });

  it('usa el top-1 truncado a 600 palabras', () => {
    const longText = Array.from({ length: 700 }, (_, i) => `p${i}`).join(' ');

    expect(buildContext([result(0.8, longText)]).split(' ')).toHaveLength(600);
  });
});