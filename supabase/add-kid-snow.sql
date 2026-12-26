-- Онлайн-урок для малышей «Снеговик для лисички» (урок 6, 30 минут по показу экрана, без частей тела:
-- 안녕! 눈이 와! → «누가 숨었어?» (звери в сугробе) → 눈사람 만들자! (снежки, 모자, пуговки) → «선물이야! — 고마워!» →
-- буква ㅅ (사 소 수 시, 소나무, 시소) → 눈싸움! → «선물 어디 있어? — 여기!» → «Я читаю» → диплом, 새해 복 많이 받아!):
-- в каталог, чтобы его можно было назначать и задавать домашкой (целиком или по этапам).
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('kid-snow','kids','game','Снеговик для лисички','дошкольник','materials/kids/kid-snow/',63)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
