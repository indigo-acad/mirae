-- Работа над ошибками после проверочной «서울대 한국어+ 2B · 17과»: в каталог как тренажёр,
-- чтобы задавать целиком или по частям (1 · 다시 풀기, 2 · 새 문장, 3 · 읽고 찾기, 4 · 나의 후기). Открывается и без входа по ссылке.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('ko-snu2b-17-fix','korean','trainer','Работа над ошибками · 서울대 한국어+ 2B · 17과 (после проверочной)','2B','materials/korean/ko-snu2b-17-fix/',100053)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
