-- Домашка «Narrative tenses через стендап (Malik Elassal)»: добавить в каталог материалов, чтобы её можно было назначать ученикам. Запускать повторно безопасно.
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('en-hw-standup-tenses','english','homework','Homework · Narrative tenses through stand-up (Malik Elassal)','B1+/B2','materials/english/en-hw-standup-tenses/',5)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
