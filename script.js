const translations = {
  de: {
    nav_about: "Über uns",
    nav_handout: "Handout",
    btn_print: "📄 Als PDF speichern / Drucken",
    ho_profile_lbl: "Politische Ausrichtung & Grundwerte:",
    ho_col_topic: "Forderung",

    welcome: "WILLKOMMEN BEI DER PDG",
    main_title: "Freiheit für jeden – Gerechtigkeit für alle!",
    my_text: "Die PDG verbindet zwei starke politische Richtungen: Demokratie (freie Wahlen, Meinungsfreiheit, Menschenrechte und Mitbestimmung) und Sozialismus (soziale Gerechtigkeit, gleiche Chancen, staatliche Unterstützung und Schutz der Arbeitnehmer).",
    f1_title: "Unsere Richtung",
    f1_desc: "Eine gerechte und inklusive Politik.",
    f2_title: "Unsere Ideen",
    f2_desc: "Konkrete Lösungen für die Herausforderungen im Land.",
    f3_title: "Mitmachen",
    f3_desc: "Gemeinsam Veränderung gestalten.",
    btn_more: "Über uns ›",
    handout_title: "Text für Handout:",
    handout_text: "Hier steht der Text für das Handout auf Deutsch.",
    foreign_title: "Außenpolitik:",
    domestic_title: "Innenpolitik:",

    // Общие заголовки пунктов
    lbl_problem: "Problem:",
    lbl_solution: "Unsere Lösung:",
    lbl_finance: "Finanzierung:",

    // Внешняя политика (DE)
    fp1_title: "1. EU-Austritt und nationale Unabhängigkeit",
    fp1_prob: "Hohe Beiträge zum EU-Haushalt und strenge gemeinsame Regeln schränken die eigene Wirtschaft ein.",
    fp1_sol: "Ein Volksentscheid über den Austritt aus der EU (innerhalb von 100 Tagen), um eine eigene Handels- und Wirtschaftspolitik zu führen – bei gleichzeitiger Beibehaltung fairer Handelsabkommen.",
    fp1_fin: "Die eingesparten EU-Beiträge und Verwaltungskosten fließen direkt in nationale Projekte (Bildung, Gesundheit und Infrastruktur).",

    fp2_title: "2. Starke und souveräne Verteidigung",
    fp2_prob: "Nach dem Austritt aus der EU darf unser Land in Sicherheitsfragen nicht von anderen abhängig sein.",
    fp2_sol: "Wir investieren gezielt 5 % des Bruttoinlandsprodukts (BIP) in den Aufbau einer hochmodernen, technologisch führenden eigenen Armee. Damit garantieren wir langfristigen Frieden, stärken die heimische Forschung und schaffen direkte Karrierewege für Absolventen unserer polytechnischen Schulen (Fachrichtung „Armee und Technik“).",
    fp2_fin: "Durch die eingesparten EU-Beiträge und gerechte Steuern für umweltschädliche Großkonzerne – ohne Kürzungen bei Bildung, Gesundheit und Sozialem.",

    // Внутренняя политика (DE)
    dp1_title: "1. Polytechnische Schulen: Praxis statt nur Theorie",
    dp1_prob: "Schüler verlassen die Schule oft ohne praktische Fähigkeiten oder klare Berufsorientierung.",
    dp1_sol: "Einführung polytechnischer Schulen ab der 8./9. Klasse. Neben Pflichtfächern (Mathe, Deutsch, Englisch) wählen Schüler eine Fachrichtung: IT, Medizin, Technik, Wirtschaft, Umwelt oder Armee.",
    dp1_fin: "Umverteilung des Bildungsbudgets, Nutzung leerstehender Schulgebäude für Werkstätten sowie Kooperationen mit Unternehmen und Förderprogrammen.",

    dp2_title: "2. Kampf gegen Jugendarbeitslosigkeit",
    dp2_prob: "Junge Menschen finden ohne Berufserfahrung nur schwer einen Einstieg in den Arbeitsmarkt.",
    dp2_sol: "Einführung bezahlter Praktika und kostenloser Berufskurse.",
    dp2_fin: "Staatliche Förderprogramme und gezielte Unterstützung durch Unternehmen.",

    dp3_title: "3. Konsequenter Umweltschutz und Energiewende",
    dp3_prob: "Umweltverschmutzung und Abhängigkeit von veralteten Energiequellen.",
    dp3_sol: "Konsequenter Ausbau erneuerbarer Energien.",
    dp3_fin: "Höhere Steuern und Sanktionen für Unternehmen, die sich nicht an Umweltregeln halten."
  },
  ru: {
    nav_about: "О нас",
    nav_handout: "Handout (Раздатка)",
    btn_print: "📄 Сохранить в PDF / Печать",
    ho_profile_lbl: "Политическое направление и ценности:",
    ho_col_topic: "Требование",

    welcome: "ДОБРО ПОЖАЛОВАТЬ В PDG",
    main_title: "Свобода для каждого — справедливость для всех!",
    my_text: "PDG объединяет два сильных политических направления: демократию (свободные выборы, свобода слова, права человека и участие граждан в управлении) и социализм (социальная справедливость, равные возможности, государственная поддержка и защита трудящихся).",
    f1_title: "Наше направление",
    f1_desc: "Справедливая и инклюзивная политика.",
    f2_title: "Наши идеи",
    f2_desc: "Конкретные решения для вызовов в стране.",
    f3_title: "Участвовать",
    f3_desc: "Создаем перемены вместе.",
    btn_more: "О нас ›",
    handout_title: "Текст для раздаточного материала (Handout):",
    handout_text: "Здесь находится текст для раздаточного материала на русском языке.",
    foreign_title: "Внешняя политика:",
    domestic_title: "Внутренняя политика:",

    // Общие заголовки пунктов
    lbl_problem: "Проблема:",
    lbl_solution: "Наше решение:",
    lbl_finance: "Финансирование:",

    // Внешняя политика (RU)
    fp1_title: "1. Выход из ЕС и национальная независимость",
    fp1_prob: "Высокие взносы в бюджет ЕС и строгие общие правила ограничивают собственную экономику.",
    fp1_sol: "Проведение референдума о выходе из ЕС (в течение 100 дней) для ведения самостоятельной торговой и экономической политики — при одновременном сохранении честных торговых соглашений.",
    fp1_fin: "Сэкономленные взносы в ЕС и административные расходы напрямую направляются в национальные проекты (образование, здравоохранение и инфраструктуру).",

    fp2_title: "2. Сильная и суверенная оборона",
    fp2_prob: "После выхода из ЕС наша страна не должна зависеть от других в вопросах безопасности.",
    fp2_sol: "Мы целенаправленно инвестируем 5 % валового внутреннего продукта (ВВП) в создание ультрасовременной, технологически передовой собственной армии. Этим мы гарантируем долгосрочный мир, укрепляем отечественную науку и открываем прямые карьерные пути для выпускников наших политехнических школ (направление «Армия и техника»).",
    fp2_fin: "За счёт сэкономленных взносов в ЕС и справедливых налогов для крупных корпораций, загрязняющих окружающую среду — без сокращения расходов на образование, медицину и социальную сферу.",

    // Внутренняя политика (RU)
    dp1_title: "1. Политехнические школы: практика вместо голой теории",
    dp1_prob: "Школьники часто выпускаются без практических навыков и чёткой профориентации.",
    dp1_sol: "Введение политехнических школ с 8–9 класса. Помимо обязательных предметов (математика, немецкий, английский), ученики выбирают профиль: IT, медицина, техника, экономика, экология или армия.",
    dp1_fin: "Перераспределение бюджета на образование, использование пустующих школьных зданий под мастерские, а также сотрудничество с предприятиями и программами поддержки.",

    dp2_title: "2. Борьба с молодёжной безработицей",
    dp2_prob: "Молодым людям без опыта работы трудно найти первое место на рынке труда.",
    dp2_sol: "Введение оплачиваемых стажировок и бесплатных профессиональных курсов.",
    dp2_fin: "Государственные программы поддержки и целевое участие со стороны бизнеса.",

    dp3_title: "3. Последовательная защита экологии и энергетический переход",
    dp3_prob: "Загрязнение окружающей среды и зависимость от устаревших источников энергии.",
    dp3_sol: "Последовательное развитие возобновляемых источников энергии.",
    dp3_fin: "Повышенные налоги и санкции для компаний, не соблюдающих экологические нормы."
  }
};

