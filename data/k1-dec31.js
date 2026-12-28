// 1급 · Культура: 31 декабря в Корее. Мини-урок на 15 минут.
window.LESSONS = window.LESSONS || {};
(function () {
  var stars = [[40,34],[96,70],[150,28],[212,58],[268,24],[420,30],[470,66],[524,26],[584,54],[60,120],[560,112],[330,18]]
    .map(function (s, i) { return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + (i % 3 ? 1.3 : 2) + '"/>'; }).join("");
  function burst(x, y, r, c) {
    var o = "";
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6, X = Math.cos(a), Y = Math.sin(a);
      o += '<path d="M' + (x + X * r * .4).toFixed(1) + ' ' + (y + Y * r * .4).toFixed(1) + 'L' + (x + X * r).toFixed(1) + ' ' + (y + Y * r).toFixed(1) + '"/>';
    }
    return '<g class="d31-fw" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round">' + o + '</g>';
  }
  var hero = '<style>' +
    '.d31-hero{border-radius:16px;overflow:hidden;background:#0B1535;margin:4px 0 16px}.d31-hero svg{display:block;width:100%;height:auto}' +
    '.d31-steps{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 2px;padding:0;list-style:none}.d31-steps li{border:1px solid rgba(212,175,124,.6);border-radius:99px;padding:5px 13px;font-size:15px}' +
    '#b-text-0 .sp,#b-sunrise-1 .sp{flex:none;width:2.7em;white-space:nowrap}' +
    '.d31-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:6px}' +
    '.d31-c{border:1px solid rgba(212,175,124,.45);border-radius:16px;padding:16px}.d31-c svg{display:block;width:44px;height:44px;margin-bottom:8px}' +
    '.d31-c b{display:block;font-size:20px;line-height:1.3}.d31-c i{display:block;font-style:normal;font-size:14px;opacity:.75;margin-bottom:6px}.d31-c p{margin:0;font-size:16px;line-height:1.5}' +
    '@media (prefers-reduced-motion:no-preference){.d31-bell{transform-box:fill-box;transform-origin:50% 0;animation:d31s 3.6s ease-in-out infinite}.d31-fw{animation:d31f 3.6s ease-in-out infinite}}' +
    '@keyframes d31s{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}@keyframes d31f{0%,100%{opacity:.45}50%{opacity:1}}' +
    '</style><div class="d31-hero"><svg viewBox="0 0 640 300" role="img" aria-label="Ночной павильон с колоколом, фейерверк и надпись 12월 31일">' +
    '<defs><linearGradient id="d31sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1535"/><stop offset=".68" stop-color="#2B3878"/><stop offset="1" stop-color="#8A6A78"/></linearGradient>' +
    '<linearGradient id="d31b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8A6431"/><stop offset=".45" stop-color="#E6CDA3"/><stop offset="1" stop-color="#8A6431"/></linearGradient></defs>' +
    '<rect width="640" height="300" fill="url(#d31sky)"/><g fill="#F4ECDD" opacity=".85">' + stars + '</g>' +
    burst(112, 104, 44, "#D4AF7C") + burst(528, 92, 52, "#F2A99E") + burst(588, 172, 26, "#E6CDA3") +
    '<path d="M0 262Q90 206 190 246T400 240T640 224V300H0Z" fill="#1E2A56"/>' +
    // павильон: крыша с загнутыми краями, балка, колонны, основание
    '<path d="M176 128Q214 122 250 78H390Q426 122 464 128Q456 140 440 142H200Q184 140 176 128Z" fill="#101A40" stroke="#D4AF7C" stroke-width="2"/>' +
    '<path d="M246 78H394" stroke="#D4AF7C" stroke-width="6" stroke-linecap="round"/><rect x="208" y="142" width="224" height="11" fill="#3f8a5a"/>' +
    '<g fill="#A4483C"><rect x="216" y="153" width="13" height="107"/><rect x="411" y="153" width="13" height="107"/></g><rect x="192" y="260" width="256" height="14" rx="2" fill="#CEC5B3"/><rect x="178" y="274" width="284" height="26" fill="#8d8798"/>' +
    '<g class="d31-bell"><path d="M311 166a9 9 0 0 1 18 0" fill="none" stroke="#D4AF7C" stroke-width="4"/><path d="M288 240Q286 168 320 166Q354 168 352 240Z" fill="url(#d31b)"/><path d="M289 228H351M291 190H349" stroke="#7a5626" stroke-width="2"/><circle cx="320" cy="210" r="8" fill="none" stroke="#7a5626" stroke-width="2"/></g>' +
    '<text x="320" y="52" text-anchor="middle" fill="#F4ECDD" font-size="30" font-weight="700" font-family="Noto Sans KR,Apple SD Gothic Neo,Malgun Gothic,sans-serif">12월 31일</text></svg></div>';
  var rays = "";
  for (var k = 1; k < 12; k++) {
    var t = Math.PI * k / 12, cx = -Math.cos(t), cy = -Math.sin(t);
    rays += '<path d="M' + (320 + cx * 72).toFixed(1) + ' ' + (178 + cy * 72).toFixed(1) + 'L' + (320 + cx * (k % 2 ? 112 : 96)).toFixed(1) + ' ' + (178 + cy * (k % 2 ? 112 : 96)).toFixed(1) + '"/>';
  }
  function person(x, y, h) {   // силуэт со спины
    return '<circle cx="' + x + '" cy="' + (y - h) + '" r="' + (h * .17).toFixed(1) + '"/><path d="M' + (x - h * .24) + ' ' + y + 'V' + (y - h * .55) + 'Q' + x + ' ' + (y - h * 1.02) + ' ' + (x + h * .24) + ' ' + (y - h * .55) + 'V' + y + 'Z"/>';
  }
  var dawn = '<div class="d31-hero"><svg viewBox="0 0 640 280" role="img" aria-label="Люди на берегу встречают первый рассвет года">' +
    '<defs><linearGradient id="d31dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B3878"/><stop offset=".55" stop-color="#C47A78"/><stop offset="1" stop-color="#F3C98B"/></linearGradient>' +
    '<linearGradient id="d31sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B8757A"/><stop offset="1" stop-color="#1E2A56"/></linearGradient><clipPath id="d31cl"><rect width="640" height="178"/></clipPath></defs>' +
    '<rect width="640" height="178" fill="url(#d31dawn)"/><g class="d31-fw" stroke="#FBE6BF" stroke-width="3" stroke-linecap="round" clip-path="url(#d31cl)">' + rays + '</g>' +
    '<circle cx="320" cy="178" r="56" fill="#FCE9C4" clip-path="url(#d31cl)"/>' +
    '<g stroke="#F4ECDD" stroke-width="2" fill="none" stroke-linecap="round"><path d="M120 66q9-9 16 0q8-9 16 0M176 92q6-6 11 0q6-6 11 0M486 58q8-8 14 0q7-8 14 0"/></g>' +
    '<rect y="178" width="640" height="102" fill="url(#d31sea)"/><g stroke="#FCE9C4" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M276 190H364M290 202H350M300 214H340M308 226H332"/></g>' +
    '<path d="M0 256Q160 232 330 246T640 238V280H0Z" fill="#0B1535"/><g fill="#0B1535">' + person(196, 252, 50) + person(226, 252, 34) + person(256, 252, 54) + person(414, 252, 52) + person(446, 252, 48) + '</g></svg></div>';
  function card(svg, ko, ru, txt) {
    return '<div class="d31-c"><svg viewBox="0 0 48 48" fill="none" stroke="#C0924F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + svg + '</svg><b class="ko">' + ko + '</b><i>' + ru + '</i><p>' + txt + '</p></div>';
  }

  window.LESSONS["k1-dec31"] = {
    id: "k1-dec31",
    course: "1급 · 문화",
    title: "한국의 12월 31일",
    subtitle: "Как корейцы провожают год · 15 минут",
    sections: [
      { id: "start", title: "Разминка", icon: "💬", part: "theory", blocks: [
        { type: "text", title: "Отмечают ли в Корее 31 декабря?", html: hero +
          '<p>Да, но спокойнее, чем у нас. 31 декабря – обычный рабочий день, выходной только 1 января. Главный семейный Новый год – <b class="ko">설날</b>, по лунному календарю. В 2027 году это 7 февраля.</p>' +
          '<ul class="d31-steps"><li>Слова · 3 мин</li><li>Текст · 3 мин</li><li>Традиции · 2 мин</li><li>해돋이 · 3 мин</li><li>Отработка · 4 мин</li></ul>' }
      ] },
      { id: "words", title: "Слова", icon: "🔤", part: "theory", blocks: [
        { type: "words", title: "Слова к тексту", items: [
          ["휴일", "выходной, праздничный день"],
          ["청소하다", "убирать, делать уборку"],
          ["달력을 바꾸다", "менять календарь"],
          ["계획을 쓰다", "записывать планы"],
          ["종을 치다", "бить в колокол"],
          ["새해", "новый год"],
          ["해", "солнце"],
          ["소원을 빌다", "загадывать желание"]
        ] }
      ] },
      { id: "text", title: "Текст", icon: "📘", part: "theory", blocks: [
        { type: "dialogue", title: "한국 사람들은 뭐 해요?", lines: [
          ["낮", "12월 31일은 휴일이 아니에요. 사람들이 회사에 가요.", "31 декабря – не выходной. Люди идут на работу."],
          ["저녁", "집을 청소해요. 달력을 바꿔요. 그리고 새해 계획을 써요.", "Убирают дом. Меняют календарь. И записывают планы на новый год."],
          ["밤", "집에서 쉬어요. 텔레비전을 봐요. 친구도 만나요.", "Отдыхают дома. Смотрят телевизор. Встречаются и с друзьями."],
          ["12시", "서울에서 종을 서른세 번 쳐요. 그리고 인사해요. “새해 복 많이 받으세요!”", "В Сеуле 33 раза бьют в колокол. И поздравляют друг друга: «С Новым годом!»"],
          ["아침", "1월 1일 아침에 바다에 가요. 거기에서 해를 봐요.", "Утром 1 января едут на море. Там смотрят на солнце."]
        ], task: "Послушай и прочитай вслух. Что из этого делают и у вас?" }
      ] },
      { id: "culture", title: "Культура", icon: "✨", part: "theory", blocks: [
        { type: "text", title: "Три традиции конца года", html: '<div class="d31-grid">' +
          card('<path d="M24 6v4M13 36q0-25 11-26q11 1 11 26zM10 36h28M21 41h6"/>', "제야의 종", "новогодний колокол", "В полночь у павильона 보신각 в Сеуле бьют в колокол 33 раза. Считается, что звон прогоняет всё плохое старого года.") +
          card('<path d="M15 8h18v10a9 9 0 0 1-18 0zM15 11H8q0 9 8 10M33 11h7q0 9-8 10M24 27v8M16 40h16M19 35h10"/>', "연말 시상식", "премии конца года", "Телеканалы награждают актёров, певцов и комиков. Многие включают их вечером всей семьёй.") +
          card('<path d="M6 23h36q-1 17-18 17T6 23zM17 16q-3-4 0-8M25 16q-3-4 0-8M33 16q-3-4 0-8"/>', "떡국", "суп с рисовыми клёцками", "Ломтики похожи на старинные монеты – это к богатству. Съел тарелку – стал на год старше. Едят на 설날 и 1 января.") + '</div>' },
        { type: "table", title: "А это уже 설날", note: "Это обычаи лунного Нового года, а не 31 декабря.", head: ["", "Что это"], rows: [
          ["<b>세배</b>", "глубокий поклон старшим"],
          ["<b>세뱃돈</b>", "деньги, которые дарят после поклона"],
          ["<b>한복</b>", "традиционная одежда"],
          ["<b>윷놀이</b>", "настольная игра всей семьёй"]
        ] }
      ] },
      { id: "sunrise", title: "해돋이", icon: "🌅", part: "theory", blocks: [
        { type: "text", title: "Первый рассвет года", html: dawn +
          '<p>Встречать первое солнце – тоже новогодняя традиция. 1 января многие встают затемно, едут к морю или поднимаются на гору и загадывают желание. Верят, что тогда весь год будет светлым. Ещё это называют <b class="ko">해맞이</b>.</p>' +
          '<p style="margin-bottom:0"><b>Куда едут:</b></p><ul class="d31-steps"><li>정동진 · Каннын</li><li>호미곶 · Пхохан</li><li>간절곶 · Ульсан</li><li>성산일출봉 · Чеджу</li></ul>' },
        { type: "dialogue", title: "1월 1일 아침", lines: [
          ["새벽", "일찍 일어나요. 바다에 가요. 산에도 가요.", "Рано встают. Едут к морю. И в горы тоже."],
          ["아침", "같이 해를 봐요. 사진도 찍어요.", "Вместе смотрят на солнце. И фотографируют."],
          ["소원", "소원을 빌어요. 그리고 떡국을 먹어요.", "Загадывают желание. А потом едят ттоккук."]
        ], task: "Прочитай вслух. А ты встречаешь рассвет 1 января?" }
      ] },
      { id: "practice", title: "Отработка", icon: "✏️", part: "practice", blocks: [
        { type: "match", id: "ex1", title: "1 · Найди пару", instr: "Нажми слово слева, потом перевод справа.", items: [
          { l: "휴일", r: "выходной" }, { l: "청소하다", r: "убирать" }, { l: "달력을 바꾸다", r: "менять календарь" }, { l: "종을 치다", r: "бить в колокол" }, { l: "해", r: "солнце" }
        ] },
        { type: "choice", id: "ex2", title: "2 · 맞아요? 아니에요?", instr: "Вспомни текст: верно или нет?", bank: ["맞아요", "아니에요"], items: [
          { q: "12월 31일은 휴일이에요.", a: "아니에요" },
          { q: "저녁에 집을 청소해요.", a: "맞아요" },
          { q: "밤 12시에 종을 열두 번 쳐요.", a: "아니에요" },
          { q: "해돋이를 봐요. 그리고 소원을 빌어요.", a: "맞아요" }
        ] },
        { type: "order", id: "ex3", title: "3 · Собери предложение", instr: "Нажимай слова по порядку. Глагол стоит в конце.", items: [
          { p: "Вечером убираю дом.", w: ["저녁에", "집을", "청소해요"], a: ["저녁에 집을 청소해요.", "집을 저녁에 청소해요."] },
          { p: "В 12 ночи бьют в колокол.", w: ["밤", "12시에", "종을", "쳐요"], a: ["밤 12시에 종을 쳐요.", "종을 밤 12시에 쳐요."] },
          { p: "Утром смотрим на солнце у моря.", w: ["아침에", "바다에서", "해를", "봐요"], a: ["아침에 바다에서 해를 봐요.", "바다에서 아침에 해를 봐요.", "아침에 해를 바다에서 봐요."] },
          { p: "С Новым годом!", w: ["새해", "복", "많이", "받으세요"], a: "새해 복 많이 받으세요!" }
        ] },
        { type: "talk", id: "ex4", title: "4 · Поговорим", instr: "Ответь вслух полными предложениями.", prompts: [
          "12월 31일에 보통 뭐 해요?", "그날 뭐 먹어요?", "새해 소원이 뭐예요?"
        ] }
      ] }
    ]
  };
})();
