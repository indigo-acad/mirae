// Программа курса. На странице «Курс» уроки показаны как главы на пути.
// Необязательное поле урока scene: "…" — короткая сюжетная вставка, она появится в карточке главы.
window.COURSE = {
  id: "snu1", title: "서울대 한국어+ · 1급", subtitle: "Основной курс",
  lessons: [
    { no: 11, title: "", id: null },
    { no: 12, title: "-지요?", id: "l12-jiyo", practice: ["p12-jiyo-1"] },
    { no: 13, title: "", id: null },
    { no: 14, title: "", id: null },
    { no: 15, title: "", id: null }
  ]
};
window.COURSE2 = {
  id: "snu2", title: "서울대 한국어+ · 2급", subtitle: "Основной курс",
  lessons: [
    { no: "복습 2", tag: "2A · 4–6과 · 복습", title: "복습 2 · Workbook 2A", id: "r2a-review2" },
    { no: "퀘스트", tag: "2A · 4–6과 · квест-проверка", title: "유키의 바쁜 토요일", id: "q2a-yuki" },
    { no: 10, title: "높임말과 반말", id: "l10-banmal" },
    { no: 11, title: "-아/어다 주다", id: "l11-adaju" },
    { no: "어휘", tag: "어휘", title: "초대와 약속", id: "v2-invite" }
  ]
};
window.COURSE4 = {
  id: "snu3", title: "서울대 한국어+ · 3급", subtitle: "Основной курс",
  lessons: [
    { no: "피동", tag: "Грамматика · 피동", title: "피동 + -아/어 있다 + -아/어지다", id: "l3-pidong" },
    { no: "🎬", tag: "Видео · 슈취타 EP.5 · 4", title: "신청곡과 시그니처", id: "sw5-l4", scene: "Шуга и Табло вспоминают, как появились «신청곡» и «새벽에» — и как в треке потерялся тег «슈가!»." }
  ]
};
window.COURSE5 = {
  id: "hanja", title: "한자 · Ханча", subtitle: "Курс ханчи",
  lessons: [
    { no: 1, tag: "한자 · 1 · 人", title: "人 · человек и первые 12 знаков", id: "h1-ren" },
    { no: 2, tag: "한자 · 2 · 大", title: "大 · большой", id: "h2-da" },
    { no: 3, tag: "한자 · 3 · 生", title: "生 · жизнь, рождаться", id: "h3-sheng" },
    { no: 4, tag: "한자 · 4 · 學", title: "學 · учиться", id: "h4-xue" },
    { no: 5, tag: "한자 · 5 · 國", title: "國 · страна", id: "h5-guo" },
    { no: 6, tag: "한자 · 6 · 日", title: "日 · солнце, день", id: "h6-ri" },
    { no: 7, tag: "한자 · 7 · 家", title: "家 · дом, семья", id: "h7-jia" },
    { no: 8, tag: "한자 · 8 · 年", title: "年 · год, возраст", id: "h8-nian" },
    { no: 9, tag: "한자 · 9 · 복습", title: "Повторение · 8 знаков", id: "h9-fuxi" }
  ]
};
window.PRACTICE_TOPICS = [
  { id: "p12-jiyo-1", lesson: 12, title: "-지요: формы и времена", desc: "Основа + -지요, прошедшее и будущее время", ready: true },
  { id: null, lesson: 12, title: "Вопросительные слова с -지요", desc: "누구, 언제, 어디, 얼마…", ready: false },
  { id: null, lesson: 12, title: "Значения -지요 в диалогах", desc: "Подтверждение, смягчение, приглашение", ready: false }
];
// Домашку задаёт преподаватель на сайте (Ученики → карточка ученика → «Задать домашку»), см. supabase/homework.sql.
