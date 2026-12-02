'use strict';

const history = 'https://www.prlib.ru/history/619184';

const people = [
  {id:'zhukov', name:'Георгий Жуков', full:'Георгий Константинович Жуков', years:'1896–1974', group:'command', role:'Командующий Западным фронтом',
   lead:'В октябре 1941 года возглавил Западный фронт, войска которого обороняли главные подступы к столице.',
   story:'Под его командованием армии Западного фронта удерживали рубежи к западу от Москвы, а в начале декабря перешли в контрнаступление. Сражение за столицу Жуков позднее особо выделял среди операций, которыми руководил.',
   source:'https://www.prlib.ru/news/1181514', sourceName:'Президентская библиотека'},
  {id:'rokossovsky', name:'Константин Рокоссовский', full:'Константин Константинович Рокоссовский', years:'1896–1968', group:'command', role:'Командующий 16-й армией',
   lead:'Осенью 1941 года 16-я армия Рокоссовского держала оборону на Волоколамском направлении.',
   story:'В её составе сражалась 316-я стрелковая дивизия. После тяжёлых оборонительных боёв армия участвовала в декабрьском контрнаступлении Западного фронта.',
   source:'https://militera.lib.ru/memo/russian/moscow2/03.html', sourceName:'Воспоминания участников битвы'},
  {id:'dovator', name:'Лев Доватор', full:'Лев Михайлович Доватор', years:'1903–1941', group:'command', role:'Командир кавалерийского корпуса',
   lead:'Осенью 1941 года его кавалеристы прикрывали отход советских войск на Волоколамском направлении.',
   story:'В ноябре Доватор возглавил 3-й кавалерийский корпус, вскоре преобразованный во 2-й гвардейский. Корпус участвовал в обороне Москвы и декабрьском контрнаступлении. Доватор погиб 19 декабря у деревни Палашкино и был посмертно удостоен звания Героя Советского Союза.',
   source:'https://tatarica.org/ru/razdely/voennoe-delo/personalii/dovator-lev-mihajlovich', sourceName:'Биография в Татарской энциклопедии'},
  {"id": "konev", "name": "Иван Конев", "full": "Иван Степанович Конев", "years": "1897–1973", "group": "command", "role": "Командующий Калининским фронтом", "lead": "В октябре 1941 года Конев возглавил Калининский фронт, прикрывавший северо-западные подступы к Москве.", "story": "Войска фронта начали контрнаступление 5 декабря. 16 декабря 1941 года Конев доложил об освобождении Калинина, нынешней Твери. В Президентской библиотеке сохранилось его боевое донесение.", "source": "https://www.prlib.ru/item/1865523", "sourceName": "Боевое донесение Конева"},
  {"id": "govorov", "name": "Леонид Говоров", "full": "Леонид Александрович Говоров", "years": "1897–1955", "group": "command", "role": "Командующий 5-й армией", "lead": "В октябре 1941 года Говоров возглавил 5-ю армию, которая обороняла подступы к Москве на Можайском направлении.", "story": "В начале декабря армия участвовала в общем контрнаступлении Западного фронта. В январе 1942 года её войска освободили Можайск. Весной Говорова направили на Ленинградский фронт.", "source": "https://victorymuseum.ru/external-navigation/marshaly-pobedy/130150/", "sourceName": "Биография в Музее Победы"},
  {id:'zoya', name:'Зоя Космодемьянская', full:'Зоя Анатольевна Космодемьянская', years:'1923–1941', group:'recon', role:'Боец разведывательной части',
   lead:'Восемнадцатилетняя москвичка осенью 1941 года добровольно вступила в разведывательно-диверсионную часть Западного фронта.',
   story:'Во время задания на занятой противником территории её схватили. 29 ноября 1941 года Космодемьянскую казнили в деревне Петрищево. В феврале 1942 года ей посмертно присвоили звание Героя Советского Союза.',
   source:'https://www.prlib.ru/history/2065444', sourceName:'Президентская библиотека'},
  {"id": "voloshina", "name": "Вера Волошина", "full": "Вера Даниловна Волошина", "years": "1919–1941", "group": "recon", "role": "Боец разведывательной части", "lead": "Осенью 1941 года Волошина добровольно вступила в разведывательно-диверсионную часть Западного фронта и выходила с группой за линию фронта.", "story": "Во время ноябрьского задания она была ранена и попала в плен. 29 ноября 1941 года её казнили в Головкове, в тот же день, что и Зою Космодемьянскую. В 1994 году Волошиной посмертно присвоили звание Героя Российской Федерации.", "source": "https://nfreg.ru/novosti/pamyat-o-razvedchitse/", "sourceName": "Материалы Наро-Фоминского городского округа"},
  {"id": "kolesova", "name": "Елена Колесова", "full": "Елена Фёдоровна Колесова", "years": "1920–1942", "group": "recon", "role": "Разведчица части № 9903", "lead": "До войны Колесова работала в московской школе. Осенью 1941 года она вступила в часть № 9903 разведотдела Западного фронта.", "story": "Под Москвой Колесова выполняла разведывательные задания в тылу противника, в том числе в районе Старой Рузы. Позднее она возглавила группу, действовавшую в оккупированной Белоруссии.", "source": "https://mpei.ru/victory_75/Pages/heroes/KolesovaEF.aspx", "sourceName": "Биография на сайте МЭИ"},
  {"id": "krainov", "name": "Борис Крайнов", "full": "Борис Сергеевич Крайнов", "years": "Ноябрь 1941", "group": "recon", "role": "Командир разведгруппы части № 9903", "lead": "Крайнов командовал группой разведывательно-диверсионной части Западного фронта. В ноябре 1941 года в её составе действовала Зоя Космодемьянская.", "story": "Его донесение о задании группы помогает восстановить маршрут разведчиков и понять, как их пути разошлись в районе Петрищева.", "source": "https://1941-1942.ru/vtoroe-zadanie-gruppy-b-s-krajnova/", "sourceName": "Маршрут и донесение группы Крайнова"},
  {"id": "chekalin", "name": "Александр Чекалин", "full": "Александр Павлович Чекалин", "years": "1925–1941", "group": "recon", "role": "Партизан-разведчик отряда «Передовой»", "lead": "Осенью 1941 года Чекалин был разведчиком партизанского отряда «Передовой», действовавшего в Тульской области.", "story": "Он собирал сведения о противнике в районе Лихвина. В ноябре 1941 года Чекалин попал в плен и был казнён. В начале 1942 года ему посмертно присвоили звание Героя Советского Союза.", "source": "https://1418museum.ru/eksponaty/13g_exb-1209/", "sourceName": "Личные вещи Чекалина в музее «Дорога Памяти»"}
];

