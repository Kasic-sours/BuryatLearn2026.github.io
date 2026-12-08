const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const LS = {
  onboarded: "buryatOnboarded", nativeLang: "buryatNativeLang",
  goal: "buryatGoal", premium: "buryatPremium",
  xp: "buryatXP", progress: "buryatProgress"
};

const I18N = {
  ru: {
    app_title: "Изучаем бурятский", app_eyebrow: "ТВОЙ ЯЗЫКОВОЙ ПУТЬ", day: "день",
    step_1_of_2: "ШАГ 1 ИЗ 2", what_native_lang: "Какой у тебя<br>родной язык?", native_lang_desc: "Это поможет подобрать объяснения и подсказки.", next: "Далее",
    step_2_of_2: "ШАГ 2 ИЗ 2", why_learn: "Для чего учишь<br>бурятский?", why_learn_desc: "Подберём подходящие уроки и слова.", back: "← Назад", start: "Начать",
    hello_eyebrow: "СЭН БАЙНА!", hello_title: "Сайн байна,<br>ученик! 🎄", hello_desc: "Каждый день — новое слово и шаг к цели.",
    level_1: "⭐ УРОВЕНЬ 1", journey_starts: "Твоё путешествие<br>начинается здесь", start_learning: "Начать обучение",
    your_progress: "Твой прогресс", levels_done: "уровней пройдено", words_learned: "слов изучено", xp_earned: "опыт получен",
    word_of_day: "Слово дня", repeat: "ПОВТОРИ", example: "Пример для демонстрации",
    pricing_title: "Тарифы", plan_basic: "Базовый", plan_basic_1: "2 категории", plan_basic_2: "Базовые уроки", plan_current: "Ваш тариф",
    plan_premium: "Премиум", plan_premium_1: "5 категорий", plan_premium_2: "50 уровней", plan_premium_3: "Без ограничений", plan_activate: "Активировать", plan_active: "Активен",
    your_program: "ТВОЯ ПРОГРАММА", lessons_title: "Уроки 📚", lessons_desc: "5 категорий по 10 уровней в каждой.", first_steps: "Первые шаги", in_progress: "В пути",
    notice_lessons: "Демонстрационный контент. Чтобы открыть новую категорию, сдайте экзамен по предыдущей.",
    levels_eyebrow: "УРОВНИ", category: "КАТЕГОРИЯ",
    expand_vocab: "ПОПОЛНЯЙ ЗАПАС", dict_title: "Мой словарь 📖", search_placeholder: "Найти слово...",
    achievements: "ТВОИ ДОСТИЖЕНИЯ", profile_title: "Профиль 🏆", explorer: "Юный исследователь", profile_desc: "Путь изучения бурятского языка", levels: "уровней", words: "слов",
    settings: "Настройки", change_lang: "Изменить язык и цель", reset_progress: "Сбросить прогресс",
    nav_home: "Главная", nav_lessons: "Уроки", nav_dict: "Словарь", nav_profile: "Профиль",
    prem_title: "Premium доступ", prem_desc: "Откройте все 5 категорий и 50 уровней.", activate_prem: "Активировать демо-Premium", later: "Позже",
    reset_title: "Сбросить прогресс?", reset_desc: "Ваш опыт и пройденные уровни будут удалены. Это нельзя отменить.", reset_yes: "Да, сбросить", reset_no: "Отмена",
    new_word: "НОВОЕ СЛОВО", continue: "Продолжить", check_answer: "Проверить",
    quiz_mcq: "ВЫБЕРИ ПЕРЕВОД", quiz_mcq_rev: "ВЫБЕРИ ОРИГИНАЛ", quiz_fill: "ЗАПОЛНИ ПРОПУСК",
    q_mcq_what: "Что означает это слово?", q_mcq_rev_what: "Как это будет на бурятском?", q_fill_what: "Вставь пропущенное слово",
    excellent: "Отличная работа! 🎉", level_done: "Уровень пройден", back_to_levels: "Вернуться к уровням",
    correct: "Верно!", wrong: "Неверно", fail_title: "Слишком много ошибок", fail_desc: "Вы допустили 3 ошибки. Нужно начать заново!", restart: "Начать заново",
    goal_travel: "Путешествия", goal_talk: "Общение", goal_study: "Образование", goal_work: "Работа", goal_culture: "Культура", goal_move: "Переезд",
    hero_travel: "Слова для путешествий.", hero_talk: "Фразы для общения.", hero_study: "Лексика для учёбы.", hero_work: "Деловая лексика.", hero_culture: "Культура и традиции.", hero_move: "Быт и жизнь.",
    cat_greetings: "Приветствия", cat_family: "Семья", cat_numbers: "Числа", cat_animals: "Животные", cat_home: "Мой дом",
    premium_status: "Premium", completed: "Завершено", in_way: "В пути"
  },
  en: {
    app_title: "Learn Buryat", app_eyebrow: "YOUR LANGUAGE PATH", day: "day",
    step_1_of_2: "STEP 1 OF 2", what_native_lang: "What is your<br>native language?", native_lang_desc: "This helps us tailor explanations.", next: "Next",
    step_2_of_2: "STEP 2 OF 2", why_learn: "Why are you<br>learning Buryat?", why_learn_desc: "We'll pick the right lessons for you.", back: "← Back", start: "Start",
    hello_eyebrow: "HELLO!", hello_title: "Hello,<br>student! 🎄", hello_desc: "A new word and step to your goal every day.",
    level_1: "⭐ LEVEL 1", journey_starts: "Your journey<br>starts here", start_learning: "Start Learning",
    your_progress: "Your Progress", levels_done: "levels done", words_learned: "words learned", xp_earned: "XP earned",
    word_of_day: "Word of the Day", repeat: "REPEAT", example: "Demo example",
    pricing_title: "Pricing", plan_basic: "Basic", plan_basic_1: "2 categories", plan_basic_2: "Basic lessons", plan_current: "Current plan",
    plan_premium: "Premium", plan_premium_1: "5 categories", plan_premium_2: "50 levels", plan_premium_3: "No limits", plan_activate: "Activate", plan_active: "Active",
    your_program: "YOUR PROGRAM", lessons_title: "Lessons 📚", lessons_desc: "5 categories with 10 levels each.", first_steps: "First Steps", in_progress: "In progress",
    notice_lessons: "Demo content. To unlock a new category, pass the exam for the previous one.",
    levels_eyebrow: "LEVELS", category: "CATEGORY",
    expand_vocab: "EXPAND VOCABULARY", dict_title: "My Dictionary 📖", search_placeholder: "Find word...",
    achievements: "ACHIEVEMENTS", profile_title: "Profile 🏆", explorer: "Young Explorer", profile_desc: "Buryat learning journey", levels: "levels", words: "words",
    settings: "Settings", change_lang: "Change language & goal", reset_progress: "Reset progress",
    nav_home: "Home", nav_lessons: "Lessons", nav_dict: "Dictionary", nav_profile: "Profile",
    prem_title: "Premium Access", prem_desc: "Unlock all 5 categories and 50 levels.", activate_prem: "Activate demo Premium", later: "Later",
    reset_title: "Reset progress?", reset_desc: "All your XP and completed levels will be deleted. This cannot be undone.", reset_yes: "Yes, reset", reset_no: "Cancel",
    new_word: "NEW WORD", continue: "Continue", check_answer: "Check",
    quiz_mcq: "CHOOSE TRANSLATION", quiz_mcq_rev: "CHOOSE ORIGINAL", quiz_fill: "FILL THE GAP",
    q_mcq_what: "What does this word mean?", q_mcq_rev_what: "How do you say this in Buryat?", q_fill_what: "Insert the missing word",
    excellent: "Excellent work! 🎉", level_done: "Level completed", back_to_levels: "Back to levels",
    correct: "Correct!", wrong: "Incorrect", fail_title: "Too many mistakes", fail_desc: "You made 3 mistakes. You need to restart!", restart: "Restart",
    goal_travel: "Travel", goal_talk: "Communication", goal_study: "Education", goal_work: "Work", goal_culture: "Culture", goal_move: "Relocation",
    hero_travel: "Words for travel.", hero_talk: "Phrases for daily life.", hero_study: "Vocabulary for education.", hero_work: "Business vocabulary.", hero_culture: "Culture and traditions.", hero_move: "Everyday life.",
    cat_greetings: "Greetings", cat_family: "Family", cat_numbers: "Numbers", cat_animals: "Animals", cat_home: "My Home",
    premium_status: "Premium", completed: "Completed", in_way: "In progress"
  }
};

