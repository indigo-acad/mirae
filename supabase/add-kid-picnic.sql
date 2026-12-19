-- Онлайн-урок для малышей «Пикник лисички» (урок 5, 30 минут по показу экрана: 안녕 → звери → счёт зверят и пальчиков →
-- «바나나 셋!», «오이 둘!» (угощаем гостей) → «나비 어디 있어? — 여기!» (ведёрки) → «Найди дома» → буква ㅂ → «Как зверята» → «Я читаю» → 또 만나):
-- в каталог, чтобы его можно было назначать и задавать домашкой (целиком или по этапам).
insert into public.materials(id,section,kind,title,level,path,sort) values
  ('kid-picnic','kids','game','Пикник лисички','дошкольник','materials/kids/kid-picnic/',62)
on conflict (id) do update set section=excluded.section,kind=excluded.kind,title=excluded.title,level=excluded.level,path=excluded.path,sort=excluded.sort;

-- Первая версия урока называлась «Умой лисичку» (kid-wash, с частями тела). Если её уже добавляли и назначали —
-- назначения переходят на новый урок, а старая запись удаляется. Если не добавляли, эти строки ничего не делают.
insert into public.assignments(student, material_id, assigned_at, due, note)
  select student, 'kid-picnic', assigned_at, due, note from public.assignments where material_id = 'kid-wash'
on conflict (student, material_id) do nothing;
delete from public.materials where id = 'kid-wash';
