-- Работа над ошибками после проверочной «서울대 한국어+ 2B · 17과», вариант 3 (들르다, 내용과 같은/다른 것, свой отзыв):
-- в каталог как тренажёр, части можно задавать отдельно. Открывается и без входа по ссылке.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('ko-snu2b-17-fix3','korean','trainer','Работа над ошибками · 서울대 한국어+ 2B · 17과 · вариант 3 (들르다, 같은/다른 것, отзыв)','2B','materials/korean/ko-snu2b-17-fix3/',100055)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
