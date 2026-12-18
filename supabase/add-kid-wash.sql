-- Онлайн-урок для малышей «Умой лисичку» (урок 5, 30 минут по показу экрана: 안녕 → звери → счёт 하나–넷 и 다섯 →
-- лицо и тело «코 어디 있어? — 여기!» → 코코코 → буква ㅂ → «Я читаю» → песня 머리 어깨 무릎 발 → 또 만나):
-- в каталог, чтобы его можно было назначать и задавать домашкой (целиком или по этапам).
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('kid-wash','kids','game','Умой лисичку','дошкольник','materials/kids/kid-wash/',62)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
