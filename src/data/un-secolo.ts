// Data for the hidden page /un-secolo-denso-di-eventi.
// The prose lives in the page itself (word for word from Marco Faelli's text);
// this file holds only the visual extras: lifespans, dates and coordinates.

export type Ambito = 'politica' | 'filosofia' | 'lettere' | 'scienza' | 'arti';

export const ambiti: { id: Ambito; etichetta: string }[] = [
  { id: 'politica', etichetta: 'Politica e storia' },
  { id: 'filosofia', etichetta: 'Filosofia' },
  { id: 'lettere', etichetta: 'Lettere e spettacolo' },
  { id: 'scienza', etichetta: 'Scienza' },
  { id: 'arti', etichetta: 'Arti' },
];

export interface Vita {
  nome: string;
  nascita: number;
  morte: number;
  ambito: Ambito;
  /** 'prima' = "Verdi è stato contemporaneo di", 'dopo' = "Ma anche di" */
  gruppo: 'prima' | 'dopo';
}

const v = (nome: string, nascita: number, morte: number, ambito: Ambito, gruppo: 'prima' | 'dopo'): Vita => ({
  nome,
  nascita,
  morte,
  ambito,
  gruppo,
});

export const VERDI = { nascita: 1813, morte: 1901 };

export const vite: Vita[] = [
  // Verdi è stato contemporaneo di:
  v('Napoleone', 1769, 1821, 'politica', 'prima'),
  v('Talleyrand', 1754, 1838, 'politica', 'prima'),
  v('Wellington', 1769, 1852, 'politica', 'prima'),
  v('Metternich', 1773, 1859, 'politica', 'prima'),
  v('Luigi XVIII', 1755, 1824, 'politica', 'prima'),
  v('Barras', 1755, 1829, 'politica', 'prima'),
  v('Francesco I', 1768, 1835, 'politica', 'prima'),
  v('Zar Nicola I', 1796, 1855, 'politica', 'prima'),
  v('Pio VII', 1742, 1823, 'politica', 'prima'),
  v('Hegel', 1770, 1831, 'filosofia', 'prima'),
  v('Schopenhauer', 1788, 1860, 'filosofia', 'prima'),
  v('Fichte', 1762, 1814, 'filosofia', 'prima'),
  v('Schelling', 1775, 1854, 'filosofia', 'prima'),
  v('Kierkegaard', 1813, 1855, 'filosofia', 'prima'),
  v('Foscolo', 1778, 1827, 'lettere', 'prima'),
  v('Monti', 1754, 1828, 'lettere', 'prima'),
  v('Manzoni', 1785, 1873, 'lettere', 'prima'),
  v('Byron', 1788, 1824, 'lettere', 'prima'),
  v('Goethe', 1749, 1832, 'lettere', 'prima'),
  v('Jane Austen', 1775, 1817, 'lettere', 'prima'),
  v('Legendre', 1752, 1833, 'scienza', 'prima'),
  v('Volta', 1745, 1827, 'scienza', 'prima'),
  v('Faraday', 1791, 1867, 'scienza', 'prima'),
  v('Foucault', 1819, 1868, 'scienza', 'prima'),
  v('Goya', 1746, 1828, 'arti', 'prima'),
  v('David', 1748, 1825, 'arti', 'prima'),
  v('Canova', 1757, 1822, 'arti', 'prima'),
  v('Ingres', 1780, 1867, 'arti', 'prima'),
  v('Géricault', 1791, 1824, 'arti', 'prima'),
  v('Friedrich', 1774, 1840, 'arti', 'prima'),
  v('Turner', 1775, 1851, 'arti', 'prima'),
  v('Constable', 1776, 1837, 'arti', 'prima'),
  // Ma anche di:
  v('Gandhi', 1869, 1948, 'politica', 'dopo'),
  v('Churchill', 1874, 1965, 'politica', 'dopo'),
  v('De Gaulle', 1890, 1970, 'politica', 'dopo'),
  v('Eisenhower', 1890, 1969, 'politica', 'dopo'),
  v('Mussolini', 1883, 1945, 'politica', 'dopo'),
  v('Hitler', 1889, 1945, 'politica', 'dopo'),
  v('Stalin', 1878, 1953, 'politica', 'dopo'),
  v('Lenin', 1870, 1924, 'politica', 'dopo'),
  v('Mao Tse-tung', 1893, 1976, 'politica', 'dopo'),
  v('Ho Chi Minh', 1890, 1969, 'politica', 'dopo'),
  v('Gramsci', 1891, 1937, 'politica', 'dopo'),
  v('De Gasperi', 1881, 1954, 'politica', 'dopo'),
  v('Angelo Giuseppe Roncalli', 1881, 1963, 'politica', 'dopo'),
  v('Russell', 1872, 1970, 'filosofia', 'dopo'),
  v('Bergson', 1859, 1941, 'filosofia', 'dopo'),
  v('Husserl', 1859, 1938, 'filosofia', 'dopo'),
  v('Wittgenstein', 1889, 1951, 'filosofia', 'dopo'),
  v('Freud', 1856, 1939, 'filosofia', 'dopo'),
  v('Jung', 1875, 1961, 'filosofia', 'dopo'),
  v('Heidegger', 1889, 1976, 'filosofia', 'dopo'),
  v('Jaspers', 1883, 1969, 'filosofia', 'dopo'),
  v('Marcuse', 1898, 1979, 'filosofia', 'dopo'),
  v('Schlick', 1882, 1936, 'filosofia', 'dopo'),
  v('Carnap', 1891, 1970, 'filosofia', 'dopo'),
  v('Proust', 1871, 1922, 'lettere', 'dopo'),
  v('Mann', 1875, 1955, 'lettere', 'dopo'),
  v('Hemingway', 1899, 1961, 'lettere', 'dopo'),
  v('Chaplin', 1889, 1977, 'lettere', 'dopo'),
  v('Poincaré', 1854, 1912, 'scienza', 'dopo'),
  v('Einstein', 1879, 1955, 'scienza', 'dopo'),
  v('Madame Curie', 1867, 1934, 'scienza', 'dopo'),
  v('Fleming', 1881, 1955, 'scienza', 'dopo'),
  v('Bohr', 1885, 1962, 'scienza', 'dopo'),
  v('De Broglie', 1892, 1987, 'scienza', 'dopo'),
  v('Hilbert', 1862, 1943, 'scienza', 'dopo'),
  v('Picasso', 1881, 1973, 'arti', 'dopo'),
  v('Kandinskij', 1866, 1944, 'arti', 'dopo'),
  v('Léger', 1881, 1955, 'arti', 'dopo'),
  v('Munch', 1863, 1944, 'arti', 'dopo'),
  v('Braque', 1882, 1963, 'arti', 'dopo'),
  v('Modigliani', 1884, 1920, 'arti', 'dopo'),
  v('Ligabue', 1899, 1965, 'arti', 'dopo'),
  v('Tamara de Lempicka', 1898, 1980, 'arti', 'dopo'),
  v('Coco Chanel', 1883, 1971, 'arti', 'dopo'),
];

