-- Уроки 9–12 (IELTS 4–5, Unit 2 People’s lives). Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-ielts45-l9-mau-reading','english','lesson','IELTS 4–5 · Урок 9 · People’s lives: Reading 2 (Mau Piailug)','band 4–5','materials/english/en-ielts45-l9-mau-reading/',0),
  ('en-ielts45-l10-language','english','lesson','IELTS 4–5 · Урок 10 · People’s lives: слова, spelling, Review Units 1–2','band 4–5','materials/english/en-ielts45-l10-language/',0),
  ('en-ielts45-l11-listen-speak','english','lesson','IELTS 4–5 · Урок 11 · People’s lives: Listening и Speaking','band 4–5','materials/english/en-ielts45-l11-listen-speak/',0),
  ('en-ielts45-l12-writing','english','lesson','IELTS 4–5 · Урок 12 · People’s lives: Writing Task 2','band 4–5','materials/english/en-ielts45-l12-writing/',0)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