const LANGS = ["Русский", "English", "Бурятский", "Монгольский", "Китайский", "Казахский", "Татарский", "Тувинский", "Калмыцкий", "Якутский", "Украинский", "Белорусский", "Немецкий", "Французский", "Испанский", "Итальянский", "Турецкий", "Корейский", "Японский", "Арабский", "Хинди", "Вьетнамский", "Польский"];

const GOALS = [
  {id:"travel", icon:"✈️"}, {id:"talk", icon:"💬"}, {id:"study", icon:"🎓"},
  {id:"work", icon:"💼"}, {id:"culture", icon:"🎭"}, {id:"move", icon:"🏡"}
];

const CATEGORIES = [
  {
    id:"greetings", icon:"👋", levels:10,
    words:[
      {bur:"Сайн байна!", ru:"Здравствуйте!", en:"Hello!"},
      {bur:"Мэндэ амар!", ru:"Добрый день!", en:"Good afternoon!"},
      {bur:"Баяртай", ru:"До свидания", en:"Goodbye"},
      {bur:"Баярлаа", ru:"Спасибо", en:"Thank you"},
      {bur:"Тиим", ru:"Да", en:"Yes"}
    ],
    sentences:[
      {text:"Сайн ___!", missing:"байна", options:["байна", "муу", "гэр"]},
      {text:"Мэндэ ___!", missing:"амар", options:["амар", "сайн", "үгы"]},
      {text:"___ байна!", missing:"Сайн", options:["Сайн", "Үгы", "Аба"]}
    ]
  },
  {
    id:"family", icon:"👨‍👩‍👧", levels:10,
    words:[
      {bur:"Аба", ru:"Отец", en:"Father"},
      {bur:"Эжы", ru:"Мать", en:"Mother"},
      {bur:"Аха", ru:"Старший брат", en:"Older brother"},
      {bur:"Эгэшэ", ru:"Старшая сестра", en:"Older sister"},
      {bur:"Хүбүүн", ru:"Сын", en:"Son"}
    ],
    sentences:[
      {text:"Минии ___ аба.", missing:"эжы", options:["эжы", "гэр", "сайн"]},
      {text:"___ аха.", missing:"Минии", options:["Минии", "Үгы", "Тиим"]}
    ]
  },
  {
    id:"numbers", icon:"🔢", levels:10,
    words:[
      {bur:"Нэгэн", ru:"Один", en:"One"},
      {bur:"Хоёр", ru:"Два", en:"Two"},
      {bur:"Гурбан", ru:"Три", en:"Three"},
      {bur:"Дүрбэн", ru:"Четыре", en:"Four"},
      {bur:"Табан", ru:"Пять", en:"Five"}
    ],
    sentences:[
      {text:"___ гурбан.", missing:"Нэгэн", options:["Нэгэн", "Арбан", "Үгы"]},
      {text:"Хоёр ___ дүрбэн.", missing:"гурбан", options:["гурбан", "аба", "сайн"]}
    ]
  },
  {
    id:"animals", icon:"🐾", levels:10,
    words:[
      {bur:"Шоно", ru:"Волк", en:"Wolf"},
      {bur:"Баабгай", ru:"Медведь", en:"Bear"},
      {bur:"Үнэгэн", ru:"Лиса", en:"Fox"},
      {bur:"Туулай", ru:"Заяц", en:"Hare"},
      {bur:"Хонин", ru:"Овца", en:"Sheep"}
    ],
    sentences:[
      {text:"___ шоно.", missing:"Шоно", options:["Шоно", "Баабгай", "Сайн"]},
      {text:"Миисгэй ___ байна.", missing:"гэр", options:["гэр", "үнэгэн", "тиим"]}
    ]
  },
  {
    id:"home", icon:"🏡", levels:10,
    words:[
      {bur:"Гэр", ru:"Дом", en:"House"},
      {bur:"Үүдэн", ru:"Дверь", en:"Door"},
      {bur:"Сонхо", ru:"Окно", en:"Window"},
      {bur:"Шэрээ", ru:"Стол", en:"Table"},
      {bur:"Ор", ru:"Кровать", en:"Bed"}
    ],
    sentences:[
      {text:"Минии ___ томо.", missing:"гэр", options:["гэр", "сонхо", "тиим"]},
      {text:"Үүдэн ___ байна.", missing:"хаалтатай", options:["хаалтатай", "сайн", "үгы"]}
    ]
  }
];

