-- Работа над ошибками после проверочной «서울대 한국어+ 2B · 17과», вариант 2 (почти всё верно; ошибки в чтении на детали
-- и в своём отзыве): в каталог как тренажёр, части 1 · 다시 풀기 … 5 · 나의 후기 можно задавать отдельно. Открывается и без входа.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('ko-snu2b-17-fix2','korean','trainer','Работа над ошибками · 서울대 한국어+ 2B · 17과 · вариант 2 (чтение на детали, исправление отзыва)','2B','materials/korean/ko-snu2b-17-fix2/',100054)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
