-- ============================================================
-- DASTAN X-TECH · Aperturas del chat (23-dic-2026)
-- Ejecutar en el SQL Editor ANTES de publicar el cambio.
-- Se puede ejecutar más de una vez sin romper nada.
-- ============================================================
alter table public.eventos_web drop constraint if exists eventos_web_tipo_check;
alter table public.eventos_web add constraint eventos_web_tipo_check
  check (tipo in ('click_whatsapp', 'click_email', 'generate_lead', 'visita_utm', 'abrir_chat'));

-- Aperturas por día desde el botón flotante (para comparar antes y después de Lex en 3D):
-- select fecha::date as dia, count(*) from public.eventos_web
-- where tipo = 'abrir_chat' group by 1 order by 1;