const FREE_CATEGORIES = 2;

const state = { xp: 0, premium: false, onboarded: false, nativeLang: "", goal: "", progress: {} };
const onb = { lang: "", goal: "" };
let currentCat = 0;
let currentLesson = { cards: [], index: 0, catIdx: 0, levelIdx: 0, isExam: false, mistakes: 0 };

function t(key) {
  let lang = state.nativeLang === "English" ? "en" : "ru";
  return (I18N[lang] && I18N[lang][key]) || I18N['ru'][key] || key;
}

function getTrans(w) {
  return state.nativeLang === "English" ? w.en : w.ru;
}

function load(){
  state.xp = Number(localStorage.getItem(LS.xp) || 0);
  state.premium = localStorage.getItem(LS.premium) === "1";
  state.onboarded = localStorage.getItem(LS.onboarded) === "1";
  state.nativeLang = localStorage.getItem(LS.nativeLang) || "";
  state.goal = localStorage.getItem(LS.goal) || "";
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(LS.progress) || "{}"); } catch(e){}
  
  CATEGORIES.forEach(c => {
    if (typeof stored[c.id] === 'number') {
      state.progress[c.id] = { levels: Math.min(c.levels, stored[c.id]), exam: false };
    } else if (stored[c.id] && typeof stored[c.id] === 'object') {
      state.progress[c.id] = { 
        levels: Math.min(c.levels, stored[c.id].levels || 0), 
        exam: Boolean(stored[c.id].exam) 
      };
    } else {
      state.progress[c.id] = { levels: 0, exam: false };
    }
  });
}

