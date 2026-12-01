/* ==========================================================================
   GuessASAP — AllAboutCine Edition
   Includes ALL screen/cinema/film-music icons from the original GuessASAP
   repo + 26 curated directors/TV/anime creators + 76 Movies, TV & Anime!
   ========================================================================== */

(function () {
  const HARD_LEGACY_NAMES = new Set([
    'Cate Blanchett',
    'Joaquin Phoenix',
    'Pedro Pascal',
    'Girish Karnad',
    'Prashanth Neel',
    'Ramesh Aravind',
    'Ambareesh',
    'Ravichandran',
    'Ennio Morricone',
    'Ilaiyaraaja',
    'Hamsalekha',
    'Arjun Janya'
  ]);

  const EXCLUDED_NAMES = new Set([
    'Ronald Reagan',
    'Volodymyr Zelenskyy',
    'Eric Cantona'
  ]);

  // Iconic film composers & cinema legends from the original repo
  const FILM_COMPOSER_OR_ICON_NAMES = new Set([
    'A. R. Rahman',
    'Hans Zimmer',
    'Ennio Morricone',
    'John Williams',
    'Ilaiyaraaja',
    'Hamsalekha',
    'Arjun Janya',
    'Walt Disney'
  ]);

  const DIRECTOR_NAMES = new Set([
    'Christopher Nolan',
    'Steven Spielberg',
    'Quentin Tarantino',
    'George Lucas',
    'Martin Scorsese',
    'James Cameron',
    'Denis Villeneuve',
    'Bong Joon-ho',
    'Hayao Miyazaki',
    'Akira Kurosawa',
    'Wes Anderson',
    'Stanley Kubrick',
    'Alfred Hitchcock',
    'David Fincher',
    'Greta Gerwig',
    'Jordan Peele',
    'Satyajit Ray',
    'Mani Ratnam',
    'S. S. Rajamouli',
    'Prashanth Neel',
    'Rishab Shetty',
    'Rakshit Shetty',
    'Upendra',
    'Shankar Nag',
    'Puttanna Kanagal',
    'Raj B. Shetty',
    'Charlie Chaplin',
    'Walt Disney',
    'Arjun Janya'
  ]);

  const ANIME_PERSON_NAMES = new Set([
    'Hayao Miyazaki',
    'Makoto Shinkai',
    'Satoshi Kon',
    'Hideaki Anno',
    'Eiichiro Oda',
    'Akira Toriyama',
    'Hajime Isayama',
    'Shinichirō Watanabe',
    'Mamoru Hosoda'
  ]);

  const TV_PERSON_NAMES = new Set([
    'Bryan Cranston',
    'Vince Gilligan',
    'Bob Odenkirk',
    'Peter Dinklage',
    'Steve Carell',
    'Pedro Pascal',
    'Zendaya',
    'Cillian Murphy',
    'Millie Bobby Brown',
    'Jenna Ortega',
    'Benedict Cumberbatch',
    'Henry Cavill',
    'Bella Ramsey',
    'Sadie Sink',
    'Sydney Sweeney',
    'Jeremy Allen White',
    'Ayo Edebiri',
    'Jennifer Aniston'
  ]);

  const VALID_SECTIONS = new Set([
    'Movies',
    'TV Series',
    'Anime',
    'Actors',
    'Directors',
    'Indian Cinema',
    'Kannada Cinema'
  ]);

  const rawPeople = window.GUESSASAP_PEOPLE || [];
  const seenKeys = new Set();
  const normalized = [];

  for (const p of rawPeople) {
    if (!p || !p.name || EXCLUDED_NAMES.has(p.name)) continue;
    const key = `${p.kind === 'title' ? 'title' : 'person'}:${p.name.trim().toLowerCase()}`;
    if (seenKeys.has(key)) continue;

    const origCats = Array.isArray(p.categories) ? p.categories : [p.category];
    const isTitle = p.kind === 'title';
    const isFilmComposer = FILM_COMPOSER_OR_ICON_NAMES.has(p.name);
    const hasCinemaTag = origCats.some((c) => VALID_SECTIONS.has(c) || c === 'TV & Anime');

    if (!isTitle && !hasCinemaTag && !isFilmComposer) continue;

    const mapped = new Set();
    const prof = (p.clues && p.clues[3]) || '';

    for (const c of origCats) {
      if (VALID_SECTIONS.has(c)) mapped.add(c);
      if (c === 'Indian') mapped.add('Indian Cinema');
      if (c === 'Kannada') mapped.add('Kannada Cinema');
    }

    if (!isTitle) {
      if (DIRECTOR_NAMES.has(p.name) || /\b(film director|filmmaker|showrunner|anime director)\b/i.test(prof)) {
        mapped.add('Directors');
      }
      if (ANIME_PERSON_NAMES.has(p.name)) {
        mapped.add('Anime');
      }
      if (TV_PERSON_NAMES.has(p.name)) {
        mapped.add('TV Series');
      }
      if (isFilmComposer) {
        mapped.add('Movies');
      }
    }

    const categories = [...mapped];
    if (categories.length === 0) continue;

    seenKeys.add(key);
    const difficulty =
      p.difficulty === 'easy' || p.difficulty === 'hard'
        ? p.difficulty
        : HARD_LEGACY_NAMES.has(p.name)
        ? 'hard'
        : 'easy';

    normalized.push({
      ...p,
      category: categories[0],
      categories,
      difficulty
    });
  }

  window.GUESSASAP_DATA = {
    CLUE_LABELS: [
      'Gender',
      'Age',
      'Height',
      'Profession',
      'Origin',
      'Active Era',
      'Major Milestone',
      'Signature Work',
      'Distinctive Fact',
      'Final Clue'
    ],

    CATEGORIES: [
      { id: 'all', label: 'All' },
      { id: 'Movies', label: 'Movies' },
      { id: 'TV Series', label: 'TV Series' },
      { id: 'Anime', label: 'Anime' },
      { id: 'Actors', label: 'Actors' },
      { id: 'Directors', label: 'Directors' },
      { id: 'Indian Cinema', label: 'Indian Cinema' },
      { id: 'Kannada Cinema', label: 'Kannada Cinema' }
    ],

    DIFFICULTIES: [
      { id: 'all', label: 'All', hint: 'Famous & deep cuts' },
      { id: 'easy', label: 'Easy', hint: 'Household icons' },
      { id: 'hard', label: 'Hard', hint: 'Cinephile deep cuts' }
    ],

    PEOPLE: normalized
  };
})();
