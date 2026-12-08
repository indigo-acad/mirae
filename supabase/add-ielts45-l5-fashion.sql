-- Урок «IELTS 4–5 · Урок 5 · Fashion and design (Reading Section 3)»: добавить в каталог. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-ielts45-l5-fashion','english','lesson','IELTS 4–5 · Урок 5 · Fashion and design (Reading Section 3)','band 4–5','materials/english/en-ielts45-l5-fashion/',0)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