function save(){
  localStorage.setItem(LS.xp, state.xp);
  localStorage.setItem(LS.premium, state.premium ? "1" : "0");
  localStorage.setItem(LS.onboarded, state.onboarded ? "1" : "0");
  localStorage.setItem(LS.nativeLang, state.nativeLang);
  localStorage.setItem(LS.goal, state.goal);
  localStorage.setItem(LS.progress, JSON.stringify(state.progress));
}

function shuffle(arr){ return [...arr].sort(() => Math.random() - 0.5); }
function totalLevels(){ return CATEGORIES.reduce((s, c) => s + c.levels, 0); }
function doneLevels(){ return CATEGORIES.reduce((s, c) => s + state.progress[c.id].levels, 0); }

function isCatUnlocked(i) {
  if (i === 0) return true;
  if (i >= FREE_CATEGORIES && !state.premium) return false;
  const prevId = CATEGORIES[i - 1].id;
  return state.progress[prevId].exam === true;
}

function applyLocalization() {
  $$("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (el.tagName === 'INPUT') el.placeholder = t(key);
    else el.innerHTML = t(key);
  });
  $$("#goal-grid .chip").forEach(btn => {
    btn.innerHTML = `<span>${GOALS.find(g => g.id === btn.dataset.goal).icon}</span>${t('goal_' + btn.dataset.goal)}`;
  });
}

function generateLesson(catIdx, levelIdx) {
  const cat = CATEGORIES[catIdx];
  const words = shuffle(cat.words);
  const sents = shuffle(cat.sentences || []);
  const cards = [];

  words.forEach(w => { cards.push({ type: 'flashcard', word: w }); });

  const mcqWords = shuffle(words).slice(0, 3);
  mcqWords.forEach((w, idx) => {
    if (idx % 2 === 0) {
      const wrongs = words.filter(x => x.bur !== w.bur).map(x => getTrans(x)).slice(0, 2);
      const opts = shuffle([getTrans(w), ...wrongs]);
      cards.push({ type: 'mcq', word: w.bur, options: opts, correct: opts.indexOf(getTrans(w)) });
    } else {
      const wrongs = words.filter(x => x.bur !== w.bur).map(x => w.bur).slice(0, 2);
      const opts = shuffle([w.bur, ...wrongs]);
      cards.push({ type: 'mcq', word: getTrans(w), options: opts, correct: opts.indexOf(w.bur), isReverse: true });
    }
  });

  const fillSents = sents.slice(0, 2);
  fillSents.forEach(s => {
    const opts = shuffle(s.options);
    cards.push({ type: 'fill', word: s.text, options: opts, correct: opts.indexOf(s.missing) });
  });

  return cards;
}

