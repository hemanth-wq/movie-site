/* =========================================================================
   TAXONOMIES (8 Industries, 25 Languages, 23 Genres) & CATALOG DATA
   ========================================================================= */
const INDUSTRIES = [
  { slug: 'hollywood', label: 'Hollywood' },
  { slug: 'bollywood', label: 'Bollywood' },
  { slug: 'south', label: 'South' },
  { slug: 'korean', label: 'Korean' },
  { slug: 'british', label: 'British' },
  { slug: 'japanese', label: 'Japanese' },
  { slug: 'chinese', label: 'Chinese' },
  { slug: 'bengali', label: 'Bengali' }
];

const LANGUAGES = [
  { code: 'en', badge: 'EN', label: 'English' },
  { code: 'hi', badge: 'HI', label: 'Hindi' },
  { code: 'ta', badge: 'TA', label: 'Tamil' },
  { code: 'te', badge: 'TE', label: 'Telugu' },
  { code: 'ml', badge: 'ML', label: 'Malayalam' },
  { code: 'kn', badge: 'KN', label: 'Kannada' },
  { code: 'ja', badge: 'JA', label: 'Japanese' },
  { code: 'mr', badge: 'MR', label: 'Marathi' },
  { code: 'bn', badge: 'BN', label: 'Bengali' },
  { code: 'bho', badge: 'BHO', label: 'Bhojpuri' },
  { code: 'de', badge: 'DE', label: 'German' },
  { code: 'fr', badge: 'FR', label: 'French' },
  { code: 'pa', badge: 'PA', label: 'Punjabi' },
  { code: 'gu', badge: 'GU', label: 'Gujarati' },
  { code: 'ko', badge: 'KO', label: 'Korean' },
  { code: 'zh', badge: 'ZH', label: 'Chinese' },
  { code: 'es', badge: 'ES', label: 'Spanish' },
  { code: 'it', badge: 'IT', label: 'Italian' },
  { code: 'th', badge: 'TH', label: 'Thai' },
  { code: 'id', badge: 'ID', label: 'Indonesian' },
  { code: 'tr', badge: 'TR', label: 'Turkish' },
  { code: 'nl', badge: 'NL', label: 'Dutch' },
  { code: 'pl', badge: 'PL', label: 'Polish' },
  { code: 'fi', badge: 'FI', label: 'Finnish' },
  { code: 'hu', badge: 'HU', label: 'Hungarian' }
];

const GENRES = [
  'Drama', 'Action', 'Thriller', 'Crime', 'Comedy', 'Romance', 'Adventure',
  'Mystery', 'Science Fiction', 'Action & Adventure', 'Horror', 'Fantasy',
  'Sci-Fi & Fantasy', 'Family', 'Animation', 'History', 'War', 'Music',
  'Reality', 'Talk', 'War & Politics', 'Kids', 'Western'
].map(name => ({
  slug: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  label: name
}));

const FILTER_GROUPS = [
  [
    { label: 'Home', type: 'nav', value: 'all' },
    { label: 'Latest', type: 'nav', value: 'latest' }
  ],
  [
    { label: 'Hollywood', type: 'industry', value: 'hollywood' },
    { label: 'Bollywood', type: 'industry', value: 'bollywood' },
    { label: 'South', type: 'industry', value: 'south' },
    { label: 'Korean', type: 'industry', value: 'korean' }
  ],
  [
    { label: 'English', type: 'lang', value: 'en' },
    { label: 'Hindi', type: 'lang', value: 'hi' },
    { label: 'Tamil', type: 'lang', value: 'ta' },
    { label: 'Telugu', type: 'lang', value: 'te' }
  ],
  [
    { label: 'Drama', type: 'genre', value: 'drama' },
    { label: 'Action', type: 'genre', value: 'action' },
    { label: 'Thriller', type: 'genre', value: 'thriller' },
    { label: 'Crime', type: 'genre', value: 'crime' }
  ]
];

const DEMO_STREAM = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