/** Things that did not exist yet in 1813, with the year they arrived (short labels). */
export interface Novita {
  id: string;
  voce: string;
  anno: number;
  nota: string;
}

export const novita: Novita[] = [
  { id: 'gas', voce: 'Illuminazione a gas', anno: 1814, nota: 'Londra' },
  { id: 'draisina', voce: 'Draisina', anno: 1817, nota: 'Karl Drais' },
  { id: 'antartide', voce: 'Antartide', anno: 1820, nota: 'primo avvistamento' },
  { id: 'elettromagnetismo', voce: 'Elettromagnetismo', anno: 1820, nota: 'Ørsted' },
  { id: 'chinino', voce: 'Chinino', anno: 1820, nota: 'Pelletier e Caventou' },
  { id: 'rosetta', voce: 'Stele di Rosetta', anno: 1822, nota: 'Champollion' },
  { id: 'carnot', voce: 'Ciclo di Carnot', anno: 1824, nota: 'Sadi Carnot' },
  { id: 'locomotiva', voce: 'Locomotiva', anno: 1825, nota: 'Stockton–Darlington' },
  { id: 'fotografia', voce: 'Fotografia', anno: 1826, nota: 'Niépce' },
  { id: 'fiammifero', voce: 'Fiammifero', anno: 1826, nota: 'John Walker' },
  { id: 'gameti', voce: 'Gameti femminili', anno: 1827, nota: 'von Baer' },
  { id: 'vis', voce: '“Vis vitalis”', anno: 1828, nota: 'Wöhler sintetizza l’urea' },
  { id: 'schiavitu', voce: 'Schiavitù nelle colonie inglesi', anno: 1833, nota: 'abolizione' },
  { id: 'inquisizione', voce: 'Inquisizione spagnola', anno: 1834, nota: 'abolizione' },
  { id: 'indice', voce: 'Copernico e Galileo all’Indice', anno: 1835, nota: 'tolti dall’Indice' },
  { id: 'feudalesimo', voce: 'Feudalesimo in Sardegna', anno: 1836, nota: 'abolizione' },
  { id: 'stelle', voce: 'Distanza delle stelle', anno: 1838, nota: 'Bessel' },
  { id: 'mesopotamia', voce: 'Mesopotamia', anno: 1843, nota: 'scavi di Khorsabad' },
  { id: 'nettuno', voce: 'Nettuno', anno: 1846, nota: 'Le Verrier e Galle' },
  { id: 'rotazione', voce: 'Rotazione terrestre', anno: 1851, nota: 'pendolo di Foucault' },
  { id: 'servitu', voce: 'Servitù della gleba in Russia', anno: 1861, nota: 'abolizione' },
  { id: 'schiavitu-usa', voce: 'Schiavitù negli Stati Uniti', anno: 1865, nota: 'abolizione' },
  { id: 'antisettici', voce: 'Antisettici in chirurgia', anno: 1867, nota: 'Lister' },
  { id: 'troia', voce: 'Troia', anno: 1871, nota: 'Schliemann' },
  { id: 'marte', voce: 'Satelliti di Marte', anno: 1877, nota: 'Asaph Hall' },
];

