/* ==========================================================================
   GuessASAP Dataset — Global Actors, Music & Sports Celebrities
   ========================================================================== */

(function () {
  window.GUESSASAP_PEOPLE = window.GUESSASAP_PEOPLE || [];

  const add = (name, categories, aliases, summary, clues) => {
    window.GUESSASAP_PEOPLE.push({ name, category: categories[0], categories, aliases, summary, clues });
  };

  // ==================== ACTORS ====================
  add('Leonardo DiCaprio', ['Actors'], ['dicaprio', 'leo dicaprio', 'leo'],
    'Oscar-winning American actor and environmentalist celebrated for four decades of cinema.', [
      'Male', '52 years old', '1.83 m (6\'0")', 'Actor & Film Producer', 'American (Los Angeles, California)',
      '1989 – Present', 'Won the Academy Award for Best Actor for The Revenant',
      'Starred in Titanic, Inception, and The Wolf of Wall Street',
      'Frequent Martin Scorsese collaborator and prominent climate activist',
      'Played Jack Dawson and Jordan Belfort (Initials: L. D.)'
    ]);

  add('Meryl Streep', ['Actors'], ['streep'],
    'Three-time Oscar winner holding the record for the most Academy Award acting nominations.', [
      'Female', '77 years old', '1.68 m (5\'6")', 'Actress', 'American (Summit, New Jersey)',
      '1971 – Present', 'Record 21 Academy Award acting nominations with 3 wins',
      'Starred in Sophie\'s Choice, The Devil Wears Prada, and The Iron Lady',
      'Renowned for mastering dozens of accents and dialects across her roles',
      'Portrayed Miranda Priestly and Margaret Thatcher (Initials: M. S.)'
    ]);

  add('Tom Hanks', ['Actors'], ['thomas hanks', 'hanks'],
    'Beloved two-time Oscar-winning American actor and filmmaker.', [
      'Male', '70 years old', '1.83 m (6\'0")', 'Actor & Filmmaker', 'American (Concord, California)',
      '1977 – Present', 'Won back-to-back Best Actor Academy Awards in 1994 and 1995',
      'Starred in Forrest Gump, Saving Private Ryan, and Cast Away',
      'Voiced Sheriff Woody in Toy Story and collects vintage typewriters',
      'Delivered "Life is like a box of chocolates" (Initials: T. H.)'
    ]);

  add('Scarlett Johansson', ['Actors'], ['scarlet johansson', 'johansson', 'scarjo'],
    'One of the highest-grossing box office actors in film history.', [
      'Female', '42 years old', '1.60 m (5\'3")', 'Actress & Singer', 'American (New York City)',
      '1994 – Present', 'One of the highest-grossing box office stars in cinema history',
      'Starred in Lost in Translation, Marriage Story, and the Avengers series',
      'Earned two Academy Award nominations in the same year (2020)',
      'Played Natasha Romanoff / Black Widow in the MCU (Initials: S. J.)'
    ]);

  add('Keanu Reeves', ['Actors'], ['keanu', 'reeves'],
    'Canadian actor behind two of modern cinema\'s most iconic action franchises.', [
      'Male', '62 years old', '1.86 m (6\'1")', 'Actor & Musician', 'Canadian (Born in Beirut, Lebanon)',
      '1984 – Present', 'Anchored two iconic multi-billion-dollar action film franchises',
      'Starred in The Matrix trilogy, Speed, and the John Wick series',
      'Co-founded ARCH Motorcycle and plays bass guitar in Dogstar',
      'Played Neo and a retired hitman avenging his puppy (Initials: K. R.)'
    ]);

  add('Robert Downey Jr.', ['Actors'], ['robert downey', 'robert downey junior', 'rdj'],
    'Oscar-winning actor who launched the Marvel Cinematic Universe as Tony Stark.', [
      'Male', '61 years old', '1.74 m (5\'8.5")', 'Actor & Producer', 'American (New York City)',
      '1970 – Present', 'Won the Academy Award for Best Supporting Actor for Oppenheimer',
      'Starred in Chaplin, Sherlock Holmes, and Iron Man',
      'Launched the Marvel Cinematic Universe in 2008 in a historic comeback',
      'Famous for playing billionaire genius Tony Stark (Initials: R. D. J.)'
    ]);

  add('Cillian Murphy', ['Actors'], ['murphy'],
    'Irish Academy Award-winning actor known for Oppenheimer and Peaky Blinders.', [
      'Male', '50 years old', '1.72 m (5\'7.5")', 'Actor', 'Irish (County Cork, Ireland)',
      '1996 – Present', 'First Irish-born performer to win the Best Actor Oscar',
      'Starred in 28 Days Later, Peaky Blinders, and Oppenheimer',
      'Appeared in six feature films directed by Christopher Nolan',
      'Portrayed Tommy Shelby and J. Robert Oppenheimer (Initials: C. M.)'
    ]);

  add('Zendaya', ['Actors', 'Celebrities'], ['zendaya coleman'],
    'Two-time Emmy-winning actress, singer, and global fashion figure.', [
      'Female', '30 years old', '1.78 m (5\'10")', 'Actress & Singer', 'American (Oakland, California)',
      '2009 – Present', 'Youngest two-time Primetime Emmy winner for Lead Actress in a Drama',
      'Starred in Euphoria, Dune, Challengers, and the Spider-Man trilogy',
      'Started on Disney Channel\'s Shake It Up before becoming a fashion icon',
      'Known professionally by her single first name; plays Chani and MJ (Initial: Z.)'
    ]);

  add('Morgan Freeman', ['Actors'], ['freeman'],
    'Acclaimed American actor and narrator with one of cinema\'s most recognizable voices.', [
      'Male', '89 years old', '1.88 m (6\'2")', 'Actor, Director & Narrator', 'American (Memphis, Tennessee)',
      '1964 – Present', 'Won Best Supporting Actor Oscar for Million Dollar Baby',
      'Starred in The Shawshank Redemption, Se7en, and The Dark Knight trilogy',
      'Celebrated for one of the most distinctive, resonant voices in film',
      'Played Red in Shawshank and Lucius Fox alongside Batman (Initials: M. F.)'
    ]);

  add('Tom Cruise', ['Actors'], ['cruise', 'thomas cruise'],
    'Global Hollywood action superstar renowned for performing his own death-defying stunts.', [
      'Male', '64 years old', '1.70 m (5\'7")', 'Actor & Film Producer', 'American (Syracuse, New York)',
      '1981 – Present', 'One of the highest-grossing box office stars in cinema history',
      'Starred in Top Gun, Mission: Impossible, Jerry Maguire, and Rain Man',
      'Famous for clinging to real aircraft and climbing the Burj Khalifa himself',
      'Played Ethan Hunt and Maverick (Initials: T. C.)'
    ]);

  add('Brad Pitt', ['Actors'], ['pitt', 'william bradley pitt'],
    'Two-time Academy Award winner as both actor and producer.', [
      'Male', '62 years old', '1.80 m (5\'11")', 'Actor & Film Producer', 'American (Shawnee, Oklahoma)',
      '1987 – Present', 'Won Oscars for producing 12 Years a Slave and acting in Once Upon a Time in Hollywood',
      'Starred in Fight Club, Se7en, Inglourious Basterds, and Ocean\'s Eleven',
      'Co-founded the acclaimed production company Plan B Entertainment',
      'Played Tyler Durden and Cliff Booth (Initials: B. P.)'
    ]);

  add('Johnny Depp', ['Actors'], ['depp'],
    'Chameleonic American actor known for eccentric, unforgettable film characters.', [
      'Male', '63 years old', '1.78 m (5\'10")', 'Actor & Musician', 'American (Owensboro, Kentucky)',
      '1984 – Present', 'Three-time Oscar nominee and longtime Tim Burton muse',
      'Starred in Pirates of the Caribbean, Edward Scissorhands, and Sweeney Todd',
      'Plays guitar in the rock supergroup Hollywood Vampires',
      'Portrayed Captain Jack Sparrow (Initials: J. D.)'
    ]);

  add('Denzel Washington', ['Actors'], ['denzel', 'washington'],
    'Two-time Oscar-winning American actor widely considered one of cinema\'s greatest.', [
      'Male', '71 years old', '1.85 m (6\'1")', 'Actor & Film Director', 'American (Mount Vernon, New York)',
      '1977 – Present', 'Won Academy Awards for Glory and Training Day; 10-time nominee',
      'Starred in Malcolm X, Remember the Titans, and The Equalizer',
      'Received the Cecil B. DeMille Award and Presidential Medal of Freedom',
      'Delivered the iconic line "King Kong ain\'t got nothing on me!" (Initials: D. W.)'
    ]);

  add('Al Pacino', ['Actors'], ['pacino', 'alfredo pacino'],
    'Triple Crown of Acting legend who defined crime cinema.', [
      'Male', '86 years old', '1.70 m (5\'7")', 'Actor', 'American (New York City)',
      '1967 – Present', 'Won the Triple Crown of Acting: Oscar, Emmy, and Tony Awards',
      'Starred in The Godfather trilogy, Scarface, Dog Day Afternoon, and Heat',
      'Won Best Actor Oscar for Scent of a Woman after seven prior nominations',
      'Played Michael Corleone and Tony Montana (Initials: A. P.)'
    ]);

  add('Robert De Niro', ['Actors'], ['de niro', 'deniro'],
    'Two-time Oscar winner and towering icon of American cinema.', [
      'Male', '83 years old', '1.77 m (5\'9.5")', 'Actor & Producer', 'American (New York City)',
      '1963 – Present', 'Won Academy Awards for The Godfather Part II and Raging Bull',
      'Starred in Taxi Driver, Goodfellas, Casino, and Killers of the Flower Moon',
      'Co-founded the Tribeca Film Festival and starred in 10 Scorsese films',
      'Delivered the famous mirror monologue "You talkin\' to me?" (Initials: R. D. N.)'
    ]);

  add('Christian Bale', ['Actors'], ['bale'],
    'British method actor famed for radical physical transformations.', [
      'Male', '52 years old', '1.83 m (6\'0")', 'Actor', 'British (Haverfordwest, Wales)',
      '1986 – Present', 'Won the Best Supporting Actor Oscar for The Fighter',
      'Starred in American Psycho, The Prestige, Ford v Ferrari, and The Dark Knight',
      'Gained and lost dramatic weight across roles from The Machinist to Vice',
      'Played Bruce Wayne / Batman in Christopher Nolan\'s trilogy (Initials: C. B.)'
    ]);

  add('Heath Ledger', ['Actors'], ['ledger'],
    'Australian actor whose posthumous Oscar-winning Joker redefined comic book cinema.', [
      'Male', 'Lived 28 years (1979 – 2008)', '1.85 m (6\'1")', 'Actor', 'Australian (Perth, Australia)',
      '1992 – 2008', 'Won a posthumous Academy Award for Best Supporting Actor in 2009',
      'Starred in 10 Things I Hate About You, A Knight\'s Tale, Brokeback Mountain, and The Dark Knight',
      'Kept a detailed character diary locked away to craft his most iconic villain',
      'Unforgettable as the Joker asking "Why so serious?" (Initials: H. L.)'
    ]);

  add('Jackie Chan', ['Actors', 'Celebrities'], ['chan'],
    'Hong Kong martial arts legend who fused slapstick comedy with death-defying stunts.', [
      'Male', '72 years old', '1.74 m (5\'8.5")', 'Actor, Martial Artist & Stuntman', 'Hong Kong',
      '1962 – Present', 'Received an Honorary Academy Award; Guinness record for most stunts by a living actor',
      'Starred in Police Story, Drunken Master, Rush Hour, and Kung Fu Panda (voice)',
      'Trained at the Peking Opera School and broke dozens of bones on set',
      'Global action-comedy icon famous for bloopers during end credits (Initials: J. C.)'
    ]);

  add('Bruce Lee', ['Actors', 'History'], ['lee jun fan'],
    'Martial arts icon and philosopher who bridged Eastern and Western cinema.', [
      'Male', 'Lived 32 years (1940 – 1973)', '1.72 m (5\'7.5")', 'Martial Artist, Actor & Philosopher', 'Chinese-American (San Francisco / Hong Kong)',
      '1941 – 1973', 'Founded the hybrid martial art philosophy Jeet Kune Do',
      'Starred in Fist of Fury, The Way of the Dragon, and Enter the Dragon',
      'Famous for his one-inch punch and wearing a yellow jumpsuit in Game of Death',
      'Advised the world to "Be water, my friend" (Initials: B. L.)'
    ]);

  add('Arnold Schwarzenegger', ['Actors', 'World Leaders'], ['schwarzenegger', 'arnold'],
    'Seven-time Mr. Olympia, Hollywood action titan, and 38th Governor of California.', [
      'Male', '79 years old', '1.88 m (6\'2")', 'Actor, Bodybuilder & Politician', 'Austrian-American (Thal, Austria)',
      '1968 – Present', '7-time Mr. Olympia champion and two-term Governor of California (2003–2011)',
      'Starred in The Terminator, Predator, Total Recall, and True Lies',
      'Nicknamed "The Austrian Oak" and "The Governator"',
      'Famous for the catchphrase "I\'ll be back" (Initials: A. S.)'
    ]);

  add('Will Smith', ['Actors', 'Celebrities'], ['smith', 'fresh prince'],
    'Grammy and Academy Award-winning actor and rapper.', [
      'Male', '58 years old', '1.88 m (6\'2")', 'Actor, Rapper & Producer', 'American (Philadelphia, Pennsylvania)',
      '1985 – Present', 'Won Best Actor Oscar for King Richard and 4 Grammy Awards',
      'Starred in The Fresh Prince of Bel-Air, Men in Black, Independence Day, and The Pursuit of Happyness',
      'First hip-hop artist to win a Grammy Award alongside DJ Jazzy Jeff',
      'Rose to fame as "The Fresh Prince" (Initials: W. S.)'
    ]);

  add('Angelina Jolie', ['Actors', 'Celebrities'], ['jolie'],
    'Oscar-winning actress, filmmaker, and longtime UN humanitarian envoy.', [
      'Female', '51 years old', '1.69 m (5\'6.5")', 'Actress, Filmmaker & Humanitarian', 'American (Los Angeles, California)',
      '1982 – Present', 'Won Best Supporting Actress Oscar for Girl, Interrupted and Jean Hersholt Humanitarian Award',
      'Starred in Lara Croft: Tomb Raider, Mr. & Mrs. Smith, Maleficent, and Changeling',
      'Served over 20 years with the UN Refugee Agency (UNHCR)',
      'Portrayed Lara Croft and Disney\'s horned villainess Maleficent (Initials: A. J.)'
    ]);

  add('Margot Robbie', ['Actors'], ['robbie'],
    'Australian actress and producer behind some of the decade\'s biggest cultural hits.', [
      'Female', '36 years old', '1.68 m (5\'6")', 'Actress & Film Producer', 'Australian (Dalby, Queensland)',
      '2008 – Present', 'Three-time Academy Award nominee and co-founder of LuckyChap Entertainment',
      'Starred in The Wolf of Wall Street, I, Tonya, Suicide Squad, and Barbie',
      'Produced and starred in the highest-grossing film of 2023 ($1.44B)',
      'Played Harley Quinn and Stereotypical Barbie (Initials: M. R.)'
    ]);

  add('Emma Stone', ['Actors'], ['stone', 'emily stone'],
    'Two-time Academy Award-winning American actress.', [
      'Female', '38 years old', '1.68 m (5\'6")', 'Actress & Producer', 'American (Scottsdale, Arizona)',
      '2004 – Present', 'Won two Best Actress Oscars for La La Land and Poor Things',
      'Starred in Easy A, Superbad, The Favourite, and Cruella',
      'Frequent creative collaborator with director Yorgos Lanthimos',
      'Played Mia in La La Land and Bella Baxter in Poor Things (Initials: E. S.)'
    ]);

  add('Natalie Portman', ['Actors'], ['portman'],
    'Harvard-educated Oscar-winning actress who started as a child prodigy.', [
      'Female', '45 years old', '1.60 m (5\'3")', 'Actress & Filmmaker', 'Israeli-American (Jerusalem)',
      '1994 – Present', 'Won Best Actress Oscar for Black Swan',
      'Starred in Léon: The Professional, V for Vendetta, Star Wars prequels, and Jackie',
      'Co-authored two scientific papers while studying psychology at Harvard',
      'Played Padmé Amidala and Jane Foster / Mighty Thor (Initials: N. P.)'
    ]);

  add('Audrey Hepburn', ['Actors', 'History'], ['hepburn'],
    'EGOT-winning Hollywood golden-age icon, fashion legend, and UNICEF ambassador.', [
      'Female', 'Lived 63 years (1929 – 1993)', '1.70 m (5\'7")', 'Actress & Humanitarian', 'British (Born in Brussels, Belgium)',
      '1948 – 1993', 'Achieved rare EGOT status (Emmy, Grammy, Oscar, Tony)',
      'Starred in Roman Holiday, Breakfast at Tiffany\'s, Sabrina, and My Fair Lady',
      'Devoted her later life to UNICEF fieldwork across Africa, Asia, and Latin America',
      'Immortalized in a black Givenchy gown outside Tiffany\'s (Initials: A. H.)'
    ]);

  add('Marilyn Monroe', ['Actors', 'History', 'Celebrities'], ['monroe', 'norma jeane'],
    'Eternal 1950s Hollywood icon and pop-culture legend.', [
      'Female', 'Lived 36 years (1926 – 1962)', '1.66 m (5\'5.5")', 'Actress, Model & Singer', 'American (Los Angeles, California)',
      '1945 – 1962', 'Top-billed comedy icon whose films grossed $200M in a single decade',
      'Starred in Some Like It Hot, Gentlemen Prefer Blondes, and The Seven Year Itch',
      'Born Norma Jeane Mortenson; inspired Andy Warhol\'s famed silkscreen portraits',
      'Iconic for her billowing white dress over a subway grate (Initials: M. M.)'
    ]);

  add('Charlie Chaplin', ['Actors', 'History'], ['chaplin', 'charles chaplin'],
    'Silent-film genius who created The Tramp and co-founded United Artists.', [
      'Male', 'Lived 88 years (1889 – 1977)', '1.65 m (5\'5")', 'Actor, Filmmaker & Composer', 'British (London, England)',
      '1899 – 1976', 'Knighted and received a record 12-minute standing ovation at the 1972 Oscars',
      'Directed and starred in The Kid, City Lights, Modern Times, and The Great Dictator',
      'Composed the music for many of his own films including the song "Smile"',
      'Instantly recognizable by his bowler hat, cane, and toothbrush mustache (Initials: C. C.)'
    ]);

  add('Ryan Reynolds', ['Actors', 'Celebrities'], ['reynolds'],
    'Quick-witted Canadian actor and entrepreneur known for Deadpool and Wrexham AFC.', [
      'Male', '50 years old', '1.88 m (6\'2")', 'Actor, Producer & Entrepreneur', 'Canadian (Vancouver, British Columbia)',
      '1991 – Present', 'Turned an R-rated antihero franchise into a multi-billion-dollar juggernaut',
      'Starred in Deadpool, Free Guy, The Proposal, and Detective Pikachu',
      'Co-owns Welsh football club Wrexham AFC and sold Mint Mobile for over $1B',
      'Plays the fourth-wall-breaking "Merc with a Mouth" (Initials: R. R.)'
    ]);

  add('Ryan Gosling', ['Actors'], ['gosling'],
    'Three-time Oscar-nominated Canadian actor known for range from noir to musicals.', [
      'Male', '46 years old', '1.84 m (6\'0.5")', 'Actor & Musician', 'Canadian (London, Ontario)',
      '1993 – Present', 'Won a Golden Globe for La La Land and earned 3 Oscar nominations',
      'Starred in The Notebook, Drive, Blade Runner 2049, and Barbie',
      'Started as a Mouseketeer on The Mickey Mouse Club alongside Britney Spears',
      'Performed "I\'m Just Ken" live at the Academy Awards (Initials: R. G.)'
    ]);

  add('Timothée Chalamet', ['Actors'], ['timothee chalamet', 'chalamet'],
    'Two-time Oscar-nominated French-American star of modern prestige cinema.', [
      'Male', '30 years old', '1.78 m (5\'10")', 'Actor', 'American-French (New York City)',
      '2008 – Present', 'Youngest Best Actor Oscar nominee in nearly 80 years for Call Me by Your Name',
      'Starred in Dune, Wonka, Little Women, and A Complete Unknown',
      'Played young Bob Dylan and the young chocolatier Willy Wonka',
      'Portrays Paul Atreides in Denis Villeneuve\'s Dune films (Initials: T. C.)'
    ]);

  add('Tom Holland', ['Actors'], ['holland'],
    'British actor who rose from stage dancer to Spider-Man.', [
      'Male', '30 years old', '1.73 m (5\'8")', 'Actor', 'British (Kingston upon Thames, London)',
      '2008 – Present', 'Won the BAFTA Rising Star Award and led a $1.9B Spider-Man blockbuster',
      'Starred in Spider-Man: No Way Home, The Impossible, and Uncharted',
      'Trained in ballet and gymnastics, debuting in Billy Elliot the Musical',
      'Plays Peter Parker in the Marvel Cinematic Universe (Initials: T. H.)'
    ]);

  add('Chris Hemsworth', ['Actors'], ['hemsworth'],
    'Australian star best known for wielding Mjolnir in the Marvel Cinematic Universe.', [
      'Male', '43 years old', '1.90 m (6\'3")', 'Actor', 'Australian (Melbourne, Australia)',
      '2002 – Present', 'Anchored one of the highest-grossing superhero sagas in film history',
      'Starred in Thor, The Avengers, Rush, Extraction, and Furiosa',
      'Older brother of actor Liam Hemsworth and started on soap opera Home and Away',
      'Plays the Norse God of Thunder, Thor (Initials: C. H.)'
    ]);

  add('Hugh Jackman', ['Actors'], ['jackman'],
    'Tony, Emmy, and Grammy-winning Australian actor famous for playing Wolverine.', [
      'Male', '58 years old', '1.88 m (6\'2")', 'Actor & Singer', 'Australian (Sydney, Australia)',
      '1994 – Present', 'Held a Guinness World Record for longest career as a live-action Marvel hero',
      'Starred in X-Men, Logan, The Prestige, Les Misérables, and The Greatest Showman',
      'Acclaimed Broadway song-and-dance showman who hosted the Oscars and Tonys',
      'Played adamantium-clawed mutant Wolverine for over two decades (Initials: H. J.)'
    ]);

  add('Joaquin Phoenix', ['Actors'], ['phoenix'],
    'Intense Oscar-winning actor renowned for fearless psychological portrayals.', [
      'Male', '52 years old', '1.73 m (5\'8")', 'Actor', 'American (Born in San Juan, Puerto Rico)',
      '1982 – Present', 'Won the Best Actor Academy Award for Joker',
      'Starred in Gladiator, Walk the Line, Her, The Master, and Napoleon',
      'Longtime animal rights activist and younger brother of River Phoenix',
      'Played Roman Emperor Commodus and Arthur Fleck / Joker (Initials: J. P.)'
    ]);

  add('Christopher Nolan', ['Actors'], ['nolan'],
    'Visionary British-American filmmaker celebrated for cerebral IMAX blockbusters.', [
      'Male', '56 years old', '1.81 m (5\'11")', 'Film Director, Writer & Producer', 'British-American (London, England)',
      '1998 – Present', 'Won Best Director and Best Picture Oscars for Oppenheimer; knighted in 2024',
      'Directed The Dark Knight, Inception, Interstellar, Dunkirk, and Memento',
      'Champions shooting on real 70mm IMAX film with practical effects over CGI',
      'Mastermind of time-bending epics from Inception to Tenet (Initials: C. N.)'
    ]);

  add('Steven Spielberg', ['Actors', 'Billionaires'], ['spielberg'],
    'Pioneering Hollywood director who invented the modern summer blockbuster.', [
      'Male', '79 years old', '1.72 m (5\'7.5")', 'Film Director & Producer', 'American (Cincinnati, Ohio)',
      '1964 – Present', 'Highest-grossing film director of all time with 3 Academy Awards',
      'Directed Jaws, E.T., Raiders of the Lost Ark, Jurassic Park, and Schindler\'s List',
      'Co-founded Amblin Entertainment and DreamWorks Studios',
      'Directed Saving Private Ryan and created Indiana Jones with George Lucas (Initials: S. S.)'
    ]);

  add('Quentin Tarantino', ['Actors'], ['tarantino'],
    'Two-time Oscar-winning auteur famous for sharp dialogue and nonlinear crime epics.', [
      'Male', '63 years old', '1.85 m (6\'1")', 'Film Director & Screenwriter', 'American (Knoxville, Tennessee)',
      '1987 – Present', 'Won Palme d\'Or and two Best Original Screenplay Oscars',
      'Directed Pulp Fiction, Reservoir Dogs, Kill Bill, Inglourious Basterds, and Django Unchained',
      'Self-taught cinephile who honed his encyclopedic film knowledge working in a video store',
      'Iconic director who vowed to retire after 10 feature films (Initials: Q. T.)'
    ]);

  add('Cate Blanchett', ['Actors'], ['blanchett'],
    'Two-time Oscar-winning Australian actress famed for commanding stage and screen roles.', [
      'Female', '57 years old', '1.74 m (5\'8.5")', 'Actress & Producer', 'Australian (Melbourne, Australia)',
      '1992 – Present', 'Won Academy Awards for The Aviator and Blue Jasmine; 8-time nominee',
      'Starred in Elizabeth, The Lord of the Rings, Carol, and Tár',
      'Served as co-artistic director of the Sydney Theatre Company',
      'Played elf queen Galadriel and conductor Lydia Tár (Initials: C. B.)'
    ]);

  add('Kate Winslet', ['Actors'], ['winslet'],
    'Oscar, Emmy, and Grammy-winning British actress who rose to fame in Titanic.', [
      'Female', '51 years old', '1.69 m (5\'6.5")', 'Actress', 'British (Reading, Berkshire)',
      '1991 – Present', 'Won Best Actress Oscar for The Reader and 2 Emmys including Mare of Easttown',
      'Starred in Titanic, Eternal Sunshine of the Spotless Mind, and Avatar: The Way of Water',
      'Held her breath underwater for over 7 minutes filming Avatar 2',
      'Portrayed Rose DeWitt Bukater opposite Leonardo DiCaprio (Initials: K. W.)'
    ]);

  add('Pedro Pascal', ['Actors'], ['pascal'],
    'Chilean-American actor who became television\'s beloved protector.', [
      'Male', '51 years old', '1.80 m (5\'11")', 'Actor', 'Chilean-American (Santiago, Chile)',
      '1996 – Present', 'SAG Award winner who headlined two of TV\'s biggest genre hits simultaneously',
      'Starred in Game of Thrones, Narcos, The Mandalorian, and The Last of Us',
      'Cast as Reed Richards / Mister Fantastic in the Marvel Cinematic Universe',
      'Played Din Djarin and Joel Miller (Initials: P. P.)'
    ]);

  add('Benedict Cumberbatch', ['Actors'], ['cumberbatch'],
    'British stage and screen star known for playing brilliant, eccentric minds.', [
      'Male', '50 years old', '1.83 m (6\'0")', 'Actor', 'British (London, England)',
      '2000 – Present', 'Two-time Oscar nominee, Emmy winner, and Olivier Award winner',
      'Starred in Sherlock, The Imitation Game, Doctor Strange, and The Power of the Dog',
      'Voiced the dragon Smaug in The Hobbit using motion capture',
      'Played modern Sherlock Holmes and Marvel\'s Sorcerer Supreme (Initials: B. C.)'
    ]);

  add('Anthony Hopkins', ['Actors'], ['hopkins', 'sir anthony hopkins'],
    'Two-time Oscar-winning Welsh acting legend.', [
      'Male', '88 years old', '1.74 m (5\'8.5")', 'Actor', 'Welsh / British (Port Talbot, Wales)',
      '1960 – Present', 'Oldest Best Actor Oscar winner in history (at age 83 for The Father)',
      'Starred in The Silence of the Lambs, The Remains of the Day, and Westworld',
      'Won his first Oscar with just 16 minutes of screen time',
      'Immortalized forensic psychiatrist Dr. Hannibal Lecter (Initials: A. H.)'
    ]);

  add('Harrison Ford', ['Actors'], ['ford'],
    'Iconic American star who portrayed two of cinema\'s most beloved adventure heroes.', [
      'Male', '84 years old', '1.85 m (6\'1")', 'Actor', 'American (Chicago, Illinois)',
      '1966 – Present', 'One of the highest-grossing domestic actors in Hollywood history',
      'Starred in Star Wars, Indiana Jones, Blade Runner, and The Fugitive',
      'Worked as a carpenter in Hollywood before George Lucas cast him',
      'Played Han Solo and archaeologist Indiana Jones (Initials: H. F.)'
    ]);

  add('Samuel L. Jackson', ['Actors'], ['samuel jackson', 'sam jackson'],
    'Prolific American actor whose films have grossed more than almost any star in history.', [
      'Male', '77 years old', '1.89 m (6\'2.5")', 'Actor', 'American (Washington, D.C.)',
      '1972 – Present', 'Appeared in over 150 films and received an Honorary Academy Award',
      'Starred in Pulp Fiction, Django Unchained, Jurassic Park, and the Avengers',
      'Played Jedi Master Mace Windu with a custom purple lightsaber',
      'Plays S.H.I.E.L.D. director Nick Fury (Initials: S. L. J.)'
    ]);

  // ==================== CELEBRITIES, MUSIC & SPORTS ====================
  add('Taylor Swift', ['Celebrities', 'Billionaires'], ['swift'],
    'Record-breaking American singer-songwriter and cultural phenomenon.', [
      'Female', '36 years old', '1.80 m (5\'11")', 'Singer-Songwriter & Musician', 'American (West Reading, Pennsylvania)',
      '2004 – Present', 'First artist to win Grammy Album of the Year four times',
      'Released Fearless, 1989, Folklore, Midnights, and led The Eras Tour',
      'Re-recorded her early albums as "Taylor\'s Version" to reclaim her masters',
      'Her devoted global fanbase is called "Swifties" (Initials: T. S.)'
    ]);

  add('Beyoncé', ['Celebrities'], ['beyonce', 'beyonce knowles', 'queen bey'],
    'Most-awarded artist in Grammy history and global performance icon.', [
      'Female', '45 years old', '1.70 m (5\'7")', 'Singer, Songwriter & Performer', 'American (Houston, Texas)',
      '1997 – Present', 'Holds the all-time record for the most Grammy Award wins in history',
      'Rose to fame in Destiny\'s Child before Lemonade, Renaissance, and Cowboy Carter',
      'First Black woman to headline Coachella and married to Jay-Z',
      'Known across the world as "Queen Bey" (Initial: B.)'
    ]);

  add('Michael Jackson', ['Celebrities', 'History'], ['jackson'],
    'The "King of Pop" whose music, videos, and dance moves reshaped global culture.', [
      'Male', 'Lived 50 years (1958 – 2009)', '1.75 m (5\'9")', 'Singer, Songwriter & Dancer', 'American (Gary, Indiana)',
      '1964 – 2009', 'Created Thriller, the best-selling music album of all time',
      'Fronted the Jackson 5 before classics "Billie Jean" and "Beat It"',
      'Popularized the moonwalk dance move and wore a single sequined white glove',
      'Revered globally as the "King of Pop" (Initials: M. J.)'
    ]);

  add('Michael Jordan', ['Celebrities', 'Billionaires'], ['jordan', 'air jordan'],
    'Six-time NBA champion who transformed basketball and global sneaker culture.', [
      'Male', '63 years old', '1.98 m (6\'6")', 'Former Basketball Player & Businessman', 'American (Brooklyn / North Carolina)',
      '1984 – 2003', 'Won 6 NBA titles and 6 Finals MVPs with a spotless 6–0 Finals record',
      'Led the 1990s Chicago Bulls dynasty and starred in Space Jam',
      'Built a billion-dollar Nike sneaker empire marked by the Jumpman logo',
      'Wore No. 23 and nicknamed "His Airness" (Initials: M. J.)'
    ]);

  add('LeBron James', ['Celebrities', 'Billionaires'], ['lebron', 'king james'],
    'NBA all-time leading scorer and four-time champion.', [
      'Male', '41 years old', '2.06 m (6\'9")', 'Professional Basketball Player', 'American (Akron, Ohio)',
      '2003 – Present', 'NBA all-time leading scorer (40,000+ points) and 4-time NBA Finals MVP',
      'Won championships with the Miami Heat, Cleveland Cavaliers, and Los Angeles Lakers',
      'First active NBA player to become a billionaire and 3-time Olympic gold medalist',
      'Nicknamed "King James" (Initials: L. J.)'
    ]);

  add('Kobe Bryant', ['Celebrities'], ['kobe', 'black mamba'],
    'Five-time NBA champion who spent his entire 20-year career with the Los Angeles Lakers.', [
      'Male', 'Lived 41 years (1978 – 2020)', '1.98 m (6\'6")', 'Basketball Player', 'American (Philadelphia, Pennsylvania)',
      '1996 – 2016', '5-time NBA champion, 18-time All-Star, and Oscar winner for Dear Basketball',
      'Scored 81 points in a single game in 2006 and wore both No. 8 and No. 24',
      'Spent all 20 NBA seasons with the Los Angeles Lakers',
      'Famed for his "Mamba Mentality" and nicknamed "Black Mamba" (Initials: K. B.)'
    ]);

  add('Stephen Curry', ['Celebrities'], ['steph curry', 'curry'],
    'Four-time NBA champion who revolutionized basketball with three-point shooting.', [
      'Male', '38 years old', '1.88 m (6\'2")', 'Professional Basketball Player', 'American (Akron, Ohio)',
      '2009 – Present', 'NBA all-time leader in three-pointers made and only unanimous MVP',
      'Led the Golden State Warriors to four NBA championships',
      'Won 2024 Olympic gold in Paris with an iconic late-game shooting flurry',
      'Known as "Chef Curry" and half of the "Splash Brothers" (Initials: S. C.)'
    ]);

  add('Serena Williams', ['Celebrities'], ['serena'],
    '23-time Grand Slam singles champion and one of the greatest athletes of all time.', [
      'Female', '45 years old', '1.75 m (5\'9")', 'Former Professional Tennis Player', 'American (Michigan / Compton, California)',
      '1995 – 2022', 'Won 23 Grand Slam women\'s singles titles — most in the Open Era',
      'Held World No. 1 for 319 weeks and captured 4 Olympic gold medals',
      'Won 14 Grand Slam doubles titles alongside her older sister Venus',
      'Revolutionized women\'s tennis with her dominant power serve (Initials: S. W.)'
    ]);

  add('Roger Federer', ['Celebrities'], ['federer'],
    '20-time Grand Slam champion celebrated for his grace and record 8 Wimbledon titles.', [
      'Male', '45 years old', '1.85 m (6\'1")', 'Former Professional Tennis Player', 'Swiss (Basel, Switzerland)',
      '1998 – 2022', 'Won 20 Grand Slam men\'s singles titles, including 8 at Wimbledon',
      'Held the ATP World No. 1 ranking for 237 consecutive weeks',
      'Famed for his effortless one-handed backhand and iconic rivalries',
      'Elegant Swiss icon nicknamed "The Swiss Maestro" (Initials: R. F.)'
    ]);

  add('Novak Djokovic', ['Celebrities'], ['djokovic', 'nole'],
    'Serbian tennis titan holding the all-time men\'s record of 24 Grand Slam singles titles.', [
      'Male', '39 years old', '1.88 m (6\'2")', 'Professional Tennis Player', 'Serbian (Belgrade, Serbia)',
      '2003 – Present', 'Record 24 men\'s Grand Slam singles titles, 10 Australian Opens, and 2024 Olympic gold',
      'Spent more weeks at World No. 1 (428+) than any tennis player in history',
      'Only man to win every Grand Slam and every Masters 1000 title at least twice',
      'Serbian champion nicknamed "Nole" (Initials: N. D.)'
    ]);

  add('Rafael Nadal', ['Celebrities'], ['nadal', 'rafa', 'rafa nadal'],
    'Spanish left-handed tennis legend who won a record 14 French Open titles.', [
      'Male', '40 years old', '1.85 m (6\'1")', 'Former Professional Tennis Player', 'Spanish (Manacor, Mallorca)',
      '2001 – 2024', '22-time Grand Slam singles champion and 2-time Olympic gold medalist',
      'Won Roland-Garros 14 times with a staggering 112–4 match record on Paris clay',
      'Famous for his ferocious topspin forehand and relentless fighting spirit',
      'Revered in tennis as the "King of Clay" (Initials: R. N.)'
    ]);

  add('Usain Bolt', ['Celebrities'], ['bolt', 'usain'],
    'Eight-time Olympic gold medalist and the fastest human ever timed.', [
      'Male', '40 years old', '1.95 m (6\'5")', 'Former Olympic Sprinter', 'Jamaican (Trelawny, Jamaica)',
      '2004 – 2017', '8-time Olympic gold medalist and 100m (9.58s) & 200m (19.19s) world record holder',
      'Swept sprint golds across the 2008, 2012, and 2016 Summer Olympics',
      'Celebrated victories with his signature skyward pointing pose',
      'Fastest human in history — nicknamed "Lightning..." (Initials: U. B.)'
    ]);

  add('Michael Phelps', ['Celebrities'], ['phelps'],
    'Most decorated Olympian of all time with 28 medals including 23 golds.', [
      'Male', '41 years old', '1.93 m (6\'4")', 'Former Olympic Swimmer', 'American (Baltimore, Maryland)',
      '2000 – 2016', '28 Olympic medals (23 gold) — the most in Olympic history',
      'Won a record 8 gold medals at a single Games in Beijing 2008',
      'Has a 6\'7" wingspan and competed in five consecutive Olympics',
      'Swimming legend nicknamed "The Baltimore Bullet" (Initials: M. P.)'
    ]);

  add('Simone Biles', ['Celebrities'], ['biles'],
    'Most decorated gymnast in history with 11 Olympic and 30 World Championship medals.', [
      'Female', '29 years old', '1.42 m (4\'8")', 'Artistic Gymnast', 'American (Columbus, Ohio)',
      '2011 – Present', '11 Olympic medals (7 gold) and 30 World Championship medals',
      'Has five original, extraordinarily difficult gymnastics skills officially named after her',
      'Won her second Olympic all-around gold in Paris 2024 after championing mental health',
      'Widely celebrated as the greatest gymnast of all time (Initials: S. B.)'
    ]);

  add('Muhammad Ali', ['Celebrities', 'History'], ['ali', 'cassius clay'],
    'Three-time heavyweight boxing champion, activist, and "The Greatest."', [
      'Male', 'Lived 74 years (1942 – 2016)', '1.91 m (6\'3")', 'Heavyweight Boxer & Activist', 'American (Louisville, Kentucky)',
      '1960 – 1981', 'Three-time lineal heavyweight champion and 1960 Olympic gold medalist',
      'Fought the "Rumble in the Jungle" and "Thrilla in Manila"',
      'Born Cassius Clay; stripped of his title for refusing the Vietnam War draft',
      'Declared "Float like a butterfly, sting like a bee" (Initials: M. A.)'
    ]);

  add('Mike Tyson', ['Celebrities'], ['tyson', 'iron mike'],
    'Youngest heavyweight boxing champion in history.', [
      'Male', '60 years old', '1.78 m (5\'10")', 'Former Heavyweight Boxer', 'American (Brooklyn, New York)',
      '1985 – 2005', 'Won the heavyweight world title at age 20 years and 4 months',
      'Unified the WBA, WBC, and IBF belts with ferocious first-round knockouts',
      'Recognizable by his tribal facial tattoo and cameo in The Hangover',
      'Feared in the ring as "Iron Mike" (Initials: M. T.)'
    ]);

  add('Lewis Hamilton', ['Celebrities'], ['hamilton', 'sir lewis hamilton'],
    'Seven-time Formula One World Champion holding the record for most race wins.', [
      'Male', '41 years old', '1.74 m (5\'8.5")', 'Formula One Racing Driver', 'British (Stevenage, England)',
      '2007 – Present', 'Joint-record 7 F1 World Championships and over 100 Grand Prix wins',
      'Won titles with McLaren and Mercedes before making a blockbuster move to Ferrari',
      'Knighted in 2021 and known for fashion, music, and diversity advocacy',
      'British F1 icon racing under number 44 (Initials: L. H.)'
    ]);

  add('Max Verstappen', ['Celebrities'], ['verstappen'],
    'Four-time consecutive Formula One World Champion driving for Red Bull Racing.', [
      'Male', '29 years old', '1.81 m (5\'11")', 'Formula One Racing Driver', 'Dutch (Born in Hasselt, Belgium)',
      '2015 – Present', 'Youngest driver ever to start and win a Formula One Grand Prix',
      'Won 19 of 22 races in the dominant 2023 F1 season for Red Bull Racing',
      'Son of former F1 driver Jos Verstappen and avid sim racer',
      'Dutch champion nicknamed "Mad Max" (Initials: M. V.)'
    ]);

  add('Tiger Woods', ['Celebrities', 'Billionaires'], ['woods', 'eldrick woods'],
    '15-time major golf champion who transformed the sport worldwide.', [
      'Male', '50 years old', '1.85 m (6\'1")', 'Professional Golfer', 'American (Cypress, California)',
      '1996 – Present', '15 major championships and tied record 82 PGA Tour victories',
      'Held all four major trophies simultaneously in the "Tiger Slam" (2000–01)',
      'Famous for wearing a red shirt and black pants every Sunday round',
      'Golf icon who made a historic 2019 Masters comeback (Initials: T. W.)'
    ]);

  add('Dwayne Johnson', ['Celebrities', 'Actors'], ['the rock', 'dwayne the rock johnson', 'rock'],
    'From WWE megastar to one of Hollywood\'s highest-grossing action stars.', [
      'Male', '54 years old', '1.96 m (6\'5")', 'Actor, Producer & Former Pro Wrestler', 'American (Hayward, California)',
      '1996 – Present', 'Transitioned from 10-time WWE world champion into a top Hollywood lead',
      'Starred in Fast & Furious, Jumanji, Moana (Maui), and Black Adam',
      'Founded Teremana Tequila and played college football at Miami',
      'Famous in the ring and worldwide as "The Rock" (Initials: D. J.)'
    ]);

  add('Freddie Mercury', ['Celebrities', 'History'], ['freddy mercury', 'mercury', 'farrokh bulsara'],
    'Electrifying Queen frontman renowned for his four-octave voice and showmanship.', [
      'Male', 'Lived 45 years (1946 – 1991)', '1.77 m (5\'9.5")', 'Singer, Songwriter & Rock Frontman', 'British (Born Farrokh Bulsara in Zanzibar)',
      '1969 – 1991', 'Fronted one of rock\'s best-selling bands with a four-octave vocal range',
      'Lead vocalist of Queen; wrote "Bohemian Rhapsody" and "We Are the Champions"',
      'Delivered an unforgettable Live Aid 1985 set in a white tank top',
      'Mustachioed legend famed for his half microphone stand (Initials: F. M.)'
    ]);

  add('Rihanna', ['Celebrities', 'Billionaires'], ['robyn rihanna fenty', 'rihana'],
    'Barbadian superstar singer and billionaire founder of Fenty Beauty.', [
      'Female', '38 years old', '1.73 m (5\'8")', 'Singer, Actress & Cosmetics Billionaire', 'Barbadian (Saint Michael, Barbados)',
      '2003 – Present', '9-time Grammy winner and one of the best-selling music artists ever',
      'Released "Umbrella" and "Diamonds"; headlined the 2023 Super Bowl',
      'Named a National Hero of Barbados and built the Fenty Beauty empire',
      'Known globally by her single stage name (born Robyn Fenty) (Initial: R.)'
    ]);

  add('Adele', ['Celebrities'], ['adele adkins'],
    'British vocal powerhouse with 16 Grammys and an Oscar for "Skyfall."', [
      'Female', '38 years old', '1.75 m (5\'9")', 'Singer-Songwriter', 'British (Tottenham, London)',
      '2006 – Present', 'Won 16 Grammy Awards and an Oscar for the Bond theme "Skyfall"',
      'Released chart-topping albums named after her ages: 19, 21, 25, and 30',
      'Known for powerhouse ballads like "Rolling in the Deep" and "Hello"',
      'Mononymous British soul-pop superstar from London (Initial: A.)'
    ]);

  add('Elvis Presley', ['Celebrities', 'History'], ['elvis', 'presley'],
    'The "King of Rock and Roll" whose voice and style shaped modern popular music.', [
      'Male', 'Lived 42 years (1935 – 1977)', '1.82 m (6\'0")', 'Singer & Actor', 'American (Tupelo, Mississippi)',
      '1954 – 1977', 'Best-selling solo music artist in recorded history',
      'Recorded "Heartbreak Hotel", "Hound Dog", "Jailhouse Rock", and "Suspicious Minds"',
      'Lived at his iconic Memphis mansion Graceland and starred in 31 films',
      'Crowned the "King of Rock and Roll" (Initials: E. P.)'
    ]);

  add('Eminem', ['Celebrities'], ['marshall mathers', 'slim shady'],
    'Best-selling rapper of all time and Oscar winner for "Lose Yourself."', [
      'Male', '54 years old', '1.73 m (5\'8")', 'Rapper, Songwriter & Producer', 'American (Born in Missouri; raised in Detroit)',
      '1988 – Present', '15-time Grammy winner and first rapper to win Best Original Song Oscar',
      'Released The Slim Shady LP, The Marshall Mathers LP, and starred in 8 Mile',
      'Signed by Dr. Dre and famous for rapid-fire rhyme schemes like "Rap God"',
      'Known by his alter ego "Slim Shady" (Initial: E.)'
    ]);

  add('Drake', ['Celebrities'], ['aubrey graham'],
    'Chart-dominating Canadian rapper and singer with the most Billboard Hot 100 entries.', [
      'Male', '40 years old', '1.82 m (6\'0")', 'Rapper, Singer & Actor', 'Canadian (Toronto, Ontario)',
      '2001 – Present', 'Holds records for the most Billboard Hot 100 Top 10 hits in history',
      'Released Take Care, Nothing Was the Same, Views, and Scorpion',
      'Started as Jimmy Brooks on Degrassi and founded OVO Sound',
      'Toronto superstar who calls his hometown "The 6" (Initial: D.)'
    ]);

  add('Ed Sheeran', ['Celebrities'], ['sheeran'],
    'British acoustic pop-folk hitmaker behind "Shape of You" and "Perfect."', [
      'Male', '35 years old', '1.73 m (5\'8")', 'Singer-Songwriter & Guitarist', 'British (Halifax, West Yorkshire)',
      '2004 – Present', 'Performed solo stadium tours worldwide using only a guitar and loop pedal',
      'Released math-symbol albums +, ×, ÷, =, and −',
      'Wrote chart-toppers "Thinking Out Loud", "Shape of You", and "Perfect"',
      'Red-haired British troubadour who also writes hits for other pop stars (Initials: E. S.)'
    ]);

  add('The Weeknd', ['Celebrities'], ['abel tesfaye', 'weeknd'],
    'Canadian R&B and synth-pop superstar behind "Blinding Lights."', [
      'Male', '36 years old', '1.73 m (5\'8")', 'Singer, Songwriter & Producer', 'Canadian (Toronto, Ontario)',
      '2009 – Present', '"Blinding Lights" became the most-streamed song in Spotify history',
      'Released Beauty Behind the Madness, Starboy, After Hours, and Dawn FM',
      'Headlined the 2021 Super Bowl halftime show in a signature red blazer',
      'Born Abel Tesfaye; stage name omits one letter from a calendar phrase (Initials: T. W.)'
    ]);

  add('Billie Eilish', ['Celebrities'], ['eilish'],
    'Two-time Oscar winner and youngest artist to sweep the top four Grammy categories.', [
      'Female', '24 years old', '1.61 m (5\'3")', 'Singer-Songwriter', 'American (Los Angeles, California)',
      '2015 – Present', 'Won 2 Best Original Song Oscars by age 22 ("No Time to Die" & "What Was I Made For?")',
      'Broke out with "Ocean Eyes" and "Bad Guy", produced with her brother Finneas',
      'Known for whisper-close vocals and oversized streetwear style',
      'Gen-Z pop phenom who recorded her debut album in a bedroom (Initials: B. E.)'
    ]);

  add('Lady Gaga', ['Celebrities', 'Actors'], ['gaga', 'stefani germanotta'],
    '14-time Grammy winner and Oscar-winning pop provocateur and actress.', [
      'Female', '40 years old', '1.55 m (5\'1")', 'Singer, Songwriter & Actress', 'American (New York City)',
      '2005 – Present', 'Won an Oscar for "Shallow" and 14 Grammy Awards',
      'Released "Poker Face", "Bad Romance", and starred in A Star Is Born',
      'Famed for avant-garde fashion including her 2010 meat dress',
      'Calls her devoted fans "Little Monsters" (Initials: L. G.)'
    ]);

  add('Shakira', ['Celebrities'], ['shakira mebarak'],
    'Colombian pop-Latin global icon behind "Hips Don\'t Lie" and "Waka Waka."', [
      'Female', '49 years old', '1.57 m (5\'2")', 'Singer, Songwriter & Dancer', 'Colombian (Barranquilla, Colombia)',
      '1990 – Present', 'Best-selling Colombian artist of all time with 15 Latin Grammys',
      'Recorded "Whenever, Wherever", "Hips Don\'t Lie", and the 2010 World Cup anthem',
      'Speaks six languages and founded the Pies Descalzos education foundation',
      'Mononymous superstar known for belly dancing and the "Queen of Latin Music" title (Initial: S.)'
    ]);

  add('Madonna', ['Celebrities'], ['madonna ciccone'],
    'Best-selling female recording artist of all time and the "Queen of Pop."', [
      'Female', '68 years old', '1.61 m (5\'3.5")', 'Singer, Songwriter & Actress', 'American (Bay City, Michigan)',
      '1979 – Present', 'Sold over 300 million records worldwide across four decades of reinvention',
      'Released "Like a Virgin", "Like a Prayer", "Vogue", and "Ray of Light"',
      'Played Eva Perón in Evita and pioneered the modern stadium pop spectacle',
      'Mononymous icon crowned the "Queen of Pop" (Initial: M.)'
    ]);

  add('Paul McCartney', ['Celebrities', 'Billionaires'], ['mccartney', 'sir paul mccartney'],
    'Co-founder of The Beatles and one of the most successful songwriters in history.', [
      'Male', '84 years old', '1.80 m (5\'11")', 'Singer, Songwriter & Bassist', 'British (Liverpool, England)',
      '1957 – Present', 'Co-wrote hundreds of hits with John Lennon; 18-time Grammy winner and knighted',
      'Wrote "Yesterday", "Hey Jude", "Let It Be", and fronted Wings',
      'Famous for playing a left-handed Höfner violin bass guitar',
      'Surviving Beatles co-frontman knighted by Queen Elizabeth II (Initials: P. M.)'
    ]);

  add('John Lennon', ['Celebrities', 'History'], ['lennon'],
    'Co-founder of The Beatles, peace activist, and writer of "Imagine."', [
      'Male', 'Lived 40 years (1940 – 1980)', '1.79 m (5\'10.5")', 'Singer, Songwriter & Peace Activist', 'British (Liverpool, England)',
      '1956 – 1980', 'Co-led The Beatles into Beatlemania and global music history',
      'Wrote "Imagine", "Strawberry Fields Forever", and "Give Peace a Chance"',
      'Married artist Yoko Ono and staged "Bed-Ins for Peace" in 1969',
      'Iconic for round wire-rimmed glasses and the anthem "Imagine" (Initials: J. L.)'
    ]);

  add('Bob Marley', ['Celebrities', 'History'], ['marley', 'robert nesta marley'],
    'Jamaican reggae pioneer who spread Rastafari music and messages of unity worldwide.', [
      'Male', 'Lived 36 years (1945 – 1981)', '1.70 m (5\'7")', 'Singer, Songwriter & Guitarist', 'Jamaican (Nine Mile, Jamaica)',
      '1962 – 1981', 'Brought reggae music to the global mainstream; posthumous compilation Legend sold 25M+',
      'Recorded "No Woman, No Cry", "One Love", "Redemption Song", and "Three Little Birds"',
      'Awarded the UN Peace Medal of the Third World in 1978',
      'Iconic dreadlocks-wearing Jamaican legend of "One Love" (Initials: B. M.)'
    ]);

  add('Elton John', ['Celebrities'], ['sir elton john', 'reginald dwight'],
    'EGOT-winning British piano rock legend behind "Rocket Man" and "Your Song."', [
      'Male', '79 years old', '1.72 m (5\'7.5")', 'Singer, Pianist & Composer', 'British (Pinner, Middlesex)',
      '1962 – Present', 'Achieved EGOT status and sold over 300 million records worldwide',
      'Composed "Tiny Dancer", "Candle in the Wind", and The Lion King soundtrack',
      'Collaborated for over 50 years with lyricist Bernie Taupin',
      'Known for flamboyant eyeglasses and outrageous stage costumes (Initials: E. J.)'
    ]);

  add('MrBeast', ['Celebrities'], ['mr beast', 'jimmy donaldson'],
    'Most-subscribed individual creator in YouTube history.', [
      'Male', '28 years old', '1.96 m (6\'5")', 'YouTuber, Entrepreneur & Philanthropist', 'American (Wichita, Kansas / North Carolina)',
      '2012 – Present', 'Surpassed 300+ million YouTube subscribers with large-scale challenge videos',
      'Created viral stunts like real-life Squid Game, Feastables snacks, and Beast Games',
      'Co-launched environmental campaigns Team Trees and Team Seas',
      'Born Jimmy Donaldson; known online by a two-word beastly handle (Initials: M. B.)'
    ]);

  add('Gordon Ramsay', ['Celebrities'], ['ramsay'],
    'Multi-Michelin-starred British chef famous for fiery kitchen television.', [
      'Male', '60 years old', '1.88 m (6\'2")', 'Chef, Restaurateur & TV Personality', 'British (Johnstone, Scotland)',
      '1985 – Present', 'His restaurants have been awarded 17 Michelin stars in total',
      'Hosts Hell\'s Kitchen, MasterChef, and Kitchen Nightmares',
      'Trained under Marco Pierre White and played youth football before cooking',
      'Famous for yelling "It\'s raw!" and "Where\'s the lamb sauce?!" (Initials: G. R.)'
    ]);

  add('David Attenborough', ['Celebrities', 'History'], ['attenborough', 'sir david attenborough'],
    'Beloved British broadcaster and natural historian who narrated Earth\'s wildlife for 70 years.', [
      'Male', '100 years old', '1.78 m (5\'10")', 'Broadcaster & Natural Historian', 'British (Isleworth, Middlesex)',
      '1952 – Present', 'Only person to win BAFTAs in black-and-white, colour, HD, 3D, and 4K',
      'Created and narrated Planet Earth, Blue Planet, and Life on Earth',
      'Over 20 plant and animal species have been scientifically named in his honor',
      'Unmistakable hushed British voice of nature documentaries (Initials: D. A.)'
    ]);

  add('Shohei Ohtani', ['Celebrities'], ['ohtani'],
    'Japanese two-way baseball phenom who created the MLB 50–50 club.', [
      'Male', '32 years old', '1.93 m (6\'4")', 'Professional Baseball Player', 'Japanese (Oshu, Iwate, Japan)',
      '2013 – Present', 'First player in MLB history to hit 50 home runs and steal 50 bases in a season',
      'Won multiple unanimous MVPs and signed a record $700M deal with the LA Dodgers',
      'Excels as both an elite 100-mph starting pitcher and slugging hitter',
      'Modern baseball unicorn nicknamed "Shotime" (Initials: S. O.)'
    ]);
})();
