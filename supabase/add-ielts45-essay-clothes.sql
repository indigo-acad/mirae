-- Эссе по абзацам (Writing Task 2, Fashion and design). Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-ielts45-essay-clothes','english','lesson','IELTS 4–5 · Эссе по абзацам · Fashion and design: Clothes and character (Writing Task 2)','band 4–5','materials/english/en-ielts45-essay-clothes/',0)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
