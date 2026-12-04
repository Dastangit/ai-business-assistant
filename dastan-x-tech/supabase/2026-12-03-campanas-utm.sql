-- ============================================================
-- DASTAN X-TECH · Visitas y contactos por campaña UTM (3-dic-2026)
-- Ejecutar en el SQL Editor ANTES de publicar el cambio.
-- Se puede ejecutar más de una vez sin romper nada.
-- ============================================================
alter table public.eventos_web add column if not exists campana text;

alter table public.eventos_web drop constraint if exists eventos_web_tipo_check;
alter table public.eventos_web add constraint eventos_web_tipo_check
  check (tipo in ('click_whatsapp', 'click_email', 'generate_lead', 'visita_utm'));

-- Resumen por vídeo: aparece en Table Editor como «resumen_campanas»
create or replace view public.resumen_campanas with (security_invoker = true) as
select campana,
       count(*) filter (where tipo = 'visita_utm')     as visitas,
       count(*) filter (where tipo = 'click_whatsapp') as clics_whatsapp,
       count(*) filter (where tipo = 'click_email')    as clics_correo,
       max(fecha) as ultima
from public.eventos_web
where campana is not null
group by campana
order by visitas desc;

revoke all on public.resumen_campanas from anon, authenticated;
