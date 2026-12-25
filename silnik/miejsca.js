
export const MIEJSCA = [
  {id: 'dwor', n: 'Dwór', p: 'Ceglany dwór w cieniu starych lip', z: [148, 13, -159], k: [86, 13, 62, 148, 3.5, -158]},
  {id: 'dom', n: 'Dom', p: 'Dom między podwórzem a ogrodem', z: [127, 10, -182], k: [132, 22, 64, 127, 4, -183]},
  {id: 'stajnia', n: 'Stajnia', p: 'Długa ceglana stajnia przy podwórzu', z: [146, 11, -199], k: [4, 29, 84, 148, 2, -198]},
  {id: 'silosy', n: 'Silosy', p: 'Wieża i rząd stalowych silosów', z: [214, 24, -266], pion: 1.4, k: [312, 17, 122, 216, 9, -266]},
  {id: 'parkur', n: 'Parkur', p: 'Dziewięć przeszkód na piasku', z: [205, 4, -228], k: [330, 27, 92, 205, 1, -228]},
  {id: 'ogrod', n: 'Ogród za domem', p: 'Taras, warzywnik, szklarnia i owocowe drzewa', z: [116, 5, -205], k: [196, 26, 78, 118, 1, -203]},
  {id: 'japonski', n: 'Ogród japoński', p: 'Stawy, czerwony mostek i klony palmowe', z: [163, 5, -66], k: [296, 27, 88, 160, 0, -68]},
  {id: 'houseboat', n: 'Houseboat', p: 'Dom na wodzie na końcu czerwonej kładki', z: [7, 6, -178], k: [245, 13, 50, 10, 1, -179]},
  {id: 'pawilon', n: 'Pawilon nad jeziorem', p: 'Trawnik, ognisko, plaża i pomost', z: [233, 8, -74], k: [292, 21, 92, 231, 1, -63]},
  {id: 'osada', n: 'Osada na cyplu', p: 'Domy na palach za wałem i palisadą', z: [-280, 9, -167], k: [318, 27, 118, -280, 0, -166]}
];

export const POKAZ = [[null, 'poludnie'], ['dwor', 'poludnie'], ['ogrod', 'poludnie'], ['parkur', 'rano'], ['silosy', 'rano'], ['japonski', 'rano'], [null, 'zlota'], ['houseboat', 'zlota'], ['osada', 'zlota'], ['stajnia', 'zlota'], ['pawilon', 'wieczor'], ['dwor', 'wieczor'], [null, 'wieczor'], ['dom', 'rano']];