function generateExam(catIdx) {
  const cat = CATEGORIES[catIdx];
  const words = shuffle(cat.words);
  const sents = shuffle(cat.sentences || []);
  const cards = [];
  
  const mcqWords = shuffle(words).slice(0, 5);
  mcqWords.forEach((w, idx) => {
    if (idx % 2 === 0) {
      const wrongs = words.filter(x => x.bur !== w.bur).map(x => getTrans(x)).slice(0, 2);
      const opts = shuffle([getTrans(w), ...wrongs]);
      cards.push({ type: 'mcq', word: w.bur, options: opts, correct: opts.indexOf(getTrans(w)) });
    } else {
      const wrongs = words.filter(x => x.bur !== w.bur).map(x => w.bur).slice(0, 2);
      const opts = shuffle([w.bur, ...wrongs]);
      cards.push({ type: 'mcq', word: getTrans(w), options: opts, correct: opts.indexOf(w.bur), isReverse: true });
    }
  });

  const poolSents = [...sents];
  while(poolSents.length < 5) {
    const w = words[Math.floor(Math.random() * words.length)];
    poolSents.push({ text: `___ ${w.ru}`, missing: w.bur, options: [w.bur, ...shuffle(words.filter(x => x.bur !== w.bur)).map(x=>x.bur).slice(0,2)] });
  }
  
  const fillSents = shuffle(poolSents).slice(0, 5);
  fillSents.forEach(s => {
    const opts = shuffle(s.options);
    cards.push({ type: 'fill', word: s.text, options: opts, correct: opts.indexOf(s.missing) });
  });

  return cards;
}

function startLesson(catIdx, levelIdx, isExam = false) {
  currentCat = catIdx;
  currentLesson = {
    cards: isExam ? generateExam(catIdx) : generateLesson(catIdx, levelIdx),
    index: 0,
    catIdx: catIdx,
    levelIdx: levelIdx,
    isExam: isExam,
    mistakes: 0
  };
  renderCard();
  showScreen('lesson');
}

function renderCard() {
  if (currentLesson.index >= currentLesson.cards.length) {
    finishLesson();
    return;
  }

  $$(".lesson-card").forEach(el => el.hidden = true);
  const popup = $("#feedback-popup");
  popup.className = "feedback-popup";
  popup.hidden = true;

  const card = currentLesson.cards[currentLesson.index];
  $("#quiz-progress-fill").style.width = `${(currentLesson.index / currentLesson.cards.length) * 100}%`;

  if (card.type === 'flashcard') {
    $("#card-flashcard").hidden = false;
    $("#fc-bur").textContent = card.word.bur;
    $("#fc-trans").textContent = getTrans(card.word);
  } 
  else if (card.type === 'mcq') {
    $("#card-mcq").hidden = false;
    $("#mcq-label").textContent = card.isReverse ? t('quiz_mcq_rev') : t('quiz_mcq');
    $("#mcq-question").textContent = card.isReverse ? t('q_mcq_rev_what') : t('q_mcq_what');
    $("#mcq-word").textContent = card.word;
    
    const optsCont = $("#mcq-options");
    optsCont.innerHTML = card.options.map((o, i) => `<button type="button" class="answer-option" data-i="${i}">${o}</button>`).join("");
    bindOptions(optsCont, card.correct, $("#mcq-check"));
  } 
  else if (card.type === 'fill') {
    $("#card-fill").hidden = false;
    $("#fill-sentence").innerHTML = card.word.replace("___", "<span class='fill-blank'>____</span>");
    
    const optsCont = $("#fill-options");
    optsCont.innerHTML = card.options.map((o, i) => `<button type="button" class="answer-option" data-i="${i}">${o}</button>`).join("");
    bindOptions(optsCont, card.correct, $("#fill-check"));
  }
}

function bindOptions(container, correctIdx, checkBtn) {
  checkBtn.disabled = true;
  checkBtn.textContent = t('check_answer');
  checkBtn.dataset.state = "unanswered";

  const btns = container.querySelectorAll('.answer-option');
  let selectedIdx = -1;

  btns.forEach((btn, i) => {
    btn.classList.remove('selected', 'correct', 'wrong');
    btn.disabled = false;
    btn.onclick = () => {
      if (checkBtn.dataset.state === "answered") return;
      btns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedIdx = i;
      checkBtn.disabled = false;
    };
  });

  checkBtn.onclick = () => {
    if (checkBtn.dataset.state === "answered") {
      currentLesson.index++;
      renderCard();
      return;
    }

    checkBtn.dataset.state = "answered";
    const isCorrect = selectedIdx === correctIdx;

    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === correctIdx) b.classList.add('correct');
      else if (i === selectedIdx) b.classList.add('wrong');
    });

    const popup = $("#feedback-popup");
    popup.hidden = false;
    
    if (isCorrect) {
      state.xp += 10; save(); updateStats();
      popup.className = "feedback-popup show correct";
      popup.querySelector(".fb-icon").textContent = "✓";
      popup.querySelector(".fb-text").innerHTML = t('correct');
    } else {
      currentLesson.mistakes++;
      popup.className = "feedback-popup show wrong";
      popup.querySelector(".fb-icon").textContent = "✕";
      popup.querySelector(".fb-text").innerHTML = t('wrong') + " <span class='sad-curve'></span>";
    }

    if (currentLesson.mistakes >= 3) {
      checkBtn.textContent = "Завершить";
    } else {
      checkBtn.textContent = (currentLesson.index === currentLesson.cards.length - 1) ? "Завершить" : "Далее";
    }
    checkBtn.disabled = false;
  };
}

