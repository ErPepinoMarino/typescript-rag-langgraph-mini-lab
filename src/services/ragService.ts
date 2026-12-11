import { search } from './retrievalService.js';
import { buildContext } from './contextBuilder.js';
import { generateAnswer } from './generationService.js';

//Responde una pregunta usando RAG
export async function askQuestion(query: string): Promise<string> {
  // Fail fast: validar query vacía
  if (query.trim().length === 0) {
    throw new Error('La consulta no puede estar vacía');
  }

  // Buscar documentos similares
  const results = await search(query);

  // Si no hay documentos embebidos, nada.
  if (results.length === 0) {
    throw new Error(
      'No hay documentos embebidos. Ejecuta la opción 1 primero.',
    );
  }

  // Top-1; buildContext aplica el umbral de similitud y el truncado
  const context = buildContext(results);
  const answer = await generateAnswer(context, query);

  return answer;
}