const CATALOG = [
  { id: 'tt3896198', tmdb: '283995', type: 'movie', title: 'Guardians of the Galaxy Vol. 2', year: 2017, meta: '2h 17m', age: 'PG-13', imax: true, langs: ['en', 'hi', 'ta', 'te'], industries: ['hollywood'], genres: ['action', 'adventure', 'science-fiction', 'comedy'], score: '7.6', tagline: 'Obviously.', director: 'James Gunn', released: 'May 5, 2017', cast: [['Chris Pratt', 'Peter Quill'], ['Zoe Saldana', 'Gamora'], ['Dave Bautista', 'Drax']], palette: ['#4c1d95', '#ea580c'], latest: true, synopsis: 'The Guardians struggle to keep together as a team while dealing with their personal family issues, notably Star-Lord’s encounter with his father.' },
  { id: 'tt0478970', tmdb: '102899', type: 'movie', title: 'Ant-Man', year: 2015, meta: '1h 57m', age: 'UA', imax: false, langs: ['en', 'hi', 'ta', 'te', 'ml'], industries: ['hollywood'], genres: ['action', 'adventure', 'science-fiction'], score: '7.3', tagline: 'Heroes don’t get any bigger.', director: 'Peyton Reed', released: 'Jul 17, 2015', cast: [['Paul Rudd', 'Scott Lang'], ['Evangeline Lilly', 'Hope van Dyne']], palette: ['#7f1d1d', '#0f172a'], latest: true },
  { id: 'tt2015381', tmdb: '118340', type: 'movie', title: 'Guardians of the Galaxy', year: 2014, meta: '2h 01m', age: 'PG-13', imax: true, langs: ['en', 'hi', 'ta', 'te'], industries: ['hollywood'], genres: ['action', 'adventure', 'science-fiction'], score: '8.0', tagline: 'All heroes start somewhere.', director: 'James Gunn', released: 'Aug 1, 2014', cast: [['Chris Pratt', 'Star-Lord'], ['Vin Diesel', 'Groot']], palette: ['#1e3a8a', '#be185d'], latest: false },
  { id: 'tt0848228', tmdb: '24428', type: 'movie', title: 'The Avengers', year: 2012, meta: '2h 23m', age: 'PG-13', imax: true, langs: ['en', 'hi', 'ta', 'te'], industries: ['hollywood'], genres: ['action', 'adventure', 'science-fiction'], score: '8.0', tagline: 'Some assembly required.', director: 'Joss Whedon', released: 'May 4, 2012', cast: [['Robert Downey Jr.', 'Tony Stark'], ['Chris Evans', 'Steve Rogers']], palette: ['#0c4a6e', '#1e293b'], latest: false },
  { id: 'tt0800080', tmdb: '1724', type: 'movie', title: 'The Incredible Hulk', year: 2008, meta: '1h 54m', age: 'PG-13', imax: false, langs: ['en', 'hi', 'ta', 'te'], industries: ['hollywood'], genres: ['action', 'science-fiction'], score: '6.6', tagline: 'You’ll like him when he’s angry.', director: 'Louis Leterrier', released: 'Jun 13, 2008', cast: [['Edward Norton', 'Bruce Banner'], ['Liv Tyler', 'Betty Ross']], palette: ['#14532d', '#090d16'], latest: false },
  { id: 'tt29383379', tmdb: '1241982', type: 'movie', title: 'Marco', year: 2024, meta: '2h 25m', age: 'A', imax: false, langs: ['hi', 'ta', 'te', 'ml', 'kn'], industries: ['south'], genres: ['action', 'thriller', 'crime'], score: '7.5', tagline: 'Blood has no mercy.', director: 'Haneef Adeni', released: 'Dec 20, 2024', cast: [['Unni Mukundan', 'Marco']], palette: ['#450a0a', '#18181b'], latest: true },
  { id: 'tt9179430', tmdb: '698508', type: 'movie', title: 'Vikram', year: 2022, meta: '2h 54m', age: 'UA', imax: false, langs: ['hi', 'ta', 'te', 'ml', 'kn'], industries: ['south'], genres: ['action', 'thriller', 'crime'], score: '8.3', tagline: 'Once upon a time there lived a ghost.', director: 'Lokesh Kanagaraj', released: 'Jun 3, 2022', cast: [['Kamal Haasan', 'Vikram'], ['Vijay Sethupathi', 'Sandhanam']], palette: ['#27272a', '#09090b'], latest: false },
  { id: 'tt14209618', tmdb: '801532', type: 'movie', title: 'Game Changer', year: 2025, meta: '2h 44m', age: 'UA 13+', imax: false, langs: ['hi', 'ta', 'te', 'ml', 'kn'], industries: ['south'], genres: ['action', 'drama', 'thriller'], score: '7.1', tagline: 'One man against the system.', director: 'S. Shankar', released: 'Jan 10, 2025', cast: [['Ram Charan', 'Ram Nandan'], ['Kiara Advani', 'Jabilamma']], palette: ['#9a3412', '#1c1917'], latest: true },
  { id: 'tt41939482', tmdb: '261190', type: 'series', title: 'Sacred Jewel', year: 2026, meta: 'S01 EP02', age: '15', badgeType: 'ep', badgeText: 'S01 EP02', imax: false, langs: ['en', 'hi', 'ta', 'te', 'ko'], industries: ['korean'], genres: ['drama', 'mystery', 'thriller', 'fantasy'], score: '8.1', seasons: 1, episodesPerSeason: 8, palette: ['#312e81', '#0f172a'], latest: true },
  { id: 'tt38192494', tmdb: '129011', type: 'movie', title: 'Sabdham', year: 2025, meta: '2h 26m', age: '15', imax: false, langs: ['hi', 'ta', 'te', 'ml'], industries: ['south'], genres: ['horror', 'mystery', 'thriller'], score: '7.0', tagline: 'Every sound hides a secret.', director: 'Arivazhagan', released: 'Feb 28, 2025', cast: [['Aadhi', 'Ruben']], palette: ['#1e293b', '#020617'], latest: true },
  { id: 'tt3321987', tmdb: '128833', type: 'movie', title: 'Pravinkoodu Shappu', year: 2025, meta: '2h 28m', age: 'UA 16+', imax: false, langs: ['hi', 'ta', 'te', 'ml', 'kn'], industries: ['south'], genres: ['crime', 'mystery', 'thriller', 'comedy'], score: '7.4', director: 'Sreeraj Sreenivasan', released: 'Jan 16, 2025', palette: ['#78350f', '#1c1917'], latest: true },
  { id: 'tt32135710', tmdb: '124420', type: 'movie', title: 'Bromance', year: 2025, meta: '2h 19m', age: 'U', imax: false, langs: ['hi', 'ta', 'te', 'ml'], industries: ['south'], genres: ['comedy', 'adventure', 'drama'], score: '7.2', director: 'Arun D Jose', released: 'Feb 14, 2025', palette: ['#b45309', '#451a03'], latest: true },
  { id: 'tt36475261', tmdb: '245101', type: 'series', title: 'Pride and Prejudice', year: 2026, meta: 'S01', age: 'TV-PG', badgeType: 'season', badgeText: 'S01', imax: false, langs: ['en', 'hi', 'ta', 'te'], industries: ['british'], genres: ['drama', 'romance', 'history'], score: '7.9', seasons: 1, episodesPerSeason: 6, palette: ['#065f46', '#0f172a'], latest: true },
  { id: 'tt34375721', tmdb: '119988', type: 'movie', title: 'Operation Kabul', year: 2025, meta: '1h 37m', age: 'NR', imax: false, langs: ['hi', 'ta', 'te', 'hu'], industries: ['bollywood'], genres: ['action', 'war', 'thriller'], score: '6.9', director: 'S. Ali', released: 'Mar 2025', palette: ['#3f3f46', '#09090b'], latest: true },
  { id: 'tt12004706', tmdb: '101352', type: 'series', title: 'Panchayat', year: 2026, meta: 'S01-S05', age: 'UA 13+', badgeType: 'season', badgeText: 'S01-S05', imax: false, langs: ['hi', 'te'], industries: ['bollywood'], genres: ['comedy', 'drama'], score: '9.0', seasons: 5, episodesPerSeason: 8, palette: ['#365314', '#1a2e05'], latest: true },
  { id: 'tt5753856', tmdb: '70523', type: 'series', title: 'Dark', year: 2017, meta: 'S01 EP06', age: 'A', badgeType: 'ep', badgeText: 'S01 EP06', imax: false, langs: ['en', 'hi', 'de', 'te'], industries: ['british'], genres: ['mystery', 'sci-fi-and-fantasy', 'drama'], score: '8.7', seasons: 3, episodesPerSeason: 8, palette: ['#334155', '#020617'], latest: false },
  { id: 'tt28756872', tmdb: '229801', type: 'series', title: 'Jo Bachay Hain Sang Samait Lo', year: 2026, meta: 'S01', age: 'NC16', badgeType: 'season', badgeText: 'S01', imax: false, langs: ['en', 'hi', 'te'], industries: ['bollywood'], genres: ['drama', 'romance'], score: '7.8', seasons: 1, episodesPerSeason: 6, palette: ['#701a75', '#1e1b4b'], latest: true },
  { id: 'tt40415766', tmdb: '130041', type: 'movie', title: 'Dalimb', year: 2026, meta: '', age: 'A', imax: false, langs: ['hi', 'mr', 'te'], industries: ['bollywood'], genres: ['drama', 'crime'], score: '7.0', palette: ['#881337', '#090d16'], latest: true },
  { id: 'tt1281973', tmdb: '33441', type: 'series', title: 'Bigg Boss', year: 2026, meta: 'S20 EP92', age: 'UA 16+', badgeType: 'ep', badgeText: 'S20 EP92', imax: false, langs: ['hi', 'te', 'ta'], industries: ['bollywood'], genres: ['reality', 'talk'], score: '6.4', seasons: 2, episodesPerSeason: 10, palette: ['#991b1b', '#1e1b4b'], latest: true },
  { id: 'tt7979580', tmdb: '501929', type: 'movie', title: 'The Mitchells vs. the Machines', year: 2021, meta: '1h 50m', age: 'UA 7+', imax: false, langs: ['en', 'hi', 'te'], industries: ['hollywood'], genres: ['animation', 'family', 'comedy', 'kids', 'adventure'], score: '7.6', palette: ['#c2410c', '#312e81'], latest: false },
  { id: 'tt13927994', tmdb: '786892', type: 'movie', title: 'Salaar: Part 1 – Ceasefire', year: 2023, meta: '2h 55m', age: 'A', imax: true, langs: ['te', 'hi', 'ta', 'ml', 'kn'], industries: ['south'], genres: ['action', 'thriller', 'crime', 'drama'], score: '7.8', palette: ['#27272a', '#09090b'], latest: false },
  { id: 'tt12735488', tmdb: '801688', type: 'movie', title: 'Kalki 2898 AD', year: 2024, meta: '3h 01m', age: 'UA', imax: true, langs: ['te', 'hi', 'ta', 'en'], industries: ['south'], genres: ['action', 'adventure', 'science-fiction', 'fantasy'], score: '7.7', palette: ['#b45309', '#1e1b4b'], latest: true },
  { id: 'tt11821912', tmdb: '801881', type: 'movie', title: 'Devara: Part 1', year: 2024, meta: '2h 57m', age: 'UA', imax: false, langs: ['te', 'hi', 'ta', 'ml'], industries: ['south'], genres: ['action', 'drama', 'thriller'], score: '6.9', palette: ['#7f1d1d', '#020617'], latest: false },
  { id: 'tt27540542', tmdb: '1155089', type: 'movie', title: 'Lucky Baskhar', year: 2024, meta: '2h 30m', age: 'UA', imax: false, langs: ['te', 'hi', 'ta', 'ml'], industries: ['south'], genres: ['crime', 'drama', 'thriller'], score: '8.1', palette: ['#854d0e', '#064e3b'], latest: true },
  { id: 'tt10919420', tmdb: '93405', type: 'series', title: 'Squid Game', year: 2024, meta: 'S02', age: 'TV-MA', badgeType: 'season', badgeText: 'S02', imax: false, langs: ['ko', 'en', 'hi', 'te'], industries: ['korean'], genres: ['thriller', 'action-and-adventure', 'drama', 'mystery'], score: '8.0', seasons: 2, episodesPerSeason: 7, palette: ['#be185d', '#115e59'], latest: true },
  { id: 'tt8366590', tmdb: '114472', type: 'movie', title: 'Dear Comrade', year: 2019, meta: '2h 02m', age: 'UA', imax: false, langs: ['te', 'hi', 'ta', 'ml'], industries: ['south'], genres: ['action', 'drama', 'romance'], score: '7.4', palette: ['#9f1239', '#0f172a'], latest: false },
  { id: 'tt23849204', tmdb: '1184918', type: 'series', title: 'Sirens', year: 2025, meta: 'S01', age: 'A', badgeType: 'season', badgeText: 'S01', langs: ['en', 'hi', 'ta', 'te'], industries: ['hollywood'], genres: ['drama', 'comedy'], score: '7.3', seasons: 1, episodesPerSeason: 5, palette: ['#db2777', '#312e81'], latest: true },
  { id: 'tt30129441', tmdb: '239912', type: 'series', title: 'The Royals', year: 2025, meta: 'S01', age: 'A', badgeType: 'season', badgeText: 'S01', langs: ['en', 'hi', 'ta', 'te'], industries: ['bollywood'], genres: ['drama', 'romance', 'comedy'], score: '6.8', seasons: 1, episodesPerSeason: 8, palette: ['#92400e', '#1c1917'], latest: true },
  { id: 'tt31198812', tmdb: '240112', type: 'series', title: 'Bet', year: 2025, meta: 'S01', age: 'TV-MA', badgeType: 'season', badgeText: 'S01', langs: ['en', 'hi', 'ta', 'te'], industries: ['hollywood'], genres: ['thriller', 'mystery', 'drama'], score: '7.1', seasons: 1, episodesPerSeason: 10, palette: ['#991b1b', '#171717'], latest: true },
  { id: 'tt32018811', tmdb: '124099', type: 'movie', title: 'Aaromaley', year: 2025, meta: '2h 07m', age: '', langs: ['hi', 'ta', 'te', 'ml', 'kn'], industries: ['south'], genres: ['drama', 'romance'], score: '7.5', palette: ['#047857', '#042f2e'], latest: true },
  { id: 'tt33019944', tmdb: '129944', type: 'movie', title: 'Tere Ishk Mein', year: 2025, meta: '2h 49m', age: 'UA 16+', langs: ['hi', 'ta', 'te'], industries: ['bollywood'], genres: ['action', 'drama', 'romance', 'music'], score: '7.4', palette: ['#9a3412', '#18181b'], latest: true },
  { id: 'tt21190441', tmdb: '991100', type: 'movie', title: 'HIT: The Second Case', year: 2022, meta: '2h 01m', age: 'A', langs: ['te', 'hi', 'ta'], industries: ['south'], genres: ['crime', 'thriller', 'mystery'], score: '7.3', palette: ['#075985', '#020617'], latest: false },
  { id: 'tt23289160', tmdb: '940721', type: 'movie', title: 'Godzilla Minus One', year: 2023, meta: '2h 04m', age: 'UA 13+', imax: true, langs: ['ja', 'en', 'hi', 'te'], industries: ['japanese'], genres: ['action', 'science-fiction', 'horror', 'drama'], score: '8.3', palette: ['#1e293b', '#090d16'], latest: false },
  { id: 'tt1160419', tmdb: '438631', type: 'movie', title: 'Dune: Part Two', year: 2024, meta: '2h 46m', age: 'UA 13+', imax: true, langs: ['en', 'hi', 'ta', 'te', 'es', 'fr'], industries: ['hollywood'], genres: ['science-fiction', 'adventure', 'action'], score: '8.5', palette: ['#b45309', '#1c1917'], latest: false },
  { id: 'tt1630029', tmdb: '76600', type: 'movie', title: 'Avatar: The Way of Water', year: 2022, meta: '3h 12m', age: 'UA', imax: true, langs: ['en', 'hi', 'ta', 'te', 'zh'], industries: ['hollywood', 'chinese'], genres: ['science-fiction', 'adventure', 'action', 'fantasy'], score: '7.6', palette: ['#0369a1', '#0f172a'], latest: false },
  { id: 'tt15398776', tmdb: '872585', type: 'movie', title: 'Oppenheimer', year: 2023, meta: '3h 00m', age: 'UA', imax: true, langs: ['en', 'hi', 'fr', 'it', 'pl'], industries: ['hollywood', 'british'], genres: ['drama', 'history', 'war'], score: '8.4', palette: ['#9a3412', '#09090b'], latest: false },
  { id: 'tt5311514', tmdb: '372058', type: 'movie', title: 'Your Name', year: 2016, meta: '1h 46m', age: 'U', langs: ['ja', 'en', 'hi'], industries: ['japanese'], genres: ['animation', 'romance', 'drama', 'fantasy'], score: '8.4', palette: ['#2563eb', '#7e22ce'], latest: false },
  { id: 'tt11138512', tmdb: '639933', type: 'movie', title: 'The Northman', year: 2022, meta: '2h 17m', age: 'A', langs: ['en', 'nl', 'fi'], industries: ['hollywood'], genres: ['action', 'adventure', 'history', 'war'], score: '7.0', palette: ['#374151', '#030712'], latest: false },
  { id: 'tt6751668', tmdb: '496243', type: 'movie', title: 'Parasite', year: 2019, meta: '2h 12m', age: 'A', langs: ['ko', 'en', 'hi'], industries: ['korean'], genres: ['comedy', 'thriller', 'drama'], score: '8.5', palette: ['#14532d', '#09090b'], latest: false },
  { id: 'tt1877830', tmdb: '414906', type: 'movie', title: 'The Batman', year: 2022, meta: '2h 56m', age: 'UA 16+', imax: true, langs: ['en', 'hi', 'es', 'tr'], industries: ['hollywood', 'british'], genres: ['crime', 'mystery', 'thriller', 'action'], score: '7.8', palette: ['#7f1d1d', '#09090b'], latest: false },
  { id: 'tt9419884', tmdb: '594767', type: 'movie', title: 'Bhool Bhulaiyaa 3', year: 2024, meta: '2h 38m', age: 'UA', langs: ['hi', 'pa', 'gu', 'bho'], industries: ['bollywood'], genres: ['horror', 'comedy'], score: '6.3', palette: ['#7c2d12', '#1e1b4b'], latest: false },
  { id: 'tt8999762', tmdb: '601920', type: 'movie', title: 'Bohurupi', year: 2024, meta: '2h 25m', age: 'UA', langs: ['bn', 'hi'], industries: ['bengali', 'bollywood'], genres: ['crime', 'thriller', 'drama'], score: '7.7', palette: ['#991b1b', '#0f172a'], latest: false },
  { id: 'tt16311594', tmdb: '923100', type: 'movie', title: 'Ong-Bak: Legacy', year: 2024, meta: '1h 52m', age: 'UA 16+', langs: ['th', 'id', 'en'], industries: ['chinese'], genres: ['action', 'adventure'], score: '6.9', palette: ['#854d0e', '#1c1917'], latest: false },
  { id: 'tt0903747', tmdb: '1396', type: 'series', title: 'The West Frontier', year: 2025, meta: 'S01', age: 'TV-MA', badgeType: 'season', badgeText: 'S01', langs: ['en', 'es'], industries: ['hollywood'], genres: ['western', 'war-and-politics', 'drama'], score: '8.2', seasons: 1, episodesPerSeason: 6, palette: ['#78350f', '#09090b'], latest: false }
];
