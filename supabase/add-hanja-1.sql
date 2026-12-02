-- Курс «Ханча», урок 1 (人): добавить в каталог материалов, чтобы его можно было назначать ученикам.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('lesson-h1-ren','course','lesson','한자 · 1 · 人 · человек и первые 12 знаков','ханча','lesson.html?l=h1-ren',70)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
