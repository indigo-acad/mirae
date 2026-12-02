-- MIRAÉ: ханча в карточке слова.
-- В базу слов школы добавляется поле «Ханча» (한자): знаки слова, например 人口 у слова 인구.
-- Карточка слова и форма преподавателя на странице «Словари» (dict.html) начинают его использовать.
-- Выполнить целиком в Supabase → SQL Editor. Запускать повторно безопасно. Нужен vocab2.sql и vocab-rename.sql.
-- Омонимы (사과 «яблоко» и «извинение») — это разные карточки с разным «Значением», у каждой своя ханча.

alter table public.vocabulary add column if not exists hanja text not null default '' check (length(hanja) <= 20);

-- карточка слова для сайта: как в vocab2.sql, плюс hanja
create or replace function public._vocab2_card(v public.vocabulary)
returns jsonb as $fn$
  select jsonb_build_object('id', v.id, 'lang', v.lang, 'word', v.word, 'pos', v.pos, 'sense', v.sense, 'level', v.level,
    'hanja', v.hanja,
    'tr_ru', v.tr_ru, 'tr_ko', v.tr_ko, 'ipa_uk', v.ipa_uk, 'ipa_us', v.ipa_us, 'examples', v.examples,
    'explanation', v.explanation, 'synonyms', v.synonyms, 'image', v.image, 'topics', v.topics,
    'checked', v.checked, 'sources', v.sources, 'updated_at', v.updated_at);
$fn$ language sql stable set search_path = public, extensions;

-- сохранить слово: как в vocab-rename.sql, плюс hanja (если ключа hanja нет в запросе, ханча слова не меняется)
create or replace function public.teacher_word_save(p_name text, p_pin text, p_word jsonb)
returns jsonb as $fn$
declare
  t text;
  w jsonb := coalesce(p_word, '{}'::jsonb);
  wid bigint;
  l text := coalesce(w->>'lang', '');
  wd text := trim(regexp_replace(normalize(coalesce(w->>'word', ''), NFC), '\s+', ' ', 'g'));
  nrm text := lower(trim(regexp_replace(normalize(coalesce(w->>'word', ''), NFC), '\s+', ' ', 'g')));
  ps text := coalesce(w->>'pos', '');
  sn text := trim(regexp_replace(coalesce(w->>'sense', ''), '\s+', ' ', 'g'));
  lv text := trim(coalesce(w->>'level', ''));
  i1 text := trim(coalesce(w->>'ipa_uk', ''));
  i2 text := trim(coalesce(w->>'ipa_us', ''));
  ex text := trim(coalesce(w->>'explanation', ''));
  img text := trim(coalesce(w->>'image', ''));
  hj text := trim(coalesce(w->>'hanja', ''));
  old public.vocabulary;
  r public.vocabulary;
  sv record;
begin
  t := public._school_teacher(p_name, p_pin);
  if jsonb_typeof(w) <> 'object' or length(w::text) > 16000 then raise exception 'bad_input'; end if;
  if coalesce(w->>'id', '') !~ '^\d{0,18}$' then raise exception 'bad_input'; end if;
  wid := nullif(w->>'id', '')::bigint;
  if l not in ('ko', 'en') or wd = '' or length(wd) > 120 or length(sn) > 80 or length(lv) > 20 or length(i1) > 120 or length(i2) > 120
     or length(ex) > 1000 or length(hj) > 20 or (img <> '' and (img !~ '^https://' or length(img) > 500)) then raise exception 'bad_input'; end if;
  if w ? 'sources' and (jsonb_typeof(w->'sources') <> 'object' or length((w->'sources')::text) > 2000
     or exists (select 1 from jsonb_each(w->'sources') e where jsonb_typeof(e.value) <> 'string' or length(e.key) > 40 or length(e.value #>> '{}') > 40)) then
    raise exception 'bad_input';
  end if;
  if wid is not null then
    select * into old from public.vocabulary where id = wid;
    if not found then raise exception 'no_word'; end if;
    -- язык слова, которое уже у учеников или в словарях, не меняется
    if old.lang <> l and (exists (select 1 from public.student_vocabulary where word_id = wid)
                          or exists (select 1 from public.vocabulary_set_items where word_id = wid)) then raise exception 'in_use'; end if;
    update public.vocabulary set lang = l, word = wd, norm = nrm, pos = ps, sense = sn, level = lv,
           sources = case when w ? 'sources' then w->'sources' else sources end,
           tr_ru = public._vocab2_strs(w->'tr_ru', 10, 160), tr_ko = public._vocab2_strs(w->'tr_ko', 10, 160),
           hanja = case when w ? 'hanja' then hj else hanja end,
           ipa_uk = i1, ipa_us = i2, examples = public._vocab2_examples(w->'examples'), explanation = ex,
           synonyms = public._vocab2_strs(w->'synonyms', 12, 80), image = img,
           topics = public._vocab2_strs(w->'topics', 10, 40), checked = true, updated_at = now()
     where id = wid returning * into r;
    -- написание исправлено: карточки учеников переезжают под новое
    if old.word <> wd then
      for sv in select student, card_id from public.student_vocabulary where word_id = wid loop
        perform public._vocab_move(sv.student, sv.card_id, l || ':' || nrm, wd);
      end loop;
    end if;
  else
    insert into public.vocabulary(lang, word, norm, pos, sense, level, hanja, tr_ru, tr_ko, ipa_uk, ipa_us, examples, explanation,
                                  synonyms, image, topics, checked, sources, created_by)
    values (l, wd, nrm, ps, sn, lv, hj, public._vocab2_strs(w->'tr_ru', 10, 160), public._vocab2_strs(w->'tr_ko', 10, 160),
            i1, i2, public._vocab2_examples(w->'examples'), ex, public._vocab2_strs(w->'synonyms', 12, 80), img,
            public._vocab2_strs(w->'topics', 10, 40), true, coalesce(w->'sources', '{}'::jsonb), t)
    returning * into r;
  end if;
  return public._vocab2_card(r);
exception
  when unique_violation then raise exception 'exists';
  when check_violation then raise exception 'bad_input';
end;
$fn$ language plpgsql security definer set search_path = public, extensions;
