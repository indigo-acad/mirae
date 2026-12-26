-- Онлайн-урок для малышей «Снеговик для лисички» (урок 6, 30 минут по показу экрана, без частей тела).
-- Повторение + три новых слова (눈사람, 선물, 고마워): снежинки и счёт → звери в сугробе (особенно 소 и 오리) →
-- снеговик (снежки, 모자, пуговки) → подарки зверятам «선물이야! — 고마워!» → буквы ㄴ ㅁ ㅂ → снежки → «어디 있어? — 여기!» →
-- «Я читаю» → диплом. В каталог, чтобы его можно было назначать и задавать домашкой (целиком или по этапам).
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('kid-snow','kids','game','Снеговик для лисички','дошкольник','materials/kids/kid-snow/',63)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