/** Map pins for the 1813 chapter: [longitude, latitude]. */
export interface Luogo {
  id: string;
  nome: string;
  coord: [number, number];
  tipo?: 'battaglia' | 'citta' | 'regione' | 'verdi';
}

export const luoghi: Luogo[] = [
  { id: 'roncole', nome: 'Roncole', coord: [10.03, 44.98], tipo: 'verdi' },
  { id: 'lipsia', nome: 'Lipsia', coord: [12.37, 51.34], tipo: 'battaglia' },
  { id: 'lutzen', nome: 'Lützen', coord: [12.14, 51.26], tipo: 'battaglia' },
  { id: 'bautzen', nome: 'Bautzen', coord: [14.42, 51.18], tipo: 'battaglia' },
  { id: 'dresda', nome: 'Dresda', coord: [13.74, 51.05], tipo: 'battaglia' },
  { id: 'parigi', nome: 'Francia', coord: [2.35, 48.86], tipo: 'citta' },
  { id: 'varsavia', nome: 'Varsavia', coord: [21.01, 52.23], tipo: 'citta' },
  { id: 'vitoria', nome: 'Vitoria', coord: [-2.67, 42.85], tipo: 'battaglia' },
  { id: 'sansebastian', nome: 'San Sebastian', coord: [-1.98, 43.32], tipo: 'battaglia' },
  { id: 'friuli', nome: 'Friuli', coord: [13.24, 46.06], tipo: 'regione' },
  { id: 'altoadige', nome: 'Alto Adige', coord: [11.35, 46.5], tipo: 'regione' },
  { id: 'trentino', nome: 'Trentino', coord: [11.12, 46.07], tipo: 'regione' },
  { id: 'cadore', nome: 'Cadore', coord: [12.37, 46.43], tipo: 'regione' },
  { id: 'polesine', nome: 'Polesine', coord: [11.79, 45.07], tipo: 'regione' },
  { id: 'illiria', nome: 'Provincie illiriche', coord: [14.51, 46.05], tipo: 'regione' },
  { id: 'napoli', nome: 'Regno di Napoli', coord: [14.27, 40.85], tipo: 'citta' },
  { id: 'caracas', nome: 'Caracas', coord: [-66.88, 10.49], tipo: 'citta' },
];
