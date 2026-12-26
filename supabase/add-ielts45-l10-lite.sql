-- Урок 10 (IELTS 4–5), облегчённая версия. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-ielts45-l10-language-lite','english','lesson','IELTS 4–5 · Урок 10 (лёгкая версия) · People’s lives: слова, spelling, Review','band 4–5','materials/english/en-ielts45-l10-language-lite/',0)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
