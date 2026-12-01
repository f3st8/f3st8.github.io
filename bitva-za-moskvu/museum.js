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
  {id:'zoya', name:'Зоя Космодемьянская', full:'Зоя Анатольевна Космодемьянская', years:'1923–1941', group:'recon', role:'Боец разведывательной части',
   lead:'Восемнадцатилетняя москвичка осенью 1941 года добровольно вступила в разведывательно-диверсионную часть Западного фронта.',
   story:'Во время задания на занятой противником территории её схватили. 29 ноября 1941 года Космодемьянскую казнили в деревне Петрищево. В феврале 1942 года ей посмертно присвоили звание Героя Советского Союза.',
   source:'https://www.prlib.ru/history/2065444', sourceName:'Президентская библиотека'}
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
   body:'Немецкие войска начали наступление на московском направлении. В октябре советские войска вели тяжёлые оборонительные бои под Брянском и Вязьмой. Часть соединений оказалась в окружении, а оборону столицы пришлось восстанавливать на новых рубежах.', source:battleOpening},
  {date:'24 октября 1941', short:'Оборона Тулы', title:'Южные подступы', phase:'Оборона', points:['tula'],
   body:'Оборона Тулы началась в конце октября. Вместе с частями Красной армии город защищал Тульский рабочий полк. Удержание Тулы помогло сорвать попытку обойти Москву с юга.', source:'https://www.prlib.ru/history/619660'},
  {date:'7 ноября 1941', short:'Парад в Москве', title:'Парад на Красной площади', phase:'Оборона', points:['moscow'],
   body:'Военный парад прошёл в годовщину Октябрьской революции. На фотографии Анатолия Гаранина, открывающей экспозицию, войска направляются к фронту после парада.', source:photoSource('hero'), label:'Фотография парада и её описание'},
  {date:'16 ноября 1941', short:'Волоколамское направление', title:'Волоколамский рубеж', phase:'Оборона', points:['volokolamsk'],
   body:'На подступах к Волоколамску шли тяжёлые бои. Среди соединений, оборонявших это направление в составе 16-й армии Константина Рокоссовского, была 316-я стрелковая дивизия.', source:people[1].source, label:'Воспоминания участников битвы'},
  {date:'29 ноября 1941', short:'Петрищево', title:'Зоя Космодемьянская', phase:'Оборона', points:['petrishchevo'],
   body:'В ноябре Зоя Космодемьянская выполняла задание в тылу противника. В деревне Петрищево её схватили и 29 ноября казнили. В феврале 1942 года ей посмертно присвоили звание Героя Советского Союза.', source:people[3].source},
  {date:'5–6 декабря 1941', short:'Контрнаступление', title:'Перелом под Москвой', phase:'Контрнаступление', points:['moscow','tula'],
   body:'5 декабря в контрнаступление перешли войска Калининского фронта, 6 декабря — Западного. В декабре советские войска освободили Клин и Калинин (ныне Тверь). Угроза непосредственного захвата столицы отступила.', source:counteroffensive},
  {date:'26 декабря 1941', short:'Наро-Фоминск', title:'Освобождение Наро-Фоминска', phase:'Контрнаступление', points:['naro'],
   body:'К исходу 25 декабря ударные группы 33-й армии завязали бои за Наро-Фоминск. 26 декабря город освободили. На этом участке советские войска продолжили наступление в направлении Боровска.', source:'https://www.prlib.ru/history/1831749'},
  {date:'20 апреля 1942', short:'Завершение битвы', title:'Итог Московской битвы', phase:'Общее наступление', points:['vyazma'],
   body:'Завершилась Ржевско-Вяземская наступательная операция. 20 апреля принято считать концом Московской битвы. Захват столицы был сорван, хотя бои на центральном участке фронта продолжались.', source:history}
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
  showDialog('<article class="bio-layout"><img src="' + imagePath(person.id) + '" alt="' + person.name +
    '"><div class="dialog-copy"><p class="kicker">' + person.years + '</p><h2 id="dialog-title">' +
    person.full + '</h2><p><strong>' + person.role + '</strong></p><p>' + person.lead + '</p><p>' +
    person.story + '</p><p>' + link(person.source, person.sourceName) + '</p><p><small>Фото' +
    (photo.date ? ' · ' + photo.date : '') + ' · ' + photoCredit(person.id) + '</small></p></div></article>');
}

function normalize(text) {
  return text.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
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
    button.innerHTML = '<figure><img alt="" loading="lazy" src="' + imagePath(person.id) +
      '"></figure><span class="info"><span class="role">' + person.role + '</span><strong>' + person.name +
      '</strong><span class="read">Читать биографию</span></span>';
    button.addEventListener('click', () => showPerson(person));
    return button;
  }));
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
  button.addEventListener('click', () => showEvent(place.event));
  return button;
});

function showEvent(index) {
  currentEvent = index;
  const event = events[index];
  dateButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  mapButtons.forEach(button => button.classList.toggle('highlight', event.points.includes(button.dataset.place)));
  previous.setAttribute('aria-disabled', String(index === 0));
  next.setAttribute('aria-disabled', String(index === events.length - 1));
  count.textContent = (index + 1) + ' / ' + events.length;
  eventPanel.innerHTML = '<div class="event-content"><p class="event-phase">' + event.phase +
    '</p><p class="event-date">' + event.date + '</p><h3>' + event.title + '</h3><p class="event-description">' +
    event.body + '</p>' + link(event.source, event.label || 'Читать в Президентской библиотеке') + '</div>';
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

