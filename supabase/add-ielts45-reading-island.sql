-- IELTS 4–5: чтение The Island School. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-ielts45-reading-island','english','lesson','IELTS 4–5 · Reading · The Island School (чтение по словам)','band 4–5','materials/english/en-ielts45-reading-island/',0)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
