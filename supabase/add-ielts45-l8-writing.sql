-- Урок «IELTS 4–5 · Урок 8 · Writing Task 2»: добавить в каталог. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-ielts45-l8-writing','english','lesson','IELTS 4–5 · Урок 8 · Writing Task 2','band 4–5','materials/english/en-ielts45-l8-writing/',0)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
