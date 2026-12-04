-- Курс ханчи: уроки 1–9 в каталог материалов, чтобы их можно было назначать ученикам. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('lesson-h1-ren','course','lesson','한자 · 1 · 人 · человек и первые 12 знаков','ханча','lesson.html?l=h1-ren',70),
  ('lesson-h2-da','course','lesson','한자 · 2 · 大 · большой','ханча','lesson.html?l=h2-da',71),
  ('lesson-h3-sheng','course','lesson','한자 · 3 · 生 · жизнь, рождаться','ханча','lesson.html?l=h3-sheng',72),
  ('lesson-h4-xue','course','lesson','한자 · 4 · 學 · учиться','ханча','lesson.html?l=h4-xue',73),
  ('lesson-h5-guo','course','lesson','한자 · 5 · 國 · страна','ханча','lesson.html?l=h5-guo',74),
  ('lesson-h6-ri','course','lesson','한자 · 6 · 日 · солнце, день','ханча','lesson.html?l=h6-ri',75),
  ('lesson-h7-jia','course','lesson','한자 · 7 · 家 · дом, семья','ханча','lesson.html?l=h7-jia',76),
  ('lesson-h8-nian','course','lesson','한자 · 8 · 年 · год, возраст','ханча','lesson.html?l=h8-nian',77),
  ('lesson-h9-fuxi','course','lesson','한자 · 9 · 복습 · Повторение · 8 знаков','ханча','lesson.html?l=h9-fuxi',78)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