function finishLesson() {
  $$(".lesson-card").forEach(el => el.hidden = true);
  $("#feedback-popup").hidden = true;

  if (currentLesson.mistakes >= 3) {
    $("#card-fail").hidden = false;
    return;
  }

  $("#card-success").hidden = false;
  const catId = CATEGORIES[currentLesson.catIdx].id;
  const prog = state.progress[catId];
  
  if (currentLesson.isExam) {
    if (!prog.exam) {
      prog.exam = true;
      state.xp += 100;
    }
  } else {
    const newLevel = currentLesson.levelIdx + 1;
    if (newLevel > prog.levels) {
      prog.levels = newLevel;
      state.xp += 30;
    }
  }
  
  save();
  updateStats();
  renderCategories();
  
  $("#quiz-progress-fill").style.width = "100%";
  $("#success-desc").textContent = currentLesson.isExam ? "Экзамен сдан! Новая категория открыта." : `${t('cat_' + catId)} · ${t('levels')} ${currentLesson.levelIdx + 1}`;

  const totalQ = currentLesson.cards.filter(c => c.type !== 'flashcard').length;
  const correctQ = totalQ - currentLesson.mistakes;
  const accuracy = Math.round((correctQ / totalQ) * 100);

  const accFill = $("#acc-fill");
  const accText = $("#acc-text");
  accFill.style.width = accuracy + "%";
  accText.textContent = accuracy + "%";

  let color = "#e74c3c";
  if (accuracy >= 80) color = "#2ecc71";
  else if (accuracy >= 60) color = "#f1c40f";
  else if (accuracy >= 40) color = "#e67e22";

  accFill.style.background = color;
  accText.style.color = color;
}

function renderOnboarding(){
  $("#lang-grid").innerHTML = LANGS.map(l => `<button type="button" class="chip" data-lang="${l}">${l}</button>`).join("");
  $$("#lang-grid .chip").forEach(btn => {
    if (btn.dataset.lang === onb.lang) btn.classList.add("active");
    btn.onclick = () => {
      onb.lang = btn.dataset.lang;
      $$("#lang-grid .chip").forEach(x => x.classList.toggle("active", x === btn));
      $("#onb-next").disabled = false;
    };
  });
  
  $("#goal-grid").innerHTML = GOALS.map(g => `<button type="button" class="chip goal-chip" data-goal="${g.id}"><span>${g.icon}</span>${t('goal_' + g.id)}</button>`).join("");
  $$("#goal-grid .chip").forEach(btn => {
    if (btn.dataset.goal === onb.goal) btn.classList.add("active");
    btn.onclick = () => {
      onb.goal = btn.dataset.goal;
      $$("#goal-grid .chip").forEach(x => x.classList.toggle("active", x === btn));
      $("#onb-finish").disabled = false;
    };
  });
}

function showScreen(name){
  $$(".screen").forEach(s => s.classList.remove("active"));
  const el = $("#" + name + "-screen");
  if (el) el.classList.add("active");
  
  const popup = $("#feedback-popup");
  if (popup) { popup.className = "feedback-popup"; popup.hidden = true; }

  if (name !== "lesson") {
    $$(".lesson-card").forEach(el => el.hidden = true);
  }

  const withNav = ["home","lessons","levels","dictionary","profile"];
  $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.screen === name));
  $("#bottom-nav").style.display = withNav.includes(name) ? "grid" : "none";
  
  $("#main-content").scrollTo({ top: 0, behavior: "smooth" });
}

