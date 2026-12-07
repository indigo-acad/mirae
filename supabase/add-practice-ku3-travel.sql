-- Отработка «고려대 한국어 3 · 여행» (чтение, аудирование, говорение, письмо): прямо в сайте, lesson.html?l=ku3-travel. Добавить в каталог, чтобы её можно было назначать ученикам. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('practice-ku3-travel','course','practice','3급 · 여행 · чтение, аудирование, говорение, письмо (고려대 한국어 3)','3급','lesson.html?l=ku3-travel',42)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
