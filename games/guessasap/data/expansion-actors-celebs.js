/* ==========================================================================
   GuessASAP Expansion Dataset — Actors, Directors, Musicians & Sports/Culture
   90 entries: 22 easy, 68 hard
   ========================================================================== */

(function () {
  window.GUESSASAP_PEOPLE = window.GUESSASAP_PEOPLE || [];
  const add = (name, categories, aliases, summary, clues, difficulty) => {
    window.GUESSASAP_PEOPLE.push({ name, category: categories[0], categories, aliases, summary, clues, difficulty });
  };

  // ==================== EASY — HOUSEHOLD GLOBAL STARS (22) ====================

  add('Matt Damon', ['Actors'], ['damon', 'matthew damon'],
    'Oscar-winning American actor and screenwriter famous for Jason Bourne and Good Will Hunting.', [
      'Male', '56 years old', '1.78 m (5\'10")', 'Actor, Screenwriter & Producer', 'American (Cambridge, Massachusetts)',
      '1988 – Present', 'Won Best Original Screenplay Oscar at age 27 alongside Ben Affleck',
      'Starred in Good Will Hunting, The Bourne Identity, Saving Private Ryan, and The Martian',
      'Lifelong best friend and frequent creative collaborator of Ben Affleck',
      'Played amnesiac spy Jason Bourne and stranded astronaut Mark Watney (Initials: M. D.)'
    ], 'easy');

  add('George Clooney', ['Actors', 'Celebrities'], ['clooney'],
    'Two-time Oscar-winning actor, director, and humanitarian who rose to stardom on ER.', [
      'Male', '65 years old', '1.80 m (5\'11")', 'Actor, Filmmaker & Activist', 'American (Lexington, Kentucky)',
      '1978 – Present', 'Won Oscars for both acting (Syriana) and producing Best Picture (Argo)',
      'Starred in ER, Ocean\'s Eleven, Michael Clayton, and Gravity',
      'Co-founded the Casamigos tequila brand, which sold for up to $1 billion',
      'Played suave heist leader Danny Ocean (Initials: G. C.)'
    ], 'easy');

  add('Jennifer Lawrence', ['Actors'], ['lawrence', 'jlaw', 'j-law'],
    'Oscar-winning American actress who became a global star leading The Hunger Games.', [
      'Female', '36 years old', '1.75 m (5\'9")', 'Actress & Producer', 'American (Indian Hills, Kentucky)',
      '2006 – Present', 'Second-youngest Best Actress Oscar winner in history (at age 22 for Silver Linings Playbook)',
      'Starred in The Hunger Games, Silver Linings Playbook, American Hustle, and X-Men',
      'Famously tripped walking up the stairs to accept her Academy Award in 2013',
      'Played bow-wielding District 12 tribute Katniss Everdeen (Initials: J. L.)'
    ], 'easy');

  add('Anne Hathaway', ['Actors'], ['hathaway'],
    'Oscar-winning American actress whose career spans royal comedies, musicals, and sci-fi epics.', [
      'Female', '44 years old', '1.73 m (5\'8")', 'Actress', 'American (Brooklyn, New York)',
      '1999 – Present', 'Won the Academy Award for Best Supporting Actress for Les Misérables',
      'Starred in The Princess Diaries, The Devil Wears Prada, Interstellar, and The Dark Knight Rises',
      'Sang "I Dreamed a Dream" live in a single continuous take for Les Misérables',
      'Played Mia Thermopolis, Andy Sachs, and Selina Kyle / Catwoman (Initials: A. H.)'
    ], 'easy');

  add('Robert Pattinson', ['Actors'], ['pattinson', 'rpattz'],
    'British actor who transitioned from teen fantasy phenomenon to acclaimed indie star and Batman.', [
      'Male', '40 years old', '1.85 m (6\'1")', 'Actor', 'British (London, England)',
      '2004 – Present', 'Became a global box-office sensation in Twilight before reinventing himself in prestige cinema',
      'Starred in Twilight, The Lighthouse, Tenet, and The Batman',
      'First gained widespread notice as Cedric Diggory in Harry Potter and the Goblet of Fire',
      'Played glittering vampire Edward Cullen and Bruce Wayne in Matt Reeves\'s reboot (Initials: R. P.)'
    ], 'easy');

  add('Florence Pugh', ['Actors'], ['pugh'],
    'Oscar-nominated British actress celebrated for fearless indie dramas and Marvel blockbusters.', [
      'Female', '30 years old', '1.62 m (5\'4")', 'Actress', 'British (Oxford, England)',
      '2014 – Present', 'Earned an Academy Award nomination at age 24 for Little Women',
      'Starred in Midsommar, Little Women, Black Widow, Oppenheimer, and Dune: Part Two',
      'Known for her viral Instagram cooking series "Cooking with Flo"',
      'Played Yelena Belova in the MCU and Princess Irulan in Dune (Initials: F. P.)'
    ], 'easy');

  add('Martin Scorsese', ['Actors'], ['scorsese', 'marty scorsese'],
    'Legendary Oscar-winning American filmmaker renowned for gripping crime dramas and film preservation.', [
      'Male', '84 years old', '1.63 m (5\'4")', 'Film Director, Producer & Screenwriter', 'American (Queens, New York)',
      '1963 – Present', 'Won Best Director Oscar for The Departed and holds 10 Best Director nominations',
      'Directed Taxi Driver, Raging Bull, Goodfellas, The Wolf of Wall Street, and Killers of the Flower Moon',
      'Founded The Film Foundation to restore and preserve classic world cinema',
      'Iconic New York auteur who directed Robert De Niro and Leonardo DiCaprio in crime classics (Initials: M. S.)'
    ], 'easy');

  add('James Cameron', ['Actors'], ['cameron'],
    'Canadian filmmaker and deep-sea explorer behind three of the four highest-grossing films ever made.', [
      'Male', '72 years old', '1.88 m (6\'2")', 'Film Director, Screenwriter & Explorer', 'Canadian (Kapuskasing, Ontario)',
      '1978 – Present', 'Directed three movies that each grossed over $2 billion worldwide',
      'Directed The Terminator, Aliens, Titanic, Avatar, and Avatar: The Way of Water',
      'Completed a solo submarine dive to the bottom of the Mariana Trench in 2012',
      'Won 11 Oscars with Titanic and created the alien moon Pandora (Initials: J. C.)'
    ], 'easy');

  add('Kendrick Lamar', ['Celebrities'], ['kendrick', 'k-dot', 'kdot', 'kendrick lamar duckworth'],
    'Pulitzer Prize-winning American rapper widely acclaimed as one of hip-hop\'s greatest lyricists.', [
      'Male', '39 years old', '1.65 m (5\'5")', 'Rapper & Songwriter', 'American (Compton, California)',
      '2003 – Present', 'First non-classical, non-jazz musician to win the Pulitzer Prize for Music (for DAMN.)',
      'Released good kid, m.A.A.d city, To Pimp a Butterfly, DAMN., and GNX',
      'Headlined the Super Bowl LIX halftime show after sweeping the Grammys with "Not Like Us"',
      'Compton-born hip-hop visionary nicknamed "K-Dot" (Initials: K. L.)'
    ], 'easy');

  add('Bruno Mars', ['Celebrities'], ['peter gene hernandez', 'mars'],
    'Retro-infused American singer-songwriter and showman with over a dozen Grammy Awards.', [
      'Male', '41 years old', '1.65 m (5\'5")', 'Singer, Songwriter & Multi-Instrumentalist', 'American (Honolulu, Hawaii)',
      '2004 – Present', 'Won Album, Record, and Song of the Year at the 2018 Grammys for 24K Magic',
      'Known for "Uptown Funk", "Just the Way You Are", "24K Magic", and "Die With a Smile"',
      'Performed as a four-year-old Elvis impersonator in Honolulu and co-formed Silk Sonic with Anderson .Paak',
      'Born Peter Gene Hernandez; sang "Uptown Funk" with Mark Ronson (Initials: B. M.)'
    ], 'easy');

  add('Ariana Grande', ['Celebrities', 'Actors'], ['grande', 'ariana'],
    'Multi-octave American pop superstar and Oscar-nominated actress who started on Nickelodeon.', [
      'Female', '33 years old', '1.54 m (5\'0.5")', 'Singer, Songwriter & Actress', 'American (Boca Raton, Florida)',
      '2008 – Present', 'First solo artist to hold the top three spots on the Billboard Hot 100 simultaneously',
      'Known for "Thank U, Next", "7 Rings", "Into You", and starring in Wicked',
      'Famous for her signature high ponytail, whistle-register vocals, and role as Cat Valentine on Victorious',
      'Played Glinda in the film adaptation of Wicked (Initials: A. G.)'
    ], 'easy');

  add('Justin Bieber', ['Celebrities'], ['bieber', 'jb'],
    'Canadian pop sensation discovered on YouTube as a teenager who became a global chart juggernaut.', [
      'Male', '32 years old', '1.75 m (5\'9")', 'Singer & Songwriter', 'Canadian (London, Ontario)',
      '2008 – Present', 'Became the youngest solo male artist to top the Billboard 200 and won multiple Grammys',
      'Known for "Baby", "Sorry", "Love Yourself", "Peaches", and "Stay"',
      'Discovered at age 13 by Scooter Braun via YouTube covers and mentored by Usher',
      'Rose from YouTube teen sensation behind "Baby" to global pop star with "Beliebers" (Initials: J. B.)'
    ], 'easy');

  add('Dua Lipa', ['Celebrities'], ['lipa'],
    'British-Albanian pop star who revitalized disco-pop with Grammy-winning dance anthems.', [
      'Female', '31 years old', '1.73 m (5\'8")', 'Singer & Songwriter', 'British-Albanian (London, England)',
      '2014 – Present', 'Won three Grammy Awards including Best New Artist and Best Pop Vocal Album',
      'Known for "New Rules", "Don\'t Start Now", "Levitating", and "Dance the Night"',
      'Worked as a restaurant hostess and model in London before breaking out; runs lifestyle platform Service95',
      'Headlined Glastonbury 2024 and sang the Barbie soundtrack hit "Dance the Night" (Initials: D. L.)'
    ], 'easy');

  add('Snoop Dogg', ['Celebrities'], ['snoop', 'calvin broadus', 'snoop doggy dogg', 'snoop lion'],
    'Laid-back West Coast hip-hop icon, actor, and pop-culture ambassador.', [
      'Male', '55 years old', '1.93 m (6\'4")', 'Rapper, Actor & Media Personality', 'American (Long Beach, California)',
      '1992 – Present', 'Sold over 35 million albums worldwide after debuting on Dr. Dre\'s The Chronic',
      'Known for Doggystyle, "Gin and Juice", "Drop It Like It\'s Hot", and "Nuthin\' but a \'G\' Thang"',
      'Served as an enthusiastic NBC correspondent and torchbearer at the 2024 Paris Olympics',
      'Long Beach rapper famous for his slow drawl and friendship with Martha Stewart (Initials: S. D.)'
    ], 'easy');

  add('Kanye West', ['Celebrities'], ['ye', 'kanye', 'yeezy'],
    'Influential American rapper, producer, and fashion designer with 24 Grammy Awards.', [
      'Male', '49 years old', '1.73 m (5\'8")', 'Rapper, Record Producer & Fashion Designer', 'American (Chicago, Illinois)',
      '1996 – Present', 'Won 24 Grammy Awards and reshaped hip-hop production with soul-sample beats',
      'Released The College Dropout, Graduation, 808s & Heartbreak, and My Beautiful Dark Twisted Fantasy',
      'Created the massively popular Yeezy sneaker line and legally changed his name to Ye',
      'Chicago hip-hop mogul who interrupted Taylor Swift at the 2009 MTV VMAs (Initials: K. W.)'
    ], 'easy');

  add('Bad Bunny', ['Celebrities'], ['benito martinez ocasio', 'benito antonio martinez ocasio', 'el conejo malo'],
    'Puerto Rican reggaeton and Latin trap superstar who made Spanish-language music a global chart force.', [
      'Male', '32 years old', '1.80 m (5\'11")', 'Singer, Rapper & Actor', 'Puerto Rican (Vega Baja, Puerto Rico)',
      '2016 – Present', 'First non-English-language artist to become Spotify\'s most-streamed artist globally for three straight years',
      'Released Un Verano Sin Ti, YHLQMDLG, Debí Tirar Más Fotos, and "Tití Me Preguntó"',
      'Bagged groceries in a Puerto Rican supermarket before uploading tracks to SoundCloud; wrestled in WWE',
      'Born Benito Antonio Martínez Ocasio; nicknamed "El Conejo Malo" (Initials: B. B.)'
    ], 'easy');

  add('Jungkook', ['Celebrities'], ['jeon jungkook', 'jeon jung-kook', 'jung kook', 'bts jungkook', 'jk'],
    'South Korean singer and youngest member of global K-pop phenomenon BTS.', [
      'Male', '29 years old', '1.77 m (5\'10")', 'Singer & Dancer', 'South Korean (Busan, South Korea)',
      '2013 – Present', 'Broke streaming records as a solo artist with Billboard Hot 100 #1 hit "Seven"',
      'Known for BTS hits like "Dynamite" and "Butter" plus solo album Golden and "Standing Next to You"',
      'Performed "Dreamers" at the 2022 FIFA World Cup opening ceremony in Qatar',
      'Nicknamed the "Golden Maknae" of BTS (Initials: J. K.)'
    ], 'easy');

  add('Conor McGregor', ['Celebrities'], ['mcgregor', 'notorious', 'the notorious'],
    'Irish mixed martial artist who became the UFC\'s first simultaneous two-division champion.', [
      'Male', '38 years old', '1.75 m (5\'9")', 'Mixed Martial Artist & Entrepreneur', 'Irish (Dublin, Ireland)',
      '2008 – Present', 'First fighter in UFC history to hold two championship belts simultaneously (Featherweight & Lightweight)',
      'Famous for his 13-second knockout of José Aldo and 2017 boxing megafight against Floyd Mayweather',
      'Worked as an apprentice plumber in Dublin before launching Proper No. Twelve Irish whiskey',
      'Outspoken Irish MMA star nicknamed "The Notorious" (Initials: C. M.)'
    ], 'easy');

  add('Tom Brady', ['Celebrities'], ['brady', 'tb12'],
    'Seven-time Super Bowl champion widely regarded as the greatest quarterback in NFL history.', [
      'Male', '49 years old', '1.93 m (6\'4")', 'American Football Quarterback & Broadcaster', 'American (San Mateo, California)',
      '2000 – 2023', 'Won a record 7 Super Bowl titles (more than any single NFL franchise) and 5 Super Bowl MVPs',
      'Led the New England Patriots to six championships and the Tampa Bay Buccaneers to one',
      'Selected 199th overall in the 6th round of the 2000 NFL Draft before becoming the league\'s all-time passing leader',
      'NFL legend known by the jersey-inspired brand "TB12" (Initials: T. B.)'
    ], 'easy');

  add('Shaquille O\'Neal', ['Celebrities'], ['shaq', 'shaquille oneal', 'oneal', 'o\'neal'],
    'Four-time NBA champion, Hall of Fame center, and beloved sports television analyst.', [
      'Male', '54 years old', '2.16 m (7\'1")', 'Basketball Player, Analyst & DJ', 'American (Newark, New Jersey)',
      '1992 – 2011', 'Won 4 NBA championships and 3 consecutive NBA Finals MVPs with the Los Angeles Lakers',
      'Dominated for the Orlando Magic, Los Angeles Lakers, and Miami Heat before starring on Inside the NBA',
      'Earned a doctorate in education, released platinum rap albums, and performs as DJ Diesel',
      '7-foot-1 backboard-shattering NBA legend nicknamed "Shaq" and "Big Aristotle" (Initials: S. O.)'
    ], 'easy');

  add('Floyd Mayweather', ['Celebrities'], ['floyd mayweather jr', 'mayweather', 'money mayweather'],
    'Undefeated five-division boxing world champion and one of the highest-earning athletes ever.', [
      'Male', '49 years old', '1.73 m (5\'8")', 'Boxer & Promoter', 'American (Grand Rapids, Michigan)',
      '1996 – 2017', 'Retired with a spotless 50–0 professional boxing record across five weight classes',
      'Won record-breaking pay-per-view bouts against Manny Pacquiao, Canelo Álvarez, and Conor McGregor',
      'Mastered the defensive "shoulder roll" technique and founded Mayweather Promotions',
      'Flashy undefeated boxing champion nicknamed "Pretty Boy" and "Money" (Initials: F. M.)'
    ], 'easy');

  add('Wayne Gretzky', ['Celebrities', 'History'], ['gretzky', 'the great one'],
    'Canadian ice hockey legend who holds dozens of seemingly unbreakable NHL scoring records.', [
      'Male', '65 years old', '1.83 m (6\'0")', 'Ice Hockey Player', 'Canadian (Brantford, Ontario)',
      '1978 – 1999', 'Won 4 Stanley Cups and 9 Hart Trophies; NHL\'s all-time leader in points (2,857) and assists (1,963)',
      'Led the Edmonton Oilers dynasty before his blockbuster 1988 trade to the Los Angeles Kings',
      'His jersey number 99 is the only number retired league-wide across the entire NHL',
      'Ice hockey\'s ultimate icon universally known as "The Great One" (Initials: W. G.)'
    ], 'easy');

  // ==================== HARD — ACCLAIMED CHARACTER & INTERNATIONAL ACTORS (20) ====================

  add('Mads Mikkelsen', ['Actors'], ['mikkelsen'],
    'Danish actor celebrated for chilling Hollywood villains and deeply human European dramas.', [
      'Male', '61 years old', '1.83 m (6\'0")', 'Actor', 'Danish (Copenhagen, Denmark)',
      '1996 – Present', 'Won Best Actor at the Cannes Film Festival for The Hunt (2012)',
      'Starred in Casino Royale, Hannibal, Another Round, Rogue One, and Fantastic Beasts',
      'Trained as a gymnast and worked as a professional dancer for nearly a decade before acting',
      'Played weeping Bond villain Le Chiffre and TV\'s Dr. Hannibal Lecter (Initials: M. M.)'
    ], 'hard');

  add('Willem Dafoe', ['Actors'], ['dafoe', 'william dafoe'],
    'Four-time Oscar-nominated American character actor famous for his expressive intensity and versatility.', [
      'Male', '71 years old', '1.75 m (5\'9")', 'Actor', 'American (Appleton, Wisconsin)',
      '1979 – Present', 'Four-time Academy Award nominee and Venice Film Festival Volpi Cup winner',
      'Starred in Platoon, Spider-Man, The Florida Project, The Lighthouse, and Poor Things',
      'Co-founded the experimental New York theater collective The Wooster Group',
      'Unforgettable as Norman Osborn / Green Goblin declaring "I\'m something of a scientist myself" (Initials: W. D.)'
    ], 'hard');

  add('Tilda Swinton', ['Actors'], ['swinton', 'katherine matilda swinton'],
    'Oscar-winning British-Scottish actress celebrated for otherworldly, avant-garde, and chameleonic roles.', [
      'Female', '66 years old', '1.79 m (5\'10.5")', 'Actress', 'British / Scottish (London, England)',
      '1986 – Present', 'Won Best Supporting Actress Oscar for Michael Clayton and Golden Lion for Lifetime Achievement',
      'Starred in Orlando, We Need to Talk About Kevin, The Grand Budapest Hotel, and Doctor Strange',
      'Slept inside a glass box as living performance art at MoMA and frequent Wes Anderson collaborator',
      'Played the White Witch of Narnia and Marvel\'s Ancient One (Initials: T. S.)'
    ], 'hard');

  add('Javier Bardem', ['Actors'], ['bardem'],
    'First Spanish actor to win an Academy Award, renowned for menacing villains and raw dramatic power.', [
      'Male', '57 years old', '1.81 m (5\'11")', 'Actor', 'Spanish (Las Palmas, Canary Islands)',
      '1990 – Present', 'First Spanish actor nominated for and winner of an Oscar (Best Supporting Actor for No Country for Old Men)',
      'Starred in No Country for Old Men, Skyfall, Biutiful, Before Night Falls, and Dune',
      'Played rugby for Spain\'s junior national team and is married to fellow Oscar winner Penélope Cruz',
      'Played bolt-gun assassin Anton Chigurh and Fremen leader Stilgar (Initials: J. B.)'
    ], 'hard');

  add('Christoph Waltz', ['Actors'], ['waltz'],
    'Austrian-German two-time Oscar winner renowned for multilingual sophistication and razor-sharp wit.', [
      'Male', '70 years old', '1.70 m (5\'7")', 'Actor', 'Austrian-German (Vienna, Austria)',
      '1977 – Present', 'Won two Best Supporting Actor Academy Awards for two Quentin Tarantino films',
      'Starred in Inglourious Basterds, Django Unchained, Spectre, and Alita: Battle Angel',
      'Fluently speaks German, English, and French—and worked 30 years in European TV before his Hollywood breakout at age 52',
      'Played SS officer Hans Landa and bounty hunter Dr. King Schultz (Initials: C. W.)'
    ], 'hard');

  add('Daniel Day-Lewis', ['Actors'], ['daniel day lewis', 'day-lewis', 'day lewis', 'ddl'],
    'British-Irish method acting titan and the only man to win three Best Actor Academy Awards.', [
      'Male', '69 years old', '1.87 m (6\'1.5")', 'Actor', 'British-Irish (London, England)',
      '1971 – Present', 'Only performer in history to win three Academy Awards for Best Actor',
      'Starred in My Left Foot, Gangs of New York, There Will Be Blood, Lincoln, and Phantom Thread',
      'Famous for extreme method immersion—including apprenticing as a shoemaker in Florence during a hiatus',
      'Delivered "I drink your milkshake!" as oilman Daniel Plainview (Initials: D. D. L.)'
    ], 'hard');

  add('Gary Oldman', ['Actors'], ['oldman', 'sir gary oldman'],
    'Chameleonic Oscar-winning British actor who disappears completely into every historical and genre role.', [
      'Male', '68 years old', '1.74 m (5\'8.5")', 'Actor', 'British (London, England)',
      '1979 – Present', 'Won the Best Actor Academy Award for portraying Winston Churchill in Darkest Hour',
      'Starred in Léon: The Professional, Harry Potter, The Dark Knight trilogy, Tinker Tailor Soldier Spy, and Slow Horses',
      'Was knighted in 2025 for services to drama after nearly five decades of transformative performances',
      'Played Sirius Black, Commissioner James Gordon, and MI5 boss Jackson Lamb (Initials: G. O.)'
    ], 'hard');

  add('Frances McDormand', ['Actors'], ['mcdormand'],
    'Triple Crown of Acting legend and one of only two women to win three Best Actress Oscars.', [
      'Female', '69 years old', '1.65 m (5\'5")', 'Actress & Producer', 'American (Gibson City, Illinois)',
      '1982 – Present', 'Four-time Oscar winner (three for Best Actress, one for producing Best Picture Nomadland) plus Emmy and Tony',
      'Starred in Fargo, Three Billboards Outside Ebbing, Missouri, Nomadland, and Almost Famous',
      'Married to filmmaker Joel Coen since 1984 and championed the "inclusion rider" in her 2018 Oscar speech',
      'Played pregnant Minnesota police chief Marge Gunderson in Fargo (Initials: F. M.)'
    ], 'hard');

  add('Viola Davis', ['Actors'], ['davis'],
    'EGOT-winning American powerhouse celebrated for towering dramatic depth on stage, television, and film.', [
      'Female', '61 years old', '1.65 m (5\'5")', 'Actress & Producer', 'American (St. Matthews, South Carolina)',
      '1992 – Present', 'Achieved rare EGOT status in 2023 and became the first Black actress to win the Triple Crown of Acting',
      'Starred in Fences, The Help, How to Get Away with Murder, Ma Rainey\'s Black Bottom, and The Woman King',
      'Won an Oscar for Fences after previously winning a Tony for the exact same role on Broadway',
      'Played law professor Annalise Keating and DC intelligence chief Amanda Waller (Initials: V. D.)'
    ], 'hard');

  add('Mahershala Ali', ['Actors'], ['ali', 'mahershalalhashbaz gilmore'],
    'Two-time Oscar-winning American actor known for poised, magnetic performances.', [
      'Male', '52 years old', '1.87 m (6\'1.5")', 'Actor', 'American (Oakland, California)',
      '2001 – Present', 'First Muslim actor to win an Academy Award, winning twice for Best Supporting Actor in three years',
      'Starred in Moonlight, Green Book, True Detective (Season 3), and House of Cards',
      'Played NCAA Division I basketball at Saint Mary\'s College and recorded hip-hop under the name Prince Ali',
      'Won Oscars as mentor Juan in Moonlight and pianist Don Shirley in Green Book (Initials: M. A.)'
    ], 'hard');

  add('Dev Patel', ['Actors'], ['patel'],
    'Oscar-nominated British actor and director who broke out as a teenager in Slumdog Millionaire.', [
      'Male', '36 years old', '1.88 m (6\'2")', 'Actor & Filmmaker', 'British (London, England)',
      '2006 – Present', 'Earned a BAFTA win and Oscar nomination for Lion and directed his debut feature Monkey Man',
      'Starred in Skins, Slumdog Millionaire, Lion, The Green Knight, and Monkey Man',
      'Holds a black belt in Taekwondo and won a bronze medal at the 2004 AIMAA World Championships',
      'Played Jamal Malik in Slumdog Millionaire and Sir Gawain in The Green Knight (Initials: D. P.)'
    ], 'hard');

  add('Riz Ahmed', ['Actors'], ['ahmed', 'riz mc'],
    'Oscar-winning British actor and rapper whose intense performances bridge indie film and social commentary.', [
      'Male', '43 years old', '1.72 m (5\'7.5")', 'Actor, Rapper & Filmmaker', 'British (London, England)',
      '2006 – Present', 'First Muslim nominated for Best Actor Oscar (Sound of Metal) and won an Oscar for Live Action Short Film',
      'Starred in Nightcrawler, The Night Of, Rogue One, Sound of Metal, and Venom',
      'Studied PPE at Oxford and performs hip-hop as Riz MC and half of the duo Swet Shop Boys',
      'Played a heavy-metal drummer losing his hearing in Sound of Metal (Initials: R. A.)'
    ], 'hard');

  add('Song Kang-ho', ['Actors'], ['song kang ho', 'kang-ho song'],
    'Beloved South Korean cinema icon and frequent Bong Joon-ho leading man.', [
      'Male', '59 years old', '1.80 m (5\'11")', 'Actor', 'South Korean (Gimhae, South Korea)',
      '1991 – Present', 'First South Korean male actor to win Best Actor at the Cannes Film Festival (for Broker)',
      'Starred in Memories of Murder, The Host, Snowpiercer, A Taxi Driver, and Parasite',
      'Never formally studied acting at university, instead honing his craft in regional stage troupes',
      'Played patriarch Kim Ki-taek in Best Picture winner Parasite (Initials: S. K.)'
    ], 'hard');

  add('Tony Leung', ['Actors'], ['tony leung chiu-wai', 'tony leung chiu wai', 'leung'],
    'Hong Kong cinema legend celebrated for soulful, understated intensity across Wong Kar-wai classics.', [
      'Male', '64 years old', '1.71 m (5\'7")', 'Actor', 'Hong Kong',
      '1982 – Present', 'Won Best Actor at Cannes for In the Mood for Love and received Venice\'s Golden Lion for Lifetime Achievement',
      'Starred in Chungking Express, In the Mood for Love, Infernal Affairs, Hero, and Shang-Chi',
      'Holds a record five Hong Kong Film Awards for Best Actor',
      'Played Chow Mo-wan in In the Mood for Love and Wenwu in Shang-Chi (Initials: T. L.)'
    ], 'hard');

  add('Michelle Yeoh', ['Actors'], ['yeoh', 'michelle yeoh choo kheng'],
    'Malaysian martial arts icon and the first Asian woman to win the Best Actress Academy Award.', [
      'Female', '64 years old', '1.63 m (5\'4")', 'Actress', 'Malaysian (Ipoh, Malaysia)',
      '1984 – Present', 'First Asian woman to win Best Actress at the Academy Awards (for Everything Everywhere All at Once)',
      'Starred in Police Story 3, Tomorrow Never Dies, Crouching Tiger, Hidden Dragon, Crazy Rich Asians, and Wicked',
      'Trained in ballet in London and won Miss Malaysia 1983 before performing her own Hong Kong action stunts',
      'Played laundromat multiverse hero Evelyn Quan Wang and Madame Morrible (Initials: M. Y.)'
    ], 'hard');

  add('Ke Huy Quan', ['Actors'], ['jonathan ke quan', 'quan'],
    'Vietnamese-American actor who staged one of Hollywood\'s most emotional comebacks to win an Oscar.', [
      'Male', '55 years old', '1.63 m (5\'4")', 'Actor', 'Vietnamese-American (Born in Saigon, Vietnam)',
      '1984 – Present', 'Won Best Supporting Actor Oscar in 2023 nearly four decades after his child-star debut',
      'Starred in Indiana Jones and the Temple of Doom, The Goonies, Everything Everywhere All at Once, and Loki',
      'Spent two decades working behind the camera as a stunt choreographer and assistant director before returning to acting',
      'Played Short Round, Data, and kind-hearted Waymond Wang (Initials: K. H. Q.)'
    ], 'hard');

  add('Paul Mescal', ['Actors'], ['mescal'],
    'Oscar-nominated Irish actor who surged from breakout TV romance Normal People to epic cinema.', [
      'Male', '30 years old', '1.80 m (5\'11")', 'Actor', 'Irish (Maynooth, Ireland)',
      '2017 – Present', 'Won a BAFTA TV Award for Normal People, an Olivier Award on stage, and an Oscar nod for Aftersun',
      'Starred in Normal People, Aftersun, All of Us Strangers, and Gladiator II',
      'Captained Kildare\'s minor Gaelic football team before a broken jaw steered him to drama school',
      'Played Connell Waldron in Normal People and Lucius in Gladiator II (Initials: P. M.)'
    ], 'hard');

  add('Barry Keoghan', ['Actors'], ['keoghan'],
    'BAFTA-winning Irish actor renowned for unsettling, eccentric, and deeply memorable screen characters.', [
      'Male', '34 years old', '1.73 m (5\'8")', 'Actor', 'Irish (Dublin, Ireland)',
      '2011 – Present', 'Won the BAFTA for Best Supporting Actor and earned an Oscar nomination for The Banshees of Inisherin',
      'Starred in The Killing of a Sacred Deer, Dunkirk, The Banshees of Inisherin, and Saltburn',
      'Grew up in 13 different foster homes in Dublin and trained as an amateur boxer before answering a shop-window casting ad',
      'Played Dominic Kearney in Banshees and Oliver Quick in Saltburn (Initials: B. K.)'
    ], 'hard');

  add('Saoirse Ronan', ['Actors'], ['ronan'],
    'Four-time Oscar-nominated Irish actress acclaimed since childhood for razor-sharp emotional nuance.', [
      'Female', '32 years old', '1.68 m (5\'6")', 'Actress', 'Irish (Born in New York City, raised in Ireland)',
      '2003 – Present', 'Second-youngest person in history to earn four Academy Award nominations (by age 25)',
      'Starred in Atonement, Brooklyn, Lady Bird, Little Women, and The Outrun',
      'Her Irish first name means "freedom" and is pronounced "Sur-sha"',
      'Played teenage rebel Christine "Lady Bird" McPherson and Jo March (Initials: S. R.)'
    ], 'hard');

  add('Anya Taylor-Joy', ['Actors'], ['anya taylor joy', 'taylor-joy', 'taylor joy'],
    'Golden Globe-winning actress who captivated the world as a chess prodigy and Furiosa.', [
      'Female', '30 years old', '1.73 m (5\'8")', 'Actress', 'Argentine-British-American (Born in Miami, raised in Buenos Aires & London)',
      '2014 – Present', 'Won a Golden Globe and SAG Award for Netflix\'s global phenomenon The Queen\'s Gambit',
      'Starred in The Witch, Split, The Queen\'s Gambit, The Menu, and Furiosa: A Mad Max Saga',
      'Did not learn English until moving to London at age six, reading Harry Potter books with her uncle',
      'Played chess genius Beth Harmon and young Imperator Furiosa (Initials: A. T. J.)'
    ], 'hard');

  // ==================== HARD — AUTEUR & INTERNATIONAL FILM DIRECTORS (10) ====================

  add('Denis Villeneuve', ['Actors'], ['villeneuve'],
    'French-Canadian visionary director celebrated for grand, atmospheric science fiction and thrillers.', [
      'Male', '59 years old', '1.85 m (6\'1")', 'Film Director & Screenwriter', 'Canadian (Gentilly, Quebec)',
      '1990 – Present', 'Four-time Academy Award nominee who brought Frank Herbert\'s Dune to blockbuster triumph',
      'Directed Incendies, Prisoners, Sicario, Arrival, Blade Runner 2049, and the Dune films',
      'Studied science before switching to cinema at UQAM and began his career making National Film Board shorts',
      'Quebec-born sci-fi master behind Arrival and Dune: Part Two (Initials: D. V.)'
    ], 'hard');

  add('Bong Joon-ho', ['Actors'], ['bong joon ho', 'director bong', 'bong'],
    'Genre-bending South Korean auteur whose Parasite made Academy Awards history.', [
      'Male', '57 years old', '1.80 m (5\'11")', 'Film Director & Screenwriter', 'South Korean (Daegu, South Korea)',
      '1994 – Present', 'Won four Oscars in one night as Parasite became the first non-English-language Best Picture winner',
      'Directed Memories of Murder, The Host, Snowpiercer, Okja, Parasite, and Mickey 17',
      'Famously told audiences to overcome "the one-inch-tall barrier of subtitles"',
      'South Korean Palme d\'Or and Best Director winner behind Parasite (Initials: B. J.)'
    ], 'hard');

  add('Hayao Miyazaki', ['Actors'], ['miyazaki'],
    'Co-founder of Studio Ghibli and the most revered hand-drawn animation filmmaker in cinema history.', [
      'Male', '85 years old', '1.64 m (5\'4.5")', 'Animator, Film Director & Manga Artist', 'Japanese (Tokyo, Japan)',
      '1963 – Present', 'Won two Best Animated Feature Oscars (Spirited Away and The Boy and the Heron) plus an Honorary Oscar',
      'Directed My Neighbor Totoro, Princess Mononoke, Spirited Away, and Howl\'s Moving Castle',
      'Infamously announced his retirement multiple times before returning to draw new masterworks',
      'Studio Ghibli legend who created Totoro and Chihiro (Initials: H. M.)'
    ], 'hard');

  add('Akira Kurosawa', ['Actors', 'History'], ['kurosawa'],
    'Towering Japanese master of cinema whose samurai epics reshaped storytelling worldwide.', [
      'Male', 'Lived 88 years (1910 – 1998)', '1.81 m (5\'11")', 'Film Director & Screenwriter', 'Japanese (Tokyo, Japan)',
      '1936 – 1993', 'Won the Venice Golden Lion for Rashomon and received an Honorary Academy Award in 1990',
      'Directed Rashomon, Ikiru, Seven Samurai, Yojimbo, and Ran',
      'Directly inspired Star Wars, The Magnificent Seven, and Sergio Leone\'s Dollars Trilogy',
      'Japanese cinema emperor who created Seven Samurai and the "Rashomon effect" (Initials: A. K.)'
    ], 'hard');

  add('Wes Anderson', ['Actors'], ['anderson', 'wesley wales anderson'],
    'Oscar-winning American auteur immediately recognizable for symmetrical framing and pastel worlds.', [
      'Male', '57 years old', '1.83 m (6\'0")', 'Film Director & Screenwriter', 'American (Houston, Texas)',
      '1994 – Present', 'Eight-time Oscar nominee who won Best Live Action Short Film for The Wonderful Story of Henry Sugar',
      'Directed Rushmore, The Royal Tenenbaums, Fantastic Mr. Fox, Moonrise Kingdom, and The Grand Budapest Hotel',
      'Collaborates with a recurring repertory cast including Bill Murray, Owen Wilson, and Tilda Swinton',
      'Quirky filmmaker famous for deadpan humor, Futura fonts, and dead-center symmetry (Initials: W. A.)'
    ], 'hard');

  add('Stanley Kubrick', ['Actors', 'History'], ['kubrick'],
    'Perfectionist American master filmmaker who reinvented nearly every genre he touched.', [
      'Male', 'Lived 70 years (1928 – 1999)', '1.69 m (5\'6.5")', 'Film Director, Screenwriter & Photographer', 'American (The Bronx, New York)',
      '1951 – 1999', 'Won an Oscar for 2001\'s visual effects and earned 13 Academy Award nominations across iconic genres',
      'Directed Paths of Glory, Dr. Strangelove, 2001: A Space Odyssey, A Clockwork Orange, and The Shining',
      'Started as a teenage Look magazine photographer and played chess for money in Washington Square Park',
      'Reclusive perfectionist behind HAL 9000 and the Overlook Hotel (Initials: S. K.)'
    ], 'hard');

  add('Alfred Hitchcock', ['Actors', 'History'], ['hitchcock', 'sir alfred hitchcock'],
    'Pioneering British filmmaker universally celebrated as the "Master of Suspense".', [
      'Male', 'Lived 80 years (1899 – 1980)', '1.70 m (5\'7")', 'Film Director & Producer', 'British (London, England)',
      '1919 – 1976', 'Directed over 50 feature films, received the AFI Life Achievement Award, and was knighted in 1980',
      'Directed Rear Window, Vertigo, North by Northwest, Psycho, and The Birds',
      'Popularized the "MacGuffin" plot device and made brief cameo appearances in nearly all of his movies',
      'Silhouette-iconic "Master of Suspense" who directed Psycho\'s shower scene (Initials: A. H.)'
    ], 'hard');

  add('David Fincher', ['Actors'], ['fincher'],
    'Meticulous American director known for dark psychological thrillers and razor-precise digital filmmaking.', [
      'Male', '64 years old', '1.82 m (5\'11.5")', 'Film Director & Producer', 'American (Denver, Colorado)',
      '1984 – Present', 'Three-time Best Director Oscar nominee and Emmy winner for House of Cards',
      'Directed Se7en, Fight Club, Zodiac, The Social Network, Gone Girl, and Mindhunter',
      'Directed iconic music videos for Madonna ("Vogue") and Justin Timberlake before taking over Hollywood thrillers',
      'Infamous for shooting 50+ takes per scene on Se7en, Fight Club, and The Social Network (Initials: D. F.)'
    ], 'hard');

  add('Greta Gerwig', ['Actors'], ['gerwig'],
    'Oscar-nominated American filmmaker and actress who became the first solo female director of a $1B movie.', [
      'Female', '43 years old', '1.75 m (5\'9")', 'Film Director, Screenwriter & Actress', 'American (Sacramento, California)',
      '2006 – Present', 'First solo female director whose film crossed $1 billion at the global box office (Barbie)',
      'Directed Lady Bird, Little Women, and Barbie; co-wrote and starred in Frances Ha',
      'First three solo directorial features were all nominated for the Academy Award for Best Picture',
      'Indie "mumblecore" icon turned billion-dollar director of Barbie (Initials: G. G.)'
    ], 'hard');

  add('Jordan Peele', ['Actors', 'Celebrities'], ['peele'],
    'Oscar-winning American filmmaker and comedian who revolutionized modern social horror.', [
      'Male', '47 years old', '1.71 m (5\'7.5")', 'Film Director, Screenwriter & Comedian', 'American (New York City)',
      '2002 – Present', 'First Black screenwriter to win the Academy Award for Best Original Screenplay (for Get Out)',
      'Created Key & Peele and directed Get Out, Us, and Nope',
      'Founded Monkeypaw Productions and hosted the revival of The Twilight Zone',
      'Sketch-comedy star with Keegan-Michael Key who pivoted to smash-hit horror auteur (Initials: J. P.)'
    ], 'hard');

  // ==================== HARD — COMPOSERS & CULT/LEGEND MUSICIANS (17) ====================

  add('Hans Zimmer', ['Celebrities'], ['zimmer'],
    'Two-time Oscar-winning German film composer whose electronic-orchestral scores define modern blockbusters.', [
      'Male', '69 years old', '1.73 m (5\'8")', 'Film Composer & Record Producer', 'German (Frankfurt, Germany)',
      '1977 – Present', 'Won Academy Awards for The Lion King and Dune across 12 Oscar nominations',
      'Composed scores for Gladiator, Pirates of the Caribbean, The Dark Knight, Inception, and Interstellar',
      'Played keyboard in The Buggles\' "Video Killed the Radio Star"—the very first video aired on MTV',
      'Mastermind behind the "BRAAAM" horn sound and Interstellar\'s pipe-organ score (Initials: H. Z.)'
    ], 'hard');

  add('Ennio Morricone', ['Celebrities', 'History'], ['morricone'],
    'Prolific Italian maestro who composed over 400 film scores and defined the Spaghetti Western sound.', [
      'Male', 'Lived 91 years (1928 – 2020)', '1.66 m (5\'5.5")', 'Composer, Orchestrator & Conductor', 'Italian (Rome, Italy)',
      '1946 – 2020', 'Received an Honorary Oscar in 2007 and won Best Original Score at age 87 for The Hateful Eight',
      'Scored The Good, the Bad and the Ugly, Once Upon a Time in the West, Cinema Paradiso, and The Mission',
      'Was a childhood schoolmate of director Sergio Leone and incorporated whips, coyotes, and whistling into scores',
      'Italian legend behind the iconic "wah-wah-wah" motif of The Good, the Bad and the Ugly (Initials: E. M.)'
    ], 'hard');

  add('John Williams', ['Celebrities'], ['williams', 'john towner williams'],
    'Five-time Oscar-winning American composer with more Academy Award nominations than any living person.', [
      'Male', '94 years old', '1.75 m (5\'9")', 'Composer & Conductor', 'American (Queens, New York)',
      '1952 – Present', 'Won 5 Academy Awards and 26 Grammys with a record 54 Oscar nominations (second only to Walt Disney)',
      'Composed themes for Star Wars, Jaws, Superman, Indiana Jones, E.T., Jurassic Park, and Harry Potter',
      'Served as principal conductor of the Boston Pops Orchestra for 14 seasons',
      'Steven Spielberg\'s longtime collaborator behind the Imperial March and Jaws\' two-note motif (Initials: J. W.)'
    ], 'hard');

  add('David Bowie', ['Celebrities', 'History'], ['bowie', 'david robert jones', 'ziggy stardust'],
    'Chameleonic British rock visionary who reinvented music, fashion, and theatrical performance for five decades.', [
      'Male', 'Lived 69 years (1947 – 2016)', '1.78 m (5\'10")', 'Singer, Songwriter & Actor', 'British (London, England)',
      '1962 – 2016', 'Inducted into the Rock and Roll Hall of Fame and sold over 100 million records worldwide',
      'Known for "Space Oddity", "Heroes", "Starman", "Let\'s Dance", and his farewell album Blackstar',
      'Had a permanently dilated left pupil (anisocoria) from a teenage fistfight and starred in Labyrinth',
      'Created alter egos Ziggy Stardust and the Thin White Duke (Initials: D. B.)'
    ], 'hard');

  add('Prince', ['Celebrities', 'History'], ['prince rogers nelson', 'the artist formerly known as prince'],
    'Fiercely original Minneapolis musical genius who mastered funk, rock, pop, and dozens of instruments.', [
      'Male', 'Lived 57 years (1958 – 2016)', '1.58 m (5\'2")', 'Singer, Songwriter & Multi-Instrumentalist', 'American (Minneapolis, Minnesota)',
      '1975 – 2016', 'Won 7 Grammys and an Academy Award for Purple Rain; played 27 instruments on his debut album',
      'Known for "Purple Rain", "When Doves Cry", "Kiss", "1999", and "Little Red Corvette"',
      'Changed his stage name to an unpronounceable Love Symbol in the 1990s during a battle over master recordings',
      'Delivered an unforgettable rain-soaked 2007 Super Bowl halftime show in purple (Initials: P.)'
    ], 'hard');

  add('Tupac Shakur', ['Celebrities', 'History'], ['2pac', 'tupac', 'makaveli', 'shakur'],
    'Iconic West Coast rapper, poet, and actor whose raw storytelling made him hip-hop\'s enduring martyr.', [
      'Male', 'Lived 25 years (1971 – 1996)', '1.76 m (5\'9")', 'Rapper, Actor & Poet', 'American (East Harlem, New York)',
      '1987 – 1996', 'First solo hip-hop artist inducted into the Rock and Roll Hall of Fame; sold over 75 million records',
      'Known for All Eyez on Me, "California Love", "Changes", "Dear Mama", and starring in Juice',
      'Studied acting, ballet, and poetry at the Baltimore School for the Arts alongside Jada Pinkett Smith',
      'Recorded under the names 2Pac and Makaveli; famed for his "Thug Life" tattoo (Initials: T. S.)'
    ], 'hard');

  add('Kurt Cobain', ['Celebrities', 'History'], ['cobain'],
    'Voice of Generation X whose Seattle band Nirvana detonated the 1990s grunge revolution.', [
      'Male', 'Lived 27 years (1967 – 1994)', '1.75 m (5\'9")', 'Musician, Singer & Songwriter', 'American (Aberdeen, Washington)',
      '1982 – 1994', 'Fronted Nirvana as Nevermind knocked Michael Jackson off #1 on the Billboard 200',
      'Wrote "Smells Like Teen Spirit", "Come as You Are", "Lithium", and "Heart-Shaped Box"',
      'Played guitar left-handed and wore an olive cardigan on MTV Unplugged that later auctioned for $334,000',
      'Grunge frontman of Nirvana who became the defining figure of the 27 Club in the 1990s (Initials: K. C.)'
    ], 'hard');

  add('Amy Winehouse', ['Celebrities', 'History'], ['winehouse'],
    'Soul-drenched British contralto whose Back to Black became one of the 21st century\'s defining albums.', [
      'Female', 'Lived 27 years (1983 – 2011)', '1.59 m (5\'2.5")', 'Singer & Songwriter', 'British (London, England)',
      '2002 – 2011', 'First British woman to win five Grammy Awards in a single night (2008)',
      'Known for Frank, Back to Black, "Rehab", "Valerie", and "Tears Dry on Their Own"',
      'Instantly recognizable for her towering beehive hairstyle and dramatic winged eyeliner',
      'Belted "They tried to make me go to rehab, I said no, no, no" (Initials: A. W.)'
    ], 'hard');

  add('Frank Ocean', ['Celebrities'], ['christopher edwin breaux', 'lonny breaux', 'ocean'],
    'Enigmatic Grammy-winning R&B auteur whose Blonde and Channel Orange reshaped alternative soul.', [
      'Male', '39 years old', '1.83 m (6\'0")', 'Singer, Songwriter & Visual Artist', 'American (Born in Long Beach, raised in New Orleans)',
      '2005 – Present', 'Won two Grammy Awards for Channel Orange and independently released critically revered album Blonde',
      'Known for "Thinkin Bout You", "Pyramids", "Nights", "Pink + White", and "Self Control"',
      'Started out ghostwriting for Justin Bieber and Beyoncé before joining LA collective Odd Future',
      'Famously fulfilled his Def Jam contract with visual album Endless before dropping Blonde a day later (Initials: F. O.)'
    ], 'hard');

  add('Tyler, the Creator', ['Celebrities'], ['tyler the creator', 'tyler okonma', 'tyler'],
    'Multi-Grammy-winning California rapper, producer, and designer known for theatrical alter egos.', [
      'Male', '35 years old', '1.88 m (6\'2")', 'Rapper, Producer & Fashion Designer', 'American (Hawthorne, California)',
      '2007 – Present', 'Won Best Rap Album Grammys for IGOR and Call Me If You Get Lost',
      'Released Flower Boy, IGOR, Call Me If You Get Lost, Chromakopia, and "See You Again"',
      'Co-founded hip-hop collective Odd Future, fashion label Golf Wang, and the Camp Flog Gnaw festival',
      'Self-produced visionary behind blonde-wigged persona Igor (Initials: T. T. C.)'
    ], 'hard');

  add('Lana Del Rey', ['Celebrities'], ['elizabeth woolridge grant', 'lizzy grant', 'lana'],
    'Cinematic American singer-songwriter celebrated for melancholic Americana and lush baroque pop.', [
      'Female', '41 years old', '1.70 m (5\'7")', 'Singer & Songwriter', 'American (New York City)',
      '2005 – Present', 'Eleven-time Grammy nominee whose Born to Die spent over a decade on the Billboard 200',
      'Known for "Video Games", "Summertime Sadness", "Young and Beautiful", and Norman Fucking Rockwell!',
      'Born Elizabeth Woolridge Grant and headlined Coachella 2024 arriving on the back of a motorcycle',
      'Nostalgic indie-pop icon who broke out with homemade music video "Video Games" (Initials: L. D. R.)'
    ], 'hard');

  add('Björk', ['Celebrities', 'Actors'], ['bjork', 'bjork gudmundsdottir'],
    'Boundary-shattering Icelandic art-pop pioneer, composer, and Cannes Best Actress winner.', [
      'Female', '61 years old', '1.63 m (5\'4")', 'Singer, Composer & Actress', 'Icelandic (Reykjavík, Iceland)',
      '1977 – Present', 'Earned 16 Grammy nominations and won Best Actress at Cannes for Dancer in the Dark',
      'Released Debut, Post, Homogenic, Vespertine, and "Army of Me"',
      'Famously wore a Marjan Pejoski swan dress to the 2001 Oscars and pretended to lay an egg on the red carpet',
      'Single-named Icelandic avant-garde icon who fronted The Sugarcubes (Initial: B.)'
    ], 'hard');

  add('Stevie Wonder', ['Celebrities', 'History'], ['stevland hardaway morris', 'wonder'],
    'Blind musical prodigy and 25-time Grammy winner who revolutionized Motown soul and synthesizers.', [
      'Male', '76 years old', '1.83 m (6\'0")', 'Singer, Songwriter & Multi-Instrumentalist', 'American (Saginaw, Michigan)',
      '1961 – Present', 'Won 25 Grammy Awards—including three Album of the Year wins in four years—and an Academy Award',
      'Known for Songs in the Key of Life, "Superstition", "Signed, Sealed, Delivered", and "Isn\'t She Lovely"',
      'Signed with Motown at age 11 as "Little Stevie" and campaigned successfully to make Martin Luther King Jr. Day a federal holiday',
      'Motown legend famous for dark sunglasses, clavinet funk, and "Superstition" (Initials: S. W.)'
    ], 'hard');

  add('Aretha Franklin', ['Celebrities', 'History'], ['franklin', 'queen of soul'],
    'Towering American gospel-rooted vocalist universally crowned the "Queen of Soul".', [
      'Female', 'Lived 76 years (1942 – 2018)', '1.65 m (5\'5")', 'Singer, Songwriter & Pianist', 'American (Memphis, Tennessee / Detroit)',
      '1956 – 2017', 'First woman inducted into the Rock and Roll Hall of Fame; won 18 Grammy Awards and a Pulitzer citation',
      'Known for "Respect", "(You Make Me Feel Like) A Natural Woman", "Think", and "I Say a Little Prayer"',
      'Performed at three U.S. presidential inaugurations and stepped in last-minute to sing "Nessun Dorma" for Pavarotti at the 1998 Grammys',
      'The "Queen of Soul" who demanded "R-E-S-P-E-C-T" (Initials: A. F.)'
    ], 'hard');

  add('Jimi Hendrix', ['Celebrities', 'History'], ['hendrix', 'james marshall hendrix'],
    'Electrifying Seattle-born virtuoso universally regarded as the greatest electric guitarist in rock history.', [
      'Male', 'Lived 27 years (1942 – 1970)', '1.78 m (5\'10")', 'Guitarist, Singer & Songwriter', 'American (Seattle, Washington)',
      '1963 – 1970', 'Transformed electric guitar feedback, fuzz, and wah-wah in just four years of mainstream fame',
      'Known for Are You Experienced, Electric Ladyland, "Purple Haze", and "All Along the Watchtower"',
      'Played a right-handed Fender Stratocaster strung upside down and set his guitar on fire at Monterey Pop',
      'Closed Woodstock 1969 with a blistering solo rendition of "The Star-Spangled Banner" (Initials: J. H.)'
    ], 'hard');

  add('Miles Davis', ['Celebrities', 'History'], ['davis', 'miles dewey davis'],
    'Restless jazz trumpeter and bandleader who spearheaded cool jazz, modal jazz, and jazz fusion.', [
      'Male', 'Lived 65 years (1926 – 1991)', '1.71 m (5\'7")', 'Jazz Trumpeter, Composer & Bandleader', 'American (Alton, Illinois)',
      '1944 – 1991', 'Recorded Kind of Blue, the best-selling jazz album of all time, and won 8 Grammy Awards',
      'Released Birth of the Cool, Kind of Blue, Sketches of Spain, In a Silent Way, and Bitches Brew',
      'Known for his raspy whisper after vocal-cord surgery and often turning his back to the audience onstage',
      'Trumpet titan who mentored John Coltrane, Herbie Hancock, and Bill Evans (Initials: M. D.)'
    ], 'hard');

  add('Nina Simone', ['Celebrities', 'History'], ['simone', 'eunice kathleen waymon'],
    'Classically trained pianist, fearless civil rights activist, and "High Priestess of Soul".', [
      'Female', 'Lived 70 years (1933 – 2003)', '1.68 m (5\'6")', 'Singer, Pianist & Civil Rights Activist', 'American (Tryon, North Carolina)',
      '1954 – 2003', 'Inducted into the Rock and Roll Hall of Fame and received a Grammy Lifetime Achievement Award',
      'Known for "Feeling Good", "Sinnerman", "I Put a Spell on You", and "Mississippi Goddam"',
      'Aspired to be the first Black classical concert pianist after studying at Juilliard before turning to jazz and protest music',
      'Born Eunice Waymon; revered worldwide as the "High Priestess of Soul" (Initials: N. S.)'
    ], 'hard');

  // ==================== HARD — SPECIALIST SPORTS & CULTURE ICONS (21) ====================

  add('Magnus Carlsen', ['Celebrities'], ['carlsen', 'sven magnus oen carlsen'],
    'Norwegian chess prodigy and five-time Classical World Champion with the highest rating in history.', [
      'Male', '35 years old', '1.78 m (5\'10")', 'Chess Grandmaster', 'Norwegian (Tønsberg, Norway)',
      '2003 – Present', 'Five-time Classical World Chess Champion and holder of the highest peak FIDE rating ever (2882)',
      'Defeated Viswanathan Anand in 2013 to claim the crown and won over a dozen Rapid and Blitz world titles',
      'Became a Grandmaster at age 13 and voluntarily chose not to defend his classical world title in 2023',
      'Norwegian chess colossus who has ranked World No. 1 continuously since 2011 (Initials: M. C.)'
    ], 'hard');

  add('Garry Kasparov', ['Celebrities', 'History'], ['kasparov', 'gary kasparov'],
    'Dominant Soviet-Russian World Chess Champion famed for his epic matches against Karpov and IBM Deep Blue.', [
      'Male', '63 years old', '1.75 m (5\'9")', 'Chess Grandmaster, Author & Activist', 'Russian / Azerbaijani-born (Baku, USSR)',
      '1978 – 2005', 'Became the youngest undisputed World Chess Champion at age 22 and held World No. 1 for 255 months',
      'Fought five legendary World Championship matches against Anatoly Karpov and faced IBM\'s Deep Blue in 1996–1997',
      'Retired from professional chess in 2005 to become a prominent Russian pro-democracy activist and author',
      'Chess legend whose 1997 loss to Deep Blue became a landmark moment for AI (Initials: G. K.)'
    ], 'hard');

  add('Khabib Nurmagomedov', ['Celebrities'], ['khabib', 'nurmagomedov', 'the eagle'],
    'Undefeated Russian mixed martial artist and dominant former UFC Lightweight Champion.', [
      'Male', '38 years old', '1.78 m (5\'10")', 'Mixed Martial Artist & Coach', 'Russian (Dagestan, Russia)',
      '2008 – 2020', 'Retired undefeated at 29–0 and was the longest-reigning UFC Lightweight Champion',
      'Submitted Conor McGregor at UFC 229 in the highest-selling MMA pay-per-view in history',
      'Famously wrestled a bear cub as a nine-year-old boy under the training of his father Abdulmanap',
      'Dagestani grappling machine who wore a white papakha hat and went by "The Eagle" (Initials: K. N.)'
    ], 'hard');

  add('Jon Jones', ['Celebrities'], ['jones', 'jon bones jones', 'bones'],
    'Two-division UFC champion widely debated as the greatest fighter in MMA history.', [
      'Male', '39 years old', '1.93 m (6\'4")', 'Mixed Martial Artist', 'American (Rochester, New York)',
      '2008 – Present', 'Became the youngest champion in UFC history at age 23 and later captured the UFC Heavyweight title',
      'Defended the Light Heavyweight belt 11 times against legends like Daniel Cormier, Alexander Gustafsson, and Stipe Miocic',
      'Possesses an extraordinary 84.5-inch wingspan and his two brothers both played in the NFL',
      'UFC Light Heavyweight and Heavyweight champion nicknamed "Bones" (Initials: J. J.)'
    ], 'hard');

  add('Manny Pacquiao', ['Celebrities'], ['pacquiao', 'pacman', 'emmanuel pacquiao'],
    'Filipino national hero and boxing\'s only eight-division world champion.', [
      'Male', '47 years old', '1.66 m (5\'5.5")', 'Boxer & Politician', 'Filipino (Kibawe, Philippines)',
      '1995 – Present', 'Only boxer in history to win major world titles in eight different weight divisions',
      'Fought classic rivalries against Juan Manuel Márquez, Erik Morales, Marco Antonio Barrera, and Floyd Mayweather',
      'Served as a Senator of the Philippines (2016–2022) and ran for president in 2022',
      'Lightning-fast southpaw boxing icon nicknamed "PacMan" (Initials: M. P.)'
    ], 'hard');

  add('Ayrton Senna', ['Celebrities', 'History'], ['senna', 'ayrton senna da silva'],
    'Revered Brazilian three-time Formula One World Champion celebrated for raw speed and rain mastery.', [
      'Male', 'Lived 34 years (1960 – 1994)', '1.76 m (5\'9")', 'Formula One Racing Driver', 'Brazilian (São Paulo, Brazil)',
      '1984 – 1994', 'Won three F1 World Championships with McLaren (1988, 1990, 1991) and a record 6 Monaco Grands Prix',
      'Forged motorsport\'s fiercest rivalry with Alain Prost and delivered an immortal 1993 wet-weather lap at Donington',
      'His fatal crash at the 1994 San Marino Grand Prix sparked sweeping Formula One safety reforms',
      'Iconic yellow-helmeted Brazilian racing legend whose charity educates millions of children (Initials: A. S.)'
    ], 'hard');

  add('Michael Schumacher', ['Celebrities'], ['schumacher', 'schumi'],
    'German Formula One titan who shattered every major racing record during Ferrari\'s golden era.', [
      'Male', '57 years old', '1.74 m (5\'8.5")', 'Formula One Racing Driver', 'German (Hürth, Germany)',
      '1991 – 2012', 'Won seven F1 World Championships (five consecutively with Ferrari from 2000 to 2004) and 91 Grands Prix',
      'Won two titles with Benetton before reviving Scuderia Ferrari into an unstoppable dynasty',
      'Held the all-time F1 race-wins record for 14 years until Lewis Hamilton surpassed him in 2020',
      'Red-helmeted Ferrari icon nicknamed "Schumi" and "The Red Baron" (Initials: M. S.)'
    ], 'hard');

  add('Valentino Rossi', ['Celebrities'], ['rossi', 'the doctor', 'vr46'],
    'Charismatic Italian motorcycle racing legend and nine-time Grand Prix World Champion.', [
      'Male', '47 years old', '1.81 m (5\'11")', 'Motorcycle Racer & Motorsport Driver', 'Italian (Urbino, Italy)',
      '1996 – 2021', 'Won 9 Grand Prix motorcycle World Championships (7 in the premier class) and 115 career races',
      'Only rider in history to win world titles in 125cc, 250cc, 500cc, and MotoGP classes',
      'Kept his iconic fluorescent yellow number 46 throughout his career even when eligible for #1',
      'MotoGP\'s ultimate showman nicknamed "The Doctor" and "VR46" (Initials: V. R.)'
    ], 'hard');

  add('Tony Hawk', ['Celebrities'], ['hawk', 'anthony frank hawk', 'birdman'],
    'Pioneering American vert skateboarder who brought skateboarding into global pop culture and video games.', [
      'Male', '58 years old', '1.91 m (6\'3")', 'Skateboarder & Entrepreneur', 'American (San Diego, California)',
      '1982 – Present', 'First skateboarder to land a documented 900-degree aerial spin (at the 1999 X Games)',
      'Won 16 X Games medals and fronted the massively influential Tony Hawk\'s Pro Skater video game series',
      'Famously shares funny stories online about strangers saying he looks just like himself',
      'Skateboarding pioneer nicknamed "The Birdman" (Initials: T. H.)'
    ], 'hard');

  add('Naomi Osaka', ['Celebrities'], ['osaka'],
    'Four-time Grand Slam tennis champion and former World No. 1 representing Japan.', [
      'Female', '29 years old', '1.80 m (5\'11")', 'Tennis Player', 'Japanese (Born in Osaka, raised in the United States)',
      '2013 – Present', 'First Asian singles player to hold the WTA World No. 1 ranking; 4-time Grand Slam champion',
      'Won two US Open titles (2018, 2020) and two Australian Open titles (2019, 2021)',
      'Lit the Olympic cauldron at the opening ceremony of the Tokyo 2020 Summer Olympics',
      'Hard-court tennis star who beat Serena Williams in the 2018 US Open final (Initials: N. O.)'
    ], 'hard');

  add('Carlos Alcaraz', ['Celebrities'], ['alcaraz', 'carlitos'],
    'Explosive Spanish tennis phenom who became the youngest men\'s World No. 1 in ATP history.', [
      'Male', '23 years old', '1.83 m (6\'0")', 'Tennis Player', 'Spanish (El Palmar, Murcia, Spain)',
      '2018 – Present', 'Youngest man in Open Era history to reach ATP World No. 1 (at age 19) and win Grand Slams on all three surfaces',
      'Won the US Open, back-to-back Wimbledon titles over Novak Djokovic, and Roland-Garros',
      'Coached for years by former World No. 1 Juan Carlos Ferrero and famed for his disguised drop shots',
      'Smiling Spanish tennis sensation nicknamed "Carlitos" (Initials: C. A.)'
    ], 'hard');

  add('Nikola Jokić', ['Celebrities'], ['nikola jokic', 'jokic', 'the joker'],
    'Serbian NBA superstar center whose genius playmaking earned him three league MVPs.', [
      'Male', '31 years old', '2.11 m (6\'11")', 'Basketball Player', 'Serbian (Sombor, Serbia)',
      '2012 – Present', 'Three-time NBA MVP and 2023 NBA Finals MVP who led the Denver Nuggets to their first championship',
      'Drafted 41st overall in 2014 during a Taco Bell television commercial—the lowest-drafted MVP in NBA history',
      'Passionate harness-racing horse owner who prefers returning to his stables in Serbia over NBA glamour',
      '7-foot passing wizard for the Denver Nuggets nicknamed "The Joker" (Initials: N. J.)'
    ], 'hard');

  add('Giannis Antetokounmpo', ['Celebrities'], ['giannis', 'antetokounmpo', 'greek freak'],
    'Two-time NBA MVP and Finals MVP who rose from Athens street hawking to basketball royalty.', [
      'Male', '31 years old', '2.11 m (6\'11")', 'Basketball Player', 'Greek-Nigerian (Athens, Greece)',
      '2011 – Present', 'Two-time NBA MVP, Defensive Player of the Year, and 2021 NBA Champion with the Milwaukee Bucks',
      'Scored 50 points in the title-clinching Game 6 of the 2021 NBA Finals to end Milwaukee\'s 50-year drought',
      'Sold watches and sunglasses on the streets of Athens as a child to help support his immigrant parents',
      'Hyper-athletic Milwaukee Bucks superstar nicknamed "The Greek Freak" (Initials: G. A.)'
    ], 'hard');

  add('Victor Wembanyama', ['Celebrities'], ['wembanyama', 'wemby'],
    'Towering French NBA sensation combining guard-like skill with an unprecedented 7-foot-4 frame.', [
      'Male', '22 years old', '2.24 m (7\'4")', 'Basketball Player', 'French (Le Chesnay, France)',
      '2019 – Present', 'Unanimous 2024 NBA Rookie of the Year and No. 1 overall draft pick by the San Antonio Spurs',
      'Led the NBA in blocks as a rookie and helped France win silver at the 2024 Paris Olympics',
      'Possesses an astonishing 8-foot wingspan and trained in France with Metropolitans 92 before entering the NBA',
      'Generational Spurs phenom nicknamed "Wemby" and "The Alien" (Initials: V. W.)'
    ], 'hard');

  add('Caitlin Clark', ['Celebrities'], ['clark'],
    'Record-shattering American basketball guard whose logo three-pointers triggered a boom in women\'s sports.', [
      'Female', '24 years old', '1.83 m (6\'0")', 'Basketball Player', 'American (Des Moines, Iowa)',
      '2020 – Present', 'NCAA Division I all-time leading scorer across both men\'s and women\'s basketball (3,951 points)',
      'Led the Iowa Hawkeyes to consecutive national title games before winning 2024 WNBA Rookie of the Year with the Indiana Fever',
      'Her college games drew over 18 million TV viewers and shattered attendance records across the WNBA',
      'No. 22 Indiana Fever sharpshooter famous for shooting deep "logo threes" (Initials: C. C.)'
    ], 'hard');

  add('Eliud Kipchoge', ['Celebrities'], ['kipchoge'],
    'Kenyan distance-running icon widely regarded as the greatest marathoner in history.', [
      'Male', '42 years old', '1.67 m (5\'6")', 'Long-Distance Runner', 'Kenyan (Kapsisiywa, Kenya)',
      '2002 – Present', 'Two-time Olympic marathon gold medalist (2016, 2020) and first human to run a marathon in under two hours',
      'Clocked 1:59:40 in the 2019 INEOS 1:59 Challenge in Vienna and won the Berlin Marathon a record five times',
      'Famous for his calm philosophy and mantra "No Human Is Limited" while living humbly at his training camp',
      'Kenyan marathon GOAT who broke the two-hour barrier in Vienna (Initials: E. K.)'
    ], 'hard');

  add('Armand Duplantis', ['Celebrities'], ['mondo duplantis', 'duplantis', 'mondo'],
    'Swedish-American pole vaulter who has rewritten the world record over a dozen times.', [
      'Male', '27 years old', '1.81 m (5\'11")', 'Pole Vaulter', 'Swedish-American (Lafayette, Louisiana / Sweden)',
      '2017 – Present', 'Two-time Olympic gold medalist (Tokyo 2020, Paris 2024) who broke the pole vault world record more than 10 times',
      'Cleared 6.25 m in front of a roaring Stade de France crowd at the 2024 Paris Olympics and kept pushing higher',
      'Began pole vaulting at age three in his backyard in Louisiana and represents his mother\'s native Sweden',
      'Soaring track-and-field phenom universally known as "Mondo" (Initials: A. D.)'
    ], 'hard');

  add('Katie Ledecky', ['Celebrities'], ['ledecky', 'kathleen genevieve ledecky'],
    'Dominant American distance swimmer and the most decorated female Olympian in U.S. history.', [
      'Female', '29 years old', '1.83 m (6\'0")', 'Swimmer', 'American (Washington, D.C.)',
      '2012 – Present', 'Won 9 Olympic gold medals (14 total Olympic medals) and over 20 World Championship golds',
      'Won Olympic 800 m freestyle gold at four consecutive Games (2012, 2016, 2020, 2024) and holds the 800 m and 1500 m world records',
      'Famously went viral swimming a full length of a pool with a glass of chocolate milk balanced on her head',
      'Unrivaled distance freestyle swimming queen who won her first Olympic gold at age 15 (Initials: K. L.)'
    ], 'hard');

  add('Alex Honnold', ['Celebrities'], ['honnold'],
    'American rock climber who completed the first free-solo ascent of Yosemite\'s El Capitan.', [
      'Male', '41 years old', '1.80 m (5\'11")', 'Rock Climber', 'American (Sacramento, California)',
      '2004 – Present', 'Completed the first rope-free ascent of Yosemite\'s 3,000-foot El Capitan in under four hours in 2017',
      'Subject of the Academy Award-winning documentary Free Solo and co-subject of The Alpinist',
      'Brain scans revealed his amygdala shows unusually low fear activation compared to typical climbers',
      'Lived out of a van for years before climbing El Capitan without a rope (Initials: A. H.)'
    ], 'hard');

  add('Anthony Bourdain', ['Celebrities', 'History'], ['bourdain'],
    'Revered American chef, author, and travel storyteller who explored global culture through street food.', [
      'Male', 'Lived 61 years (1956 – 2018)', '1.93 m (6\'4")', 'Chef, Author & Television Host', 'American (New York City)',
      '1978 – 2018', 'Won 12 Primetime Emmy Awards and reshaped food writing with his raw bestseller Kitchen Confidential',
      'Hosted A Cook\'s Tour, No Reservations, The Layover, and CNN\'s Parts Unknown',
      'Famously shared $6 bun cha noodles and cold beer with President Barack Obama in Hanoi',
      'Swashbuckling chef-journalist who turned humble meals into windows into humanity (Initials: A. B.)'
    ], 'hard');

  add('Steve Irwin', ['Celebrities', 'History'], ['irwin', 'crocodile hunter'],
    'Exuberant Australian wildlife conservationist who inspired generations as "The Crocodile Hunter".', [
      'Male', 'Lived 44 years (1962 – 2006)', '1.80 m (5\'11")', 'Zookeeper, Conservationist & TV Personality', 'Australian (Essendon, Victoria)',
      '1991 – 2006', 'Brought wildlife conservation into hundreds of millions of homes and expanded Australia Zoo in Queensland',
      'Starred in The Crocodile Hunter, Croc Files, and The Crocodile Hunter: Collision Course',
      'Died tragically after being pierced by a short-tail stingray barb while filming Ocean\'s Deadliest',
      'Khaki-clad Australian legend famous for shouting "Crikey!" (Initials: S. I.)'
    ], 'hard');
})();
