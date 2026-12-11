import openai from '../lib/openai.js';

export const NO_CONTEXT_ANSWER =
  'No he encontrado información sobre eso en los documentos cargados.';

//Genera una respuesta usando OpenAI basada en un contexto y una pregunta.
export async function generateAnswer(
  context: string,
  question: string,
): Promise<string> {
  // Sin contexto relevante no se llama al LLM: alucinaría sin material.
  if (context.trim() === '') {
    return NO_CONTEXT_ANSWER;
  }

  const response = await openai.chat.completions.create({
    //usamos llm 4o, obviamente no el de embeddings
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `Responde la pregunta usando solo el siguiente contexto. Si el contexto no contiene la respuesta, dilo.\n\n${context}`,
      },
      {
        role: 'user',
        content: question,
      },
    ],
  });

  const answer = response.choices[0]?.message?.content;
  if (!answer) {
    throw new Error('OpenAI no generó una respuesta.');
  }

  return answer;
}