const battleOpening = 'https://www.prlib.ru/history/619587';
const counteroffensive = 'https://www.prlib.ru/history/2002744';
const mapBounds = {west:33.65, east:38.85, south:53.79, north:56.55};
const places = [
  {id:'vyazma', title:'Вязьма', lon:34.298, lat:55.211, event:0},
  {id:'volokolamsk', title:'Волоколамск', lon:35.957, lat:56.036, event:3},
  {id:'moscow', title:'Москва', lon:37.617, lat:55.755, event:2},
  {id:'petrishchevo', title:'Петрищево', lon:36.306, lat:55.496, event:4},
  {id:'naro', title:'Наро-Фоминск', lon:36.731, lat:55.387, event:6},
  {id:'tula', title:'Тула', lon:37.618, lat:54.193, event:1}
];

const events = [
  {date:'30 сентября 1941', short:'Начало битвы', title:'От Брянска до Вязьмы', phase:'Оборона', points:['vyazma'],
   paragraphs:["30 сентября удар пришёлся по войскам Брянского фронта. 2 октября основные силы немецкой группы армий «Центр» начали наступление на западном направлении. В начале октября под Вязьмой и Брянском были окружены крупные советские соединения.", "Окружённые части продолжали сопротивляться, пока советское командование собирало новые силы для обороны столицы. На западных подступах к Москве особенно важной стала Можайская линия обороны."], source:battleOpening},
  {date:'24 октября 1941', short:'Оборона Тулы', title:'Южные подступы', phase:'Оборона', points:['tula'],
   paragraphs:["Тула прикрывала южные подступы к столице и была крупным промышленным центром. Вместе с частями Красной армии её обороняли бойцы Тульского рабочего полка. Горожане строили укрепления и помогали снабжать защитников.", "Немецкие войска пытались обойти город. Тула удержалась, что помешало наступлению на Москву с юга. В декабре советские войска перешли здесь в наступление и отодвинули фронт от города."], source:'https://www.prlib.ru/history/619660'},
  {date:'7 ноября 1941', short:'Парад в Москве', title:'Парад на Красной площади', phase:'Оборона', points:['moscow'],
   paragraphs:["Утром 7 ноября на Красной площади прошёл военный парад в годовщину Октябрьской революции. В нём участвовали пехотинцы, кавалеристы и танкисты. В это время столица оставалась прифронтовым городом.", "Парад показал, что Москва продолжает обороняться. Снимок Анатолия Гаранина в экспозиции запечатлел войска, направлявшиеся к фронту после парада."], source:photoSource('hero'), label:'Фотография парада и её описание'},
  {date:'16 ноября 1941', short:'Волоколамское направление', title:'Волоколамский рубеж', phase:'Оборона', points:['volokolamsk'],
   paragraphs:["В середине ноября немецкие войска возобновили наступление на московском направлении. За подступы к Волоколамскому шоссе сражались соединения 16-й армии Константина Рокоссовского. Среди них была 316-я стрелковая дивизия.", "Шоссе вело к северо-западным окраинам Москвы. Под давлением противника части 16-й армии отходили на новые позиции и снова вступали в бой, пока в начале декабря Западный фронт не перешёл в контрнаступление."], source:people[1].source, label:'Воспоминания участников битвы'},
  {date:'29 ноября 1941', short:'Петрищево', title:'Зоя Космодемьянская', phase:'Оборона', points:['petrishchevo'],
   paragraphs:["Зоя Космодемьянская осенью 1941 года добровольно вступила в разведывательно-диверсионную часть Западного фронта. Во время задания в занятой противником деревне Петрищево её схватили. 29 ноября, в возрасте 18 лет, Зоя была казнена.", "В январе 1942 года о её гибели рассказала газета «Правда». В феврале Космодемьянской посмертно присвоили звание Героя Советского Союза. История Петрищева показывает, что борьба шла и за линией фронта."], source:people.find(person => person.id === "zoya").source},
  {date:'5–6 декабря 1941', short:'Контрнаступление', title:'Перелом под Москвой', phase:'Контрнаступление', points:['moscow','tula'],
   paragraphs:["5 декабря в контрнаступление перешли войска Калининского фронта, 6 декабря к ним присоединились армии Западного фронта. Советские войска действовали как к северо-западу от Москвы, так и на южных подступах к ней.", "В декабре были освобождены, в частности, Клин и Калинин (ныне Тверь). Противник отошёл от столицы. Отсюда принято отсчитывать наступательный этап Московской битвы."], source:counteroffensive},
  {date:'26 декабря 1941', short:'Наро-Фоминск', title:'Освобождение Наро-Фоминска', phase:'Контрнаступление', points:['naro'],
   paragraphs:["В конце декабря части 33-й армии Западного фронта начали бои за Наро-Фоминск. К исходу 25 декабря ударные группы завязали бой за город и 26 декабря освободили его.", "Наро-Фоминск стоял на реке Наре, на юго-западном направлении от Москвы. После его освобождения наступление продолжилось в направлении Боровска."], source:'https://www.prlib.ru/history/1831749'},
  {date:'20 апреля 1942', short:'Завершение битвы', title:'Итог Московской битвы', phase:'Общее наступление', points:['vyazma'],
   paragraphs:["20 апреля завершилась Ржевско-Вяземская наступательная операция. Она началась в январе 1942 года в продолжение декабрьского контрнаступления. Этой датой обычно заканчивают хронологию Московской битвы.", "План захвата Москвы был сорван, угроза непосредственного штурма столицы отступила. В то же время немецкая группировка сохраняла позиции под Ржевом и Вязьмой, а бои на центральном участке фронта продолжались."], source:history}
];