function updateStats(){
  const done = doneLevels();
  const total = totalLevels();
  const pct = Math.round(done / total * 100);
  
  $("#xp").textContent = state.xp;
  $("#best-xp").textContent = state.xp;
  $("#profile-xp").textContent = state.xp;
  $("#done-count").textContent = done;
  $("#profile-lessons").textContent = done;
  $("#word-count").textContent = done * 5;
  $("#profile-words").textContent = done * 5;
  $("#progress-label").textContent = pct + "%";
  $("#progress-fill").style.width = pct + "%";

  $("#course-sub").textContent = `5 ${t('nav_lessons').toLowerCase()} · ${done} / ${total}`;
  $("#course-status").textContent = state.premium ? t('premium_status') : (done === total ? t('completed') : t('in_way'));
}

function renderCategories(){
  $("#category-list").innerHTML = CATEGORIES.map((c, i) => {
    const prog = state.progress[c.id];
    const pct = Math.round(prog.levels / c.levels * 100);
    const locked = !isCatUnlocked(i);
    const right = locked ? `<span class="lock premium-lock">${i >= FREE_CATEGORIES && !state.premium ? '👑' : '🔒'}</span>` : `<span class="lesson-arrow arrow-circle">${prog.levels === c.levels ? "→" : "→"}</span>`;

    return `<button type="button" class="lesson-item ${locked ? "locked" : ""}" data-cat="${i}">
      <span class="lesson-icon">${c.icon}</span>
      <span class="lesson-main">
        <b>${t('cat_' + c.id)}</b>
        <small>${prog.levels} / ${c.levels} · ${pct}%</small>
        <span class="mini-track"><span style="width:${pct}%"></span></span>
      </span>
      ${right}
    </button>`;
  }).join("");

  $$("#category-list .lesson-item").forEach(btn => {
    btn.onclick = () => {
      const i = Number(btn.dataset.cat);
      if (!isCatUnlocked(i)) { 
        if (i >= FREE_CATEGORIES && !state.premium) $("#premium-modal").removeAttribute("hidden");
        else alert("Сначала сдайте экзамен по предыдущей категории!");
        return; 
      }
      openCategory(i);
    };
  });
}

function openCategory(i){
  currentCat = i;
  const c = CATEGORIES[i];
  const prog = state.progress[c.id];
  $("#levels-title").textContent = `${c.icon} ${t('cat_' + c.id)}`;
  $("#levels-sub").textContent = `${c.levels} ${t('levels')} · ${prog.levels} / ${c.levels}`;

  let html = Array.from({ length: c.levels }, (_, k) => {
    const unlocked = k <= prog.levels;
    return `<button type="button" class="level-chip ${k < prog.levels ? "done" : ""} ${k === prog.levels ? "current" : ""}" data-level="${k}" ${unlocked ? "" : "disabled"}>
      <span>${unlocked ? k + 1 : "🔒"}</span>
      <small>${k < prog.levels ? "✓" : unlocked ? "урок" : ""}</small>
    </button>`;
  }).join("");

  if (prog.levels === c.levels) {
    const examPassed = prog.exam;
    html += `<button type="button" class="level-chip exam-chip ${examPassed ? "done" : "current"}" id="btn-exam" style="grid-column: 1 / -1; aspect-ratio: auto; padding: 15px;">
      <span style="font-size:20px; margin-bottom:5px;">${examPassed ? "🏆" : "🎓"}</span>
      <small style="font-size:12px;">${examPassed ? "Экзамен сдан" : "Сдать экзамен"}</small>
    </button>`;
  }

  $("#level-grid").innerHTML = html;

  $$("#level-grid .level-chip").forEach(btn => {
    if (btn.id === "btn-exam") {
      btn.onclick = () => startLesson(i, c.levels, true);
    } else if (!btn.disabled) {
      btn.onclick = () => startLesson(i, Number(btn.dataset.level), false);
    }
  });
  showScreen("levels");
}

function renderDictionary(filter = ""){
  const q = filter.toLowerCase();
  const items = [];
  CATEGORIES.forEach(c => c.words.forEach(w => {
    if ((w.bur + " " + getTrans(w)).toLowerCase().includes(q)) items.push({ ...w, cat: t('cat_' + c.id) });
  }));

  $("#dictionary-list").innerHTML = items.map(w => `
    <div class="dictionary-item">
      <div><b>${w.bur}</b><small>${getTrans(w)}</small><span class="dict-cat">${w.cat}</span></div>
    </div>
  `).join("") || "<p class='notice'>Ничего не найдено.</p>";
}

