// Dirección del proyecto de Supabase de VoiceUp (por ejemplo https://abcdefgh.supabase.co).
// No es secreta: la clave de Claude vive en Supabase como secreto, nunca aquí.
// Basta con rellenar SUPABASE_PROJECT_URL para que funcionen a la vez las fichas automáticas
// (función song-analysis) y el chat de Abi (función abi-chat).
// También se puede dar al compilar con EXPO_PUBLIC_SUPABASE_URL.
export const SUPABASE_PROJECT_URL = '';

const base = (process.env.EXPO_PUBLIC_SUPABASE_URL || SUPABASE_PROJECT_URL).replace(/\/+$/, '');

/** Dirección de una función de Supabase, o '' si el proyecto aún no está configurado. */
export function functionUrl(name: string): string {
  return base ? `${base}/functions/v1/${name}` : '';
}
