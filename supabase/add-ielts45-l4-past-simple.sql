-- Урок «IELTS 4–5 · Урок 4 · Past Simple & People’s lives (Unit 04 + Unit 2)»: добавить в каталог. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-ielts45-l4-past-simple','english','lesson','IELTS 4–5 · Урок 4 · Past Simple & People’s lives (Unit 04 + Unit 2)','band 4–5','materials/english/en-ielts45-l4-past-simple/',0)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
