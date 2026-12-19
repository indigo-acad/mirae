-- Проверочная по словарю «서울대 한국어+ 2B · 17과» (공연과 문화생활, 후기, 명절; без 정월 대보름 и 한자 年):
-- в каталог, чтобы её можно было задавать домашкой. Сама страница открывается и без входа по ссылке.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('ko-snu2b-17-test','korean','test','Проверочная · 서울대 한국어+ 2B · 17과 (공연, 후기, 명절)','2B','materials/korean/ko-snu2b-17-test/',100052)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
