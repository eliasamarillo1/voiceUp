# Poner en marcha el análisis automático y el chat de Abi

Son unos 20 minutos y se hace **una sola vez**. Al terminar, cualquier canción que busques tendrá su
ficha automática (estructura, tonos, tesitura y recursos vocales) y Abi podrá responder dudas.

Hay dos cuentas: **Claude** (la IA que analiza, se paga por uso) y **Supabase** (el pequeño servidor
que guarda la clave y las fichas, gratis). La clave de Claude **nunca** va en la web, en el
repositorio ni en ningún chat: solo dentro de Supabase.

## 1. Clave de Claude (platform.claude.com)

1. Entra en https://platform.claude.com y crea una cuenta (es distinta de la de claude.ai).
2. *Billing*: añade saldo (con 5 $ hay para muchas canciones).
3. *Limits*: pon un **límite de gasto mensual** bajo, por ejemplo 5 $. Es la protección de verdad.
4. *API keys → Create key*. Cópiala y tenla a mano para el paso 3. No la pegues en ningún chat.

## 2. Proyecto de Supabase (supabase.com)

1. Entra en https://supabase.com, crea una cuenta y un proyecto nuevo (plan *Free*).
   Nombre: `voiceup`. Región: la más cercana (por ejemplo, *West EU*).
2. Cuando termine de crearse, ve a *Project Settings → Data API* (o pulsa *Connect* arriba) y copia la **Project URL**
   (parece `https://abcdefgh.supabase.co`). Esta dirección **no es secreta**.

## 3. Guardar la clave en Supabase

*Edge Functions → Secrets → Add new secret*.
- Nombre: `ANTHROPIC_API_KEY`
- Valor: la clave del paso 1.

## 4. Crear la tabla de fichas

*SQL Editor → New query*. Pega el contenido de [`sql/song_analyses.sql`](sql/song_analyses.sql)
y pulsa *Run*. Así cada canción se analiza (y se paga) una sola vez.

## 5. Subir las dos funciones

Para cada una: *Edge Functions → Deploy a new function → Via editor*, pon el nombre exacto, borra
el ejemplo, pega el código y pulsa *Deploy*. Después, en la pestaña *Details* de la función,
**desactiva *Enforce JWT verification*** y guarda (la web no inicia sesión).

| Nombre de la función | Código que hay que pegar |
| --- | --- |
| `song-analysis` | [`functions/song-analysis/index.ts`](functions/song-analysis/index.ts) |
| `abi-chat` | [`functions/abi-chat/index.ts`](functions/abi-chat/index.ts) |

## 6. Conectar la web

Pasa la **Project URL** del paso 2 a Claude en el hilo de VoiceUp (o ponla tú en
`SUPABASE_PROJECT_URL` de `src/lib/supabaseConfig.ts`). Con eso se vuelve a publicar la web y
ya funciona todo.

## Qué cuesta

- Buscar canciones, calcular tono y tempo del fragmento, y los enlaces a Spotify/YouTube/Genius: gratis.
- Ficha nueva de una canción (Claude Opus 5.5 con hasta 3 búsquedas web): unos céntimos, solo la
  primera vez. Después sale guardada.
- Chat de Abi (Claude Haiku 5.5): fracciones de céntimo por pregunta.

## Protecciones que ya trae

- Las funciones solo responden a la web publicada y a `localhost`.
- Fichas: máximo 3 nuevas por minuto y persona, y 200 al día en total.
- Abi: máximo 8 preguntas por minuto y persona, con mensajes cortos.
- Y por encima de todo, el límite de gasto del paso 1.

Más detalles: [CANCIONES.md](CANCIONES.md) (fichas) y [README.md](README.md) (Abi).
