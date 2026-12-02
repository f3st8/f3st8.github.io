'use strict';

const photographs = {
  voronov: {title:'Николай Петрович Воронов в военной форме', by:'Семейный архив', date:'Дата съёмки неизвестна', text:'Ранний портрет Николая Петровича Воронова из семейного архива. Автор и место съёмки неизвестны.', family:true},
  voronovLater: {title:'Николай Петрович Воронов с наградами', by:'Семейный архив', date:'Послевоенные годы', text:'Поздний портрет из семейного архива. Дата и автор снимка неизвестны.', family:true},
  hero: {title:'После парада на Красной площади', file:'RIAN archive 669659 Soviet troops head to front lines after 1941 Red Square parade.jpg', by:'Анатолий Гаранин · архив РИА Новости', license:'CC BY-SA 3.0', date:'7 ноября 1941', text:'Советские войска направляются к линии фронта после военного парада на Красной площади.'},
  artillery: {title:'Оборона Москвы', file:'RIAN archive 46802 The defense of Moscow.jpg', by:'Виктор Тёмин · архив РИА Новости', license:'CC BY-SA 3.0', date:'3 декабря 1941', text:'Советские артиллеристы на позиции в Московской области. Подлинный снимок из фотоколлекции РИА Новости.'},
  city: {title:'Город во время войны', file:'RIAN archive 669616 Wartime city life - Moscow in October - December 1941.jpg', by:'Анатолий Гаранин / архив РИА Новости', license:'CC BY-SA 3.0', date:'Октябрь – декабрь 1941', text:'Москва в военное время. Снимок входит в фотоподборку РИА Новости о жизни столицы осенью и зимой 1941 года.'},
  zhukov: {title:'Георгий Жуков', file:'Zhukov 1945 E010750410-v8 (cropped).jpg', by:'Сотрудник правительства Канады · Библиотека и архив Канады', date:'1945', text:'Фрагмент фотографии Георгия Жукова, сделанной в Берлине в июле 1945 года.'},
  rokossovsky: {title:'Константин Рокоссовский', file:'Konstanty Rokossowski, 1945.jpg', by:'Григорий Вайль', date:'Начало 1945 года', text:'Парадный портрет маршала Советского Союза. Снимок представлен в русскоязычном фотоархиве «Военный альбом».', publication:'https://waralbum.ru/55660/', publicationName:'Снимок в «Военном альбоме»'},
  dovator: {title:'Лев Михайлович Доватор', file:'Лев Михайлович Доватор.jpg', by:'Автор неизвестен', date:'1941', text:'Архивный портрет Льва Доватора.'},
  zoya: {title:'Зоя Космодемьянская', file:'Zoya Kosmodemyanskaya, 1941.png', by:'Автор неизвестен', date:'Около 1941 года', text:'Портрет Зои Космодемьянской. В феврале 1942 года фотография была опубликована в газетах «Правда» и «Комсомольская правда».'},
  konev: {"title": "Иван Степанович Конев", "file": "Ivan Konev 1945.jpg", "by": "Автор неизвестен", "date": "1945", "text": "Портрет Ивана Конева в военной форме."},
  govorov: {"title": "Леонид Александрович Говоров", "file": "Leonid Govorov 1.jpg", "by": "Министерство обороны Российской Федерации", "date": "1950", "license": "CC BY 4.0", "licensePath": "by/4.0", "text": "Послевоенный портрет Леонида Говорова."},
  voloshina: {"title": "Место памяти Веры Волошиной", "file": "Voloshina iva.jpg", "by": "Bosaia · Викисклад", "date": "2009", "text": "Ива в Головкове, связанная с историей гибели Веры Волошиной.", "caption": "Место памяти в Головкове"},
  chekalin: {"title": "Александр Павлович Чекалин", "file": "Aleksandr Chekalin.jpg", "by": "Автор неизвестен · газета «Известия»", "date": "5 февраля 1942", "text": "Портрет Чекалина, опубликованный в газете «Известия»."}
};

function imagePath(id) {
  return 'assets/' + id + '.' + (photographs[id].extension || 'jpg');
}

function photoSource(id) {
  return 'sources.html#' + id;
}

const photoRecords = document.querySelector('#photo-records');

if (photoRecords) {
  function sourceLink(url, label) {
    return '<a href="' + url + '" target="_blank" rel="noopener">' + label + '</a>';
  }

  for (const [id, photo] of Object.entries(photographs)) {
    const record = document.createElement('article');
    record.id = id;
    record.className = 'source-record';
    const original = 'https://commons.wikimedia.org/wiki/File:' +
      encodeURIComponent((photo.file || '').replaceAll(' ', '_')) + '?uselang=ru';
    const links = photo.family ? ['<a href="#family-source">О семейном источнике</a>'] : [sourceLink(original, 'Оригинал на Викискладе')];
    if (photo.publication) links.unshift(sourceLink(photo.publication, photo.publicationName));
    if (photo.license) {
      links.push(sourceLink('https://creativecommons.org/licenses/' + (photo.licensePath || 'by-sa/3.0') + '/deed.ru',
        'Лицензия ' + photo.license));
    }
    record.innerHTML = '<img src="' + imagePath(id) + '" alt="" loading="lazy">' +
      '<div><p class="source-date">' + photo.date + '</p><h2>' + photo.title + '</h2><p>' + photo.text +
      '</p><p class="source-credit">' + photo.by + '</p><p class="source-links">' +
      links.join('') + '</p></div>';
    photoRecords.append(record);
  }

  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
