-- Мини-урок 1급 · 문화 «한국의 12월 31일»: добавить в каталог материалов, чтобы его можно было назначать ученикам.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('lesson-k1-dec31','course','lesson','1급 · 문화 · 한국의 12월 31일','1급','lesson.html?l=k1-dec31',40)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
