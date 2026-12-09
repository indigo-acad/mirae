-- Уроки 6, 7, 8 (IELTS 4–5, Fashion and design). Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-ielts45-l6-time-conjunctions','english','lesson','IELTS 4–5 · Урок 6 · Language: слова, грамматика, Review','band 4–5','materials/english/en-ielts45-l6-time-conjunctions/',0),
  ('en-ielts45-l7-skills','english','lesson','IELTS 4–5 · Урок 7 · Listening и Speaking','band 4–5','materials/english/en-ielts45-l7-skills/',0),
  ('en-ielts45-l8-writing','english','lesson','IELTS 4–5 · Урок 8 · Writing Task 2','band 4–5','materials/english/en-ielts45-l8-writing/',0)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;

-- убрать старый урок 8 (если его запускали ранее):
delete from public.materials where id='en-ielts45-l8-continuation';
