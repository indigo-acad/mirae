-- Домашка «고려대 한국어 3 · 여행»: добавить в каталог материалов, чтобы её можно было назначать ученикам. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('ko-ku3-travel-hw','korean','homework','고려대 한국어 3 · 여행 (읽기 5 · 듣기 5 · 말하기 7 호텔 이용 · 쓰기 8 이메일)','3급','materials/korean/ko-ku3-travel-hw/',5)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