function showPage(pageName) {
  document.getElementById('page-home').classList.remove('active');
  document.getElementById('page-about').classList.remove('active');
  document.getElementById('page-handout').classList.remove('active');
  
  document.getElementById('tab-about').classList.remove('active');
  document.getElementById('tab-handout').classList.remove('active');

  if (pageName === 'home') {
    document.getElementById('page-home').classList.add('active');
  } else if (pageName === 'about') {
    document.getElementById('page-about').classList.add('active');
    document.getElementById('tab-about').classList.add('active');
  } else if (pageName === 'handout') {
    document.getElementById('page-handout').classList.add('active');
    document.getElementById('tab-handout').classList.add('active');
  }
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


function setLang(lang) {
  document.getElementById('btn-de').classList.remove('active');
  document.getElementById('btn-ru').classList.remove('active');
  document.getElementById('btn-' + lang).classList.add('active');

  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  switchDisclaimerLang(lang);
}

function switchDisclaimerLang(lang) {
  const deText = document.querySelector("#disclaimer-banner .lang-de");
  const ruText = document.querySelector("#disclaimer-banner .lang-ru");

  if (!deText || !ruText) return;

  if (lang === "ru") {
    deText.style.display = "none";
    ruText.style.display = "block";
  } else {
    ruText.style.display = "none";
    deText.style.display = "block";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const banner = document.getElementById("disclaimer-banner");
  const closeBtn = document.getElementById("close-disclaimer");

  if (closeBtn && banner) {
    closeBtn.addEventListener("click", function () {
      banner.style.display = "none";
      document.body.style.paddingBottom = "0";
    });
  }
});
