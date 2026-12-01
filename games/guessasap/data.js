/* ==========================================================================
   GuessASAP — AllAboutCine Edition (Movies, TV Series, Actors, Directors & Anime)
   Filters loaded packs strictly to screen personalities across 5 pure sections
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
    'Ravichandran'
  ]);

  const EXCLUDED_NAMES = new Set([
    'Ronald Reagan',
    'Volodymyr Zelenskyy',
    'Eric Cantona'
  ]);

  const TV_ANIME_NAMES = new Set([
    'Hayao Miyazaki',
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
    'Jennifer Aniston',
    'Bryan Cranston',
    'Vince Gilligan',
    'Bob Odenkirk',
    'Peter Dinklage',
    'Steve Carell',
    'Makoto Shinkai',
    'Satoshi Kon',
    'Hideaki Anno',
    'Eiichiro Oda',
    'Akira Toriyama',
    'Hajime Isayama',
    'Shinichirō Watanabe',
    'Mamoru Hosoda'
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
    'Charlie Chaplin'
  ]);

  const VALID_SECTIONS = new Set([
    'Actors',
    'Directors',
    'Indian Cinema',
    'Kannada Cinema',
    'TV & Anime'
  ]);

  const rawPeople = window.GUESSASAP_PEOPLE || [];
  const seenNames = new Set();

  const normalizedPeople = [];
  for (const p of rawPeople) {
    if (!p || !p.name || EXCLUDED_NAMES.has(p.name)) continue;
    const key = p.name.trim().toLowerCase();
    if (seenNames.has(key)) continue;

    const origCats = Array.isArray(p.categories) ? p.categories : [p.category];
    const isAlreadyPure = origCats.some((c) => VALID_SECTIONS.has(c));
    if (!isAlreadyPure) continue;

    const mapped = new Set();
    const prof = (p.clues && p.clues[3]) || '';

    for (const c of origCats) {
      if (VALID_SECTIONS.has(c)) mapped.add(c);
      if (c === 'Indian') mapped.add('Indian Cinema');
      if (c === 'Kannada') mapped.add('Kannada Cinema');
    }

    if (DIRECTOR_NAMES.has(p.name) || /\b(film director|filmmaker|showrunner|anime director)\b/i.test(prof)) {
      mapped.add('Directors');
    }

    if (TV_ANIME_NAMES.has(p.name) || /\b(anime|manga|showrunner|television)\b/i.test(prof)) {
      mapped.add('TV & Anime');
    }

    // Pure directors who aren't primarily actors don't need to clutter Actors unless they act
    if (
      mapped.has('Directors') &&
      !/\b(actor|actress)\b/i.test(prof)
    ) {
      mapped.delete('Actors');
    }

    const categories = [...mapped];
    if (categories.length === 0) continue;

    seenNames.add(key);
    const difficulty =
      p.difficulty === 'easy' || p.difficulty === 'hard'
        ? p.difficulty
        : HARD_LEGACY_NAMES.has(p.name)
        ? 'hard'
        : 'easy';

    normalizedPeople.push({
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
      { id: 'Actors', label: 'Actors' },
      { id: 'Directors', label: 'Directors' },
      { id: 'Indian Cinema', label: 'Indian Cinema' },
      { id: 'Kannada Cinema', label: 'Kannada Cinema' },
      { id: 'TV & Anime', label: 'TV & Anime' }
    ],

    DIFFICULTIES: [
      { id: 'all', label: 'All', hint: 'Famous & deep cuts' },
      { id: 'easy', label: 'Easy', hint: 'Household icons' },
      { id: 'hard', label: 'Hard', hint: 'Cinephile deep cuts' }
    ],

    PEOPLE: normalizedPeople
  };
})();