function updatePricingUI() {
  const btn = $("#home-activate-premium");
  const card = $("#home-premium-card");
  if (!btn || !card) return;

  if (state.premium) {
    card.classList.add("active");
    btn.textContent = t('plan_active');
    btn.disabled = true;
  } else {
    card.classList.remove("active");
    btn.textContent = t('plan_activate');
    btn.disabled = false;
  }
}

$("#confirm-reset").onclick = () => {
  CATEGORIES.forEach(c => state.progress[c.id] = { levels: 0, exam: false });
  state.xp = 0;
  save();
  updateStats();
  renderCategories();
  $("#reset-modal").setAttribute("hidden", "true");
  showScreen("home");
};

$("#redo-onboarding").onclick = () => {
  onb.lang = state.nativeLang;
  onb.goal = state.goal;
  $("#onb-step-1").hidden = false;
  $("#onb-step-2").hidden = true;
  renderOnboarding();
  showScreen("onboarding");
};

$("#onb-next").onclick = () => { $("#onb-step-1").hidden = true; $("#onb-step-2").hidden = false; };
$("#onb-back").onclick = () => { $("#onb-step-2").hidden = true; $("#onb-step-1").hidden = false; };
$("#onb-finish").onclick = () => {
  state.nativeLang = onb.lang; state.goal = onb.goal; state.onboarded = true;
  save(); applyLocalization(); applyPersonalization(); renderCategories(); showScreen("home"); updatePricingUI();
};

function applyPersonalization(){
  $("#hero-sub").textContent = t('hero_' + state.goal);
  $("#profile-lang").textContent = state.nativeLang || "—";
  $("#profile-goal").textContent = t('goal_' + state.goal) || "—";
}

function speak(text){
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ru-RU"; speechSynthesis.cancel(); speechSynthesis.speak(u);
}
$("#fc-speak").onclick = () => speak($("#fc-bur").textContent);
$("#daily-play").onclick = () => speak($("#daily-word").textContent);

$$(".nav-item").forEach(b => b.onclick = () => showScreen(b.dataset.screen));
$$("[data-go='lessons']").forEach(b => b.onclick = () => showScreen("lessons"));
$("#back-categories").onclick = () => showScreen("lessons");
$("#exit-lesson").onclick = () => showScreen("levels");
$("#success-finish").onclick = () => { openCategory(currentLesson.catIdx); };
$("#fail-restart").onclick = () => { startLesson(currentLesson.catIdx, currentLesson.levelIdx, currentLesson.isExam); };
$("#fc-continue").onclick = () => { currentLesson.index++; renderCard(); };
$("#word-search").oninput = e => renderDictionary(e.target.value);
$("#reset-progress").onclick = () => $("#reset-modal").removeAttribute("hidden");
$("#cancel-reset").onclick = () => $("#reset-modal").setAttribute("hidden", "true");
$("#close-premium").onclick = () => $("#premium-modal").setAttribute("hidden", "true");
$("#home-activate-premium").onclick = () => $("#premium-modal").removeAttribute("hidden");
$("#activate-premium").onclick = () => {
  state.premium = true; save(); $("#premium-modal").setAttribute("hidden", "true");
  $("#premium-badge").hidden = false; renderCategories(); updateStats(); updatePricingUI();
};

function createSnow() {
  const container = document.getElementById('snow-container');
  const snowflakes = ['❅', '❆', '❄', '✧', '·'];
  setInterval(() => {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.animationDuration = Math.random() * 3 + 3 + 's';
    flake.style.opacity = Math.random() * 0.5 + 0.4;
    container.appendChild(flake);
    setTimeout(() => flake.remove(), 6000);
  }, 200);
}

window.addEventListener("load", () => {
  load();
  applyLocalization();
  renderOnboarding();
  renderCategories();
  renderDictionary();
  updateStats();
  updatePricingUI();
  $("#premium-badge").hidden = !state.premium;

  const allWords = CATEGORIES.flatMap(c => c.words);
  const daily = allWords[new Date().getDate() % allWords.length];
  $("#daily-word").textContent = daily.bur;
  $("#daily-translation").textContent = getTrans(daily);

  if (state.onboarded) { applyPersonalization(); showScreen("home"); }
  else { showScreen("onboarding"); }

  createSnow();

  setTimeout(() => {
    const sp = $("#splash-screen");
    if (sp) { sp.classList.add("hidden"); setTimeout(() => sp.remove(), 500); }
  }, 1200);
});
