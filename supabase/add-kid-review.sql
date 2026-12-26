-- Игра для малышей «Повторяем с лисичкой»: повторение всех уроков с лисичкой дома, с мамой.
-- 9 игр: еда, «Тук-тук! Кто там?», «Слушай и покажи», счёт, «Где спрятался?», буквы ㅏㅗㅜㅣ ㄴㅁㅂ,
-- потерянный слог, «Я читаю», снеговик. Лисичка объясняет по-русски, есть раздел «Для мамы» со всеми словами.
-- В каталог, чтобы её можно было назначать и задавать домашкой (целиком или отдельные игры).
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('kid-review','kids','game','Повторяем с лисичкой','дошкольник','materials/kids/kid-review/',64)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;