const portraitList = document.querySelector('#portraits');
const search = document.querySelector('#person-search');
const filters = [...document.querySelectorAll('.filter')];
const dialog = document.querySelector('#detail');
const detail = document.querySelector('#dialog-content');
let activeFilter = 'all';
let opener;


function link(url, label) {
  const external = url.startsWith('https://') ? ' target="_blank" rel="noopener"' : '';
  return '<a href="' + url + '"' + external + '>' + label + '</a>';
}

function photoCredit(id) {
  return photographs[id].by + ' · ' + link(photoSource(id), 'Источник фотографии');
}

function showDialog(content) {
  opener = document.activeElement;
  detail.innerHTML = content;
  dialog.showModal();
}

function showPerson(person) {
  const photo = photographs[person.id];
  const visual = '<img src="' + imagePath(person.id) + '" alt="' + photo.title + '">';
  const credit = '<p><small>Портрет · ' + (photo.date ? photo.date + ' · ' : '') +
    photoCredit(person.id) + '</small></p>';
  showDialog('<article class="bio-layout">' + visual +
    '<div class="dialog-copy"><p class="kicker">' + person.years + '</p><h2 id="dialog-title">' +
    person.full + '</h2><p><strong>' + person.role + '</strong></p><p>' + person.lead + '</p><p>' +
    person.story + '</p><p>' + link(person.source, person.sourceName) + '</p>' + credit + '</div></article>');
}

function normalize(text) {
  return text.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
}

