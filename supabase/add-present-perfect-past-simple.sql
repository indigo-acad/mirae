-- Урок «Present Perfect vs Past Simple · B1»: добавить в каталог материалов, чтобы его можно было назначать ученикам. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-present-perfect-past-simple','english','lesson','Present Perfect vs Past Simple · от схемы до рассказа','B1','materials/english/en-present-perfect-past-simple/',5)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
