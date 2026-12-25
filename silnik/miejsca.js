
export const MIEJSCA = [
  {id: 'dwor', n: 'Dwór', p: 'Ceglany dwór w cieniu starych lip', z: [148, 13, -159], k: [74, 17, 74, 148, 3.5, -158], kp: [60, 23, 116, 148, 2, -158]},
  {id: 'dom', n: 'Dom', p: 'Dom między podwórzem a ogrodem', z: [127, 10, -182], k: [166, 24, 76, 127, 3, -183], kp: [172, 27, 92, 127, 3, -184]},
  {id: 'stajnia', n: 'Stajnia', p: 'Długa ceglana stajnia przy podwórzu', z: [146, 11, -199], k: [4, 30, 92, 146, 2, -199], kp: [350, 33, 128, 146, 1, -199]},
  {id: 'silosy', n: 'Silosy', p: 'Wieża i rząd stalowych silosów', z: [214, 24, -266], k: [118, 22, 118, 212, 6, -264], kp: [318, 27, 176, 216.5, 5, -265]},
  {id: 'parkur', n: 'Parkur', p: 'Kolorowe przeszkody na piasku', z: [205, 4, -228], k: [232, 33, 88, 206, 0, -231], kp: [226, 36, 112, 204, 0, -229]},
  {id: 'ogrod', n: 'Ogród za domem', p: 'Taras, warzywnik, szklarnia i owocowe drzewa', z: [116, 5, -205], k: [196, 28, 80, 118, 1, -203], kp: [200, 32, 100, 120, 1, -203]},
  {id: 'japonski', n: 'Ogród japoński', p: 'Stawy, czerwony mostek i klony palmowe', z: [163, 5, -66], k: [296, 28, 92, 160, 0, -68], kp: [296, 36, 134, 160, 0, -68]},
  {id: 'houseboat', n: 'Houseboat', p: 'Dom na wodzie na końcu czerwonej kładki', z: [7, 6, -178], k: [222, 13, 40, 9, 1.2, -178.5], kp: [222, 17, 62, 8.5, .5, -178.5]},
  {id: 'pawilon', n: 'Pawilon nad jeziorem', p: 'Trawnik, ognisko, plaża i pomost', z: [233, 8, -74], k: [292, 23, 96, 231, 1, -63], kp: [300, 31, 150, 234, 0, -64]},
  {id: 'osada', n: 'Osada na cyplu', p: 'Domy na palach za wałem i palisadą', z: [-280, 9, -167], k: [318, 28, 124, -280, 0, -166], kp: [318, 34, 170, -280, 0, -166]}
];

export const CALOSC = {poziom: {az: 41, el: 25, d: .98, x: 90, z: -172, m: 0, v: 34}, pion: {az: 6, el: 36, d: 1, x: 0, z: -150, m: 0, v: 40}};

export const POKAZ = [[null, 'poludnie'], ['dwor', 'poludnie'], ['ogrod', 'poludnie'], ['parkur', 'rano'], ['silosy', 'rano'], ['japonski', 'rano'], [null, 'zlota'], ['houseboat', 'zlota'], ['osada', 'zlota'], ['stajnia', 'zlota'], ['pawilon', 'wieczor'], ['dwor', 'wieczor'], [null, 'wieczor'], ['dom', 'rano']];