function featurePerson(person) {
  const copy = document.querySelector('#featured-copy');
  const figure = document.querySelector('#featured-image');
  copy.innerHTML = '<p class="kicker">' + person.role + '</p><h3>' + person.name + '</h3><p>' + person.lead + '</p><button type="button" class="bio-open">Открыть биографию</button>';
  copy.querySelector('button').addEventListener('click', () => showPerson(person));
  figure.innerHTML = '<img src="' + imagePath(person.id) + '" alt="' + person.name + '"><figcaption>' + photographs[person.id].date + ' · ' + photoCredit(person.id) + '</figcaption>';
  for (const button of portraitList.children) button.setAttribute('aria-pressed', String(button.dataset.id === person.id));
}

function renderPeople() {
  const query = normalize(search.value);
  const items = people.filter(person =>
    (activeFilter === 'all' || person.group === activeFilter) &&
    query.split(/\s+/).every(word => normalize(person.full).includes(word))
  );
  portraitList.replaceChildren(...items.map(person => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'portrait';
    button.textContent = person.name;
    button.dataset.id = person.id;
    button.addEventListener('click', () => featurePerson(person));
    return button;
  }));
  document.querySelector('.people-stage').hidden = !items.length;
  if (items.length) featurePerson(items[0]);
  document.querySelector('#empty').hidden = items.length > 0;
  document.querySelector('#result-count').textContent = 'Найдено биографий: ' + items.length;
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    activeFilter = filter.dataset.filter;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    renderPeople();
  });
}
search.addEventListener('input', renderPeople);
renderPeople();

const dateList = document.querySelector('#dates');
const eventPanel = document.querySelector('#event');
const previous = document.querySelector('#prev-event');
const next = document.querySelector('#next-event');
const count = document.querySelector('#event-count');
let currentEvent = 0;

const dateButtons = events.map((event, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'date-button';
  button.setAttribute('aria-controls', 'event');
  button.innerHTML = '<small>' + event.date + '</small><span>' + event.short + '</span>';
  button.addEventListener('click', () => showEvent(index));
  return button;
});

const mapButtons = places.map(place => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'map-point';
  button.textContent = place.title;
  button.dataset.place = place.id;
  const x = (place.lon - mapBounds.west) / (mapBounds.east - mapBounds.west);
  const y = (mapBounds.north - place.lat) / (mapBounds.north - mapBounds.south);
  button.style.left = (x * 100) + '%';
  button.style.top = (y * 100) + '%';
  button.setAttribute('aria-controls', 'event');
  button.addEventListener('click', click => {
    showEvent(place.event);
    if (click.detail > 0 && window.matchMedia('(max-width: 850px)').matches) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      eventPanel.scrollIntoView({ block: 'start', behavior });
    }
  });
  return button;
});

const eventArticles = events.map(event => {
  const article = document.createElement('article');
  article.className = 'event-content';
  article.innerHTML = '<p class="event-phase">' + event.phase + '</p><p class="event-date">' +
    event.date + '</p><h3>' + event.title + '</h3>' + event.paragraphs.map(paragraph =>
      '<p class="event-description">' + paragraph + '</p>').join('') +
    '<p class="event-source">' + link(event.source, event.label || 'Читать в Президентской библиотеке') + '</p>';
  return article;
});
eventPanel.append(...eventArticles);

function showEvent(index) {
  currentEvent = index;
  const event = events[index];
  dateButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  mapButtons.forEach(button => {
    const active = event.points.includes(button.dataset.place);
    button.classList.toggle('highlight', active);
    button.setAttribute('aria-pressed', String(active));
  });
  eventArticles.forEach((article, i) => {
    const inactive = i !== index;
    article.inert = inactive;
    article.setAttribute('aria-hidden', String(inactive));
  });
  previous.setAttribute('aria-disabled', String(index === 0));
  next.setAttribute('aria-disabled', String(index === events.length - 1));
  count.textContent = (index + 1) + ' / ' + events.length;
}

previous.addEventListener('click', () => { if (currentEvent > 0) showEvent(currentEvent - 1); });
next.addEventListener('click', () => { if (currentEvent < events.length - 1) showEvent(currentEvent + 1); });
dateList.append(...dateButtons);
document.querySelector('#map-markers').append(...mapButtons);
showEvent(0);

document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
  const id = button.dataset.photo;
  const photo = photographs[id];
  showDialog('<img class="photo-full" src="' + imagePath(id) + '" alt="' + photo.title +
    '"><div class="dialog-copy"><p class="kicker">' + photo.date + '</p><h2 id="dialog-title">' +
    photo.title + '</h2><p>' + photo.text + '</p><p>' + photoCredit(id) + '</p></div>');
}));

dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => opener?.focus());

