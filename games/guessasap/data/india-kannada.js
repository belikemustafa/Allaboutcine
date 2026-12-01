/* ==========================================================================
   GuessASAP Dataset — Indian & Kannada Icons
   (Cinema, Sports, Leaders, History, Literature, Science & Business)
   ========================================================================== */

(function () {
  window.GUESSASAP_PEOPLE = window.GUESSASAP_PEOPLE || [];

  const add = (name, categories, aliases, summary, clues) => {
    window.GUESSASAP_PEOPLE.push({ name, category: categories[0], categories, aliases, summary, clues });
  };

  // ==================== INDIAN LEADERS & HISTORICAL FIGURES ====================
  add('Mahatma Gandhi', ['Indian', 'World Leaders', 'History'], ['gandhi', 'mohandas gandhi', 'bapu'],
    'Leader of India\'s nonviolent independence movement and global symbol of peaceful resistance.', [
      'Male', 'Lived 78 years (1869 – 1948)', '1.64 m (5\'4.5")', 'Lawyer, Anti-Colonial Leader & Ethicist', 'Indian (Porbandar, Gujarat)',
      '1893 – 1948', 'Led India to independence from British rule through nonviolent Satyagraha',
      'Led the 1930 Dandi Salt March and Quit India Movement; appears on all Indian rupee notes',
      'Trained as a barrister in London and practiced in South Africa for 21 years',
      'Revered as "Bapu" and "Father of the Nation" (Initials: M. G.)'
    ]);

  add('Narendra Modi', ['Indian', 'World Leaders'], ['modi', 'narendra damodardas modi'],
    '14th Prime Minister of India serving a historic third consecutive term.', [
      'Male', '76 years old', '1.70 m (5\'7")', 'Politician & Prime Minister of India', 'Indian (Vadnagar, Gujarat)',
      '2001 – Present', 'First Indian PM born after independence; won three consecutive general elections',
      'Served as Chief Minister of Gujarat (2001–2014) before becoming Prime Minister in 2014',
      'Championed Digital India, Swachh Bharat, Make in India, and International Yoga Day',
      'Hosts the monthly radio address "Mann Ki Baat" (Initials: N. M.)'
    ]);

  add('Jawaharlal Nehru', ['Indian', 'World Leaders', 'History'], ['nehru', 'pandit nehru', 'chacha nehru'],
    'First Prime Minister of independent India and architect of modern Indian institutions.', [
      'Male', 'Lived 74 years (1889 – 1964)', '1.78 m (5\'10")', 'Statesman & 1st Prime Minister of India', 'Indian (Allahabad / Prayagraj)',
      '1919 – 1964', 'Longest-serving Prime Minister of India (1947–1964) and co-founder of the Non-Aligned Movement',
      'Delivered the iconic "Tryst with Destiny" speech at midnight on August 15, 1947',
      'Established the IITs, AIIMS, and authored The Discovery of India while imprisoned',
      'Known for wearing a red rose on his jacket; his birthday is Children\'s Day ("Chacha Nehru") (Initials: J. N.)'
    ]);

  add('B. R. Ambedkar', ['Indian', 'World Leaders', 'History'], ['ambedkar', 'dr ambedkar', 'babasaheb ambedkar', 'bhimrao ambedkar'],
    'Jurist, economist, social reformer, and chief architect of the Indian Constitution.', [
      'Male', 'Lived 65 years (1891 – 1956)', '1.70 m (5\'7")', 'Jurist, Economist & Social Reformer', 'Indian (Mhow, Madhya Pradesh)',
      '1920 – 1956', 'Chaired the Drafting Committee of the Constitution of India and served as first Law Minister',
      'Earned doctorates from both Columbia University and the London School of Economics',
      'Posthumously awarded the Bharat Ratna; inspired the Reserve Bank of India\'s framework',
      'Honored across India as "Babasaheb" (Initials: B. R. A.)'
    ]);

  add('Sardar Vallabhbhai Patel', ['Indian', 'World Leaders', 'History'], ['sardar patel', 'vallabhbhai patel', 'patel'],
    'India\'s first Deputy Prime Minister who unified over 560 princely states into one nation.', [
      'Male', 'Lived 75 years (1875 – 1950)', '1.65 m (5\'5")', 'Statesman, Barrister & Freedom Fighter', 'Indian (Nadiad, Gujarat)',
      '1917 – 1950', 'Politically integrated 562 princely states into the Union of India after 1947',
      'Served as India\'s first Deputy Prime Minister and Home Minister',
      'Commemorated by the 182-metre Statue of Unity in Gujarat — the world\'s tallest statue',
      'Hailed across India as the "Iron Man of India" (Initials: S. V. P.)'
    ]);

  add('Subhas Chandra Bose', ['Indian', 'World Leaders', 'History'], ['netaji', 'subhash chandra bose', 'bose'],
    'Revolutionary nationalist leader who formed the Indian National Army.', [
      'Male', 'Born 1897 (disappeared 1945, age 48)', '1.73 m (5\'8")', 'Freedom Fighter & Revolutionary Leader', 'Indian (Cuttack, Odisha / Bengal)',
      '1921 – 1945', 'Founded the Forward Bloc and led the Azad Hind Fauj (Indian National Army)',
      'Popularized the salute "Jai Hind" and served twice as Congress President',
      'Passed the prestigious Indian Civil Service exam in England before resigning to fight for freedom',
      'Revered as "Netaji" — declared "Give me blood, and I shall give you freedom" (Initials: S. C. B.)'
    ]);

  add('Bhagat Singh', ['Indian', 'History'], ['shaheed bhagat singh'],
    'Iconic young Indian revolutionary martyr celebrated for fearless patriotism.', [
      'Male', 'Lived 23 years (1907 – 1931)', '1.78 m (5\'10")', 'Revolutionary & Freedom Fighter', 'Indian (Banga, Punjab)',
      '1926 – 1931', 'Became a timeless symbol of Indian youth resistance before his execution at age 23',
      'Led a 116-day prison hunger strike demanding equal rights for Indian political prisoners',
      'Popularized the rallying slogan "Inquilab Zindabad" (Long Live the Revolution)',
      'Revered as "Shaheed-e-Azam" and depicted wearing a signature trilby hat (Initials: B. S.)'
    ]);

  add('Indira Gandhi', ['Indian', 'World Leaders', 'History'], ['indira priyadarshini gandhi'],
    'India\'s first and only female Prime Minister.', [
      'Female', 'Lived 66 years (1917 – 1984)', '1.60 m (5\'3")', 'Politician & Prime Minister of India', 'Indian (Allahabad, Uttar Pradesh)',
      '1959 – 1984', 'First woman Prime Minister of India, serving 15 years across two spells',
      'Oversaw the Green Revolution, bank nationalization, 1971 war victory, and Pokhran-I nuclear test',
      'Daughter of Jawaharlal Nehru and mother of Rajiv Gandhi',
      'Recognizable by her signature streak of white hair (Initials: I. G.)'
    ]);

  add('A. P. J. Abdul Kalam', ['Indian', 'World Leaders', 'History'], ['abdul kalam', 'apj abdul kalam', 'kalam'],
    'Aerospace scientist and India\'s beloved 11th President known as the "Missile Man."', [
      'Male', 'Lived 83 years (1931 – 2015)', '1.65 m (5\'5")', 'Aerospace Scientist & 11th President', 'Indian (Rameswaram, Tamil Nadu)',
      '1960 – 2015', 'Bharat Ratna recipient who served as 11th President of India (2002–2007)',
      'Key leader at ISRO and DRDO behind SLV-III, Agni, Prithvi missiles, and Pokhran-II',
      'Authored bestselling memoir Wings of Fire and inspired millions of students across India',
      'Affectionately titled the "People\'s President" and "Missile Man of India" (Initials: A. P. J.)'
    ]);

  add('Atal Bihari Vajpayee', ['Indian', 'World Leaders'], ['vajpayee', 'atal bihari'],
    'Three-time Prime Minister of India, gifted poet, and statesman.', [
      'Male', 'Lived 93 years (1924 – 2018)', '1.65 m (5\'5")', 'Politician, Poet & Prime Minister', 'Indian (Gwalior, Madhya Pradesh)',
      '1957 – 2009', 'First non-Congress Indian PM to complete a full 5-year term; Bharat Ratna recipient',
      'Oversaw the 1998 Pokhran-II nuclear tests, Kargil victory, and Golden Quadrilateral highways',
      'First leader to deliver a speech in Hindi at the United Nations General Assembly',
      'Celebrated orator whose birthday (Dec 25) is Good Governance Day (Initials: A. B. V.)'
    ]);

  add('Manmohan Singh', ['Indian', 'World Leaders'], ['dr manmohan singh'],
    'Economist who spearheaded India\'s 1991 economic liberalization and served 10 years as PM.', [
      'Male', 'Lived 92 years (1932 – 2024)', '1.70 m (5\'7")', 'Economist & 13th Prime Minister', 'Indian (Gah, Punjab)',
      '1971 – 2024', 'First Sikh Prime Minister of India (2004–2014) and former RBI Governor',
      'As Finance Minister in 1991, opened India\'s economy to global markets and ended License Raj',
      'Oversaw the RTI Act, MGNREGA, Aadhaar launch, and the U.S.–India civil nuclear deal',
      'Soft-spoken Oxford-educated scholar known for his signature light-blue turban (Initials: M. S.)'
    ]);

  add('Rahul Gandhi', ['Indian', 'World Leaders'], ['rahul'],
    'Indian politician, Member of Parliament, and Leader of the Opposition in the Lok Sabha.', [
      'Male', '56 years old', '1.78 m (5\'10")', 'Politician & Member of Parliament', 'Indian (New Delhi)',
      '2004 – Present', 'Leader of the Opposition in the Lok Sabha and former President of the Indian National Congress',
      'Walked over 4,000 km from Kanyakumari to Kashmir during the Bharat Jodo Yatra',
      'Represents Rae Bareli (and previously Wayanad and Amethi) in Parliament',
      'Son of former PM Rajiv Gandhi and Sonia Gandhi (Initials: R. G.)'
    ]);

  add('Droupadi Murmu', ['Indian', 'World Leaders'], ['draupadi murmu', 'murmu'],
    '15th President of India and the first tribal woman to hold the nation\'s highest office.', [
      'Female', '68 years old', '1.55 m (5\'1")', 'Politician & 15th President of India', 'Indian (Mayurbhanj, Odisha)',
      '1997 – Present', 'First person from India\'s tribal (Santhal) community and youngest person to become President',
      'Served as Governor of Jharkhand (2015–2021) and minister in Odisha',
      'Began her career as an honorary schoolteacher before entering public service',
      'Current President of India residing at Rashtrapati Bhavan (Initials: D. M.)'
    ]);

  add('Chhatrapati Shivaji Maharaj', ['Indian', 'History', 'World Leaders'], ['shivaji', 'shivaji maharaj', 'chhatrapati shivaji'],
    'Visionary warrior king who founded the Maratha Empire and pioneered modern guerrilla warfare.', [
      'Male', 'Lived 50 years (1630 – 1680)', '1.68 m (5\'6", est.)', 'Monarch & Military Strategist', 'Indian (Shivneri Fort, Maharashtra)',
      '1645 – 1680', 'Founded the Maratha Empire and was crowned Chhatrapati at Raigad Fort in 1674',
      'Built a formidable coastal navy (earning the title "Father of the Indian Navy") and hill forts',
      'Mastered Ganimi Kava (guerrilla tactics) and championed progressive civil administration',
      'Mumbai\'s international airport and historic railway terminus bear his name (Initials: C. S. M.)'
    ]);

  add('Rani Lakshmibai', ['Indian', 'History'], ['jhansi ki rani', 'lakshmibai', 'rani of jhansi'],
    'Fearless Queen of Jhansi who became the foremost symbol of India\'s 1857 uprising.', [
      'Female', 'Lived 29 years (1828 – 1858)', '1.60 m (5\'3", est.)', 'Queen & Freedom Fighter', 'Indian (Born in Varanasi; Queen of Jhansi)',
      '1853 – 1858', 'Led the defense of Jhansi during the Indian Rebellion of 1857',
      'Born Manikarnika Tambe; trained in horsemanship, fencing, and shooting from childhood',
      'Famously leaped from Jhansi fort on horseback with her infant son tied to her back',
      'Immortalized in poetry as "Jhansi Ki Rani" (Initials: R. L.)'
    ]);

  add('Emperor Ashoka', ['Indian', 'History', 'World Leaders'], ['ashoka', 'ashoka the great'],
    'Mauryan Emperor who embraced peace and Buddhism after the Battle of Kalinga.', [
      'Male', 'Lived ~72 years (304 BC – 232 BC)', '1.70 m (5\'7", est.)', 'Emperor of the Maurya Dynasty', 'Indian (Pataliputra / Patna, Bihar)',
      '268 BC – 232 BC', 'Ruled nearly the entire Indian subcontinent before renouncing conquest for Dhamma',
      'Carved moral edicts onto stone pillars and rocks across South Asia',
      'Built the Great Stupa at Sanchi and sent Buddhist emissaries across Asia',
      'His Lion Capital is India\'s national emblem and his 24-spoke wheel sits on the Indian flag (Initials: E. A.)'
    ]);

  add('Rabindranath Tagore', ['Indian', 'History'], ['tagore', 'gurudev'],
    'Bengali polymath who became the first non-European to win the Nobel Prize in Literature.', [
      'Male', 'Lived 80 years (1861 – 1941)', '1.85 m (6\'1")', 'Poet, Composer, Painter & Philosopher', 'Indian (Calcutta / Kolkata, Bengal)',
      '1878 – 1941', 'First non-European Nobel laureate (Literature, 1913) for his poetry collection Gitanjali',
      'Wrote the national anthems of two nations: India ("Jana Gana Mana") and Bangladesh ("Amar Sonar Bangla")',
      'Founded Visva-Bharati University at Santiniketan and renounced his British knighthood after 1919',
      'Revered with flowing white beard as "Gurudev" (Initials: R. T.)'
    ]);

  add('Swami Vivekananda', ['Indian', 'History'], ['vivekananda', 'narendranath datta'],
    'Hindu monk who introduced Vedanta and Yoga to the Western world at Chicago in 1893.', [
      'Male', 'Lived 39 years (1863 – 1902)', '1.73 m (5\'8")', 'Monk, Philosopher & Author', 'Indian (Calcutta, Bengal)',
      '1886 – 1902', 'Electrified the 1893 Parliament of the World\'s Religions in Chicago',
      'Chief disciple of Ramakrishna Paramahamsa and founder of the Ramakrishna Mission',
      'His birthday (January 12) is celebrated across India as National Youth Day',
      'Opened his Chicago speech with "Sisters and Brothers of America" (Initials: S. V.)'
    ]);

  add('C. V. Raman', ['Indian', 'History'], ['cv raman', 'chandrasekhara venkata raman', 'raman'],
    'Indian physicist who won the 1930 Nobel Prize in Physics for light scattering.', [
      'Male', 'Lived 82 years (1888 – 1970)', '1.70 m (5\'7")', 'Physicist', 'Indian (Tiruchirappalli, Tamil Nadu; lived in Bengaluru)',
      '1907 – 1970', 'First Asian to win a Nobel Prize in any branch of science (Physics, 1930)',
      'Discovered why the sea appears blue and founded the Raman Research Institute in Bengaluru',
      'National Science Day (February 28) commemorates his groundbreaking 1928 discovery',
      'Discoverer of the "Raman Effect" and Bharat Ratna laureate (Initials: C. V. R.)'
    ]);

  add('Srinivasa Ramanujan', ['Indian', 'History'], ['ramanujan'],
    'Self-taught mathematical prodigy who produced nearly 3,900 astonishing formulas.', [
      'Male', 'Lived 32 years (1887 – 1920)', '1.65 m (5\'5")', 'Mathematician', 'Indian (Erode / Kumbakonam, Tamil Nadu)',
      '1911 – 1920', 'Became one of the youngest Fellows of the Royal Society despite minimal formal training',
      'Collaborated with G. H. Hardy at Cambridge University on number theory and infinite series',
      'His birthday (December 22) is celebrated as India\'s National Mathematics Day',
      'Famous for the taxicab number 1729 and the biopic The Man Who Knew Infinity (Initials: S. R.)'
    ]);

  add('Mother Teresa', ['Indian', 'History'], ['saint teresa', 'teresa'],
    'Nobel Peace Prize-winning nun who founded the Missionaries of Charity in Kolkata.', [
      'Female', 'Lived 87 years (1910 – 1997)', '1.52 m (5\'0")', 'Catholic Nun & Humanitarian', 'Albanian-Indian (Born in Skopje; lived in Kolkata)',
      '1929 – 1997', 'Won the 1979 Nobel Peace Prize and Bharat Ratna; canonized as a Saint in 2016',
      'Founded the Missionaries of Charity serving the destitute across over 130 countries',
      'Instantly recognizable in her white cotton sari bordered with three blue stripes',
      'Devoted her life to serving the poorest of the poor in Calcutta (Initials: M. T.)'
    ]);

  // ==================== INDIAN CINEMA, MUSIC, SPORTS & BUSINESS ====================
  add('Shah Rukh Khan', ['Indian', 'Actors', 'Celebrities'], ['shahrukh khan', 'srk'],
    'Global Indian cinema icon widely known as the "King of Bollywood."', [
      'Male', '61 years old', '1.73 m (5\'8")', 'Actor & Film Producer', 'Indian (New Delhi)',
      '1988 – Present', 'Appeared in over 100 films and won 14 Filmfare Awards',
      'Starred in Dilwale Dulhania Le Jayenge, My Name Is Khan, Pathaan, and Jawan',
      'Co-owns IPL franchise Kolkata Knight Riders and lives at Mannat in Mumbai',
      'Known worldwide as "King Khan" and "SRK" (Initials: S. R. K.)'
    ]);

  add('Amitabh Bachchan', ['Indian', 'Actors'], ['bachchan', 'big b'],
    'Towering five-decade legend of Indian cinema known as "Shahenshah" and "Big B."', [
      'Male', '84 years old', '1.88 m (6\'2")', 'Actor, Producer & TV Host', 'Indian (Allahabad, Uttar Pradesh)',
      '1969 – Present', 'Winner of 4 National Film Awards, Padma Vibhushan, and Dadasaheb Phalke Award',
      'Starred in Sholay, Deewaar, Zanjeer, Piku, and Kalki 2898 AD',
      'Longtime host of Kaun Banega Crorepati with an unmistakable deep baritone voice',
      'Original "Angry Young Man" affectionately known as "Big B" (Initials: A. B.)'
    ]);

  add('Rajinikanth', ['Indian', 'Actors', 'Kannada'], ['thalaivar', 'shivaji rao gaekwad'],
    'Unrivaled South Indian superstar born in Bengaluru who became Tamil cinema\'s "Thalaivar."', [
      'Male', '75 years old', '1.75 m (5\'9")', 'Actor', 'Indian (Born in Bengaluru, Karnataka)',
      '1975 – Present', 'Recipient of Padma Vibhushan and the Dadasaheb Phalke Award',
      'Starred in Baashha, Sivaji, Enthiran (Robot), Jailer, and Kabali',
      'Worked as a BMTC bus conductor in Bengaluru before entering cinema',
      'Revered by millions for his cigarette-flip style and title "Thalaivar" (Initial: R.)'
    ]);

  add('Aamir Khan', ['Indian', 'Actors'], ['aamir'],
    'Acclaimed Indian actor and filmmaker dubbed "Mr. Perfectionist."', [
      'Male', '61 years old', '1.68 m (5\'6")', 'Actor, Director & Producer', 'Indian (Mumbai, Maharashtra)',
      '1984 – Present', 'Starred in the highest-grossing Indian film worldwide (Dangal) and Oscar-nominated Lagaan',
      'Starred in 3 Idiots, Taare Zameen Par, PK, Rang De Basanti, and Dil Chahta Hai',
      'Hosted the impactful social television series Satyamev Jayate',
      'Known across Bollywood for taking years between films as "Mr. Perfectionist" (Initials: A. K.)'
    ]);

  add('Salman Khan', ['Indian', 'Actors'], ['salman', 'bhaijaan'],
    'Box-office powerhouse of Hindi cinema and longtime Bigg Boss host.', [
      'Male', '60 years old', '1.74 m (5\'8.5")', 'Actor, Producer & TV Host', 'Indian (Indore / Mumbai)',
      '1988 – Present', 'Delivered one of Bollywood\'s longest streaks of consecutive ₹100+ crore Eid blockbusters',
      'Starred in Maine Pyar Kiya, Hum Aapke Hain Koun, Bajrangi Bhaijaan, Sultan, and Tiger',
      'Founded the Being Human charity foundation and wears a trademark turquoise bracelet',
      'Affectionately called "Bhaijaan" and "Sallu" by fans (Initials: S. K.)'
    ]);

  add('Kamal Haasan', ['Indian', 'Actors'], ['kamal hasan', 'ulaganayagan'],
    'Versatile Indian actor, dancer, filmmaker, and politician with over 65 years in cinema.', [
      'Male', '72 years old', '1.70 m (5\'7")', 'Actor, Filmmaker & Politician', 'Indian (Paramakudi, Tamil Nadu)',
      '1960 – Present', 'Won 4 National Film Awards; seven of his films were India\'s official Oscar submissions',
      'Starred in Nayakan, Indian, Hey Ram, Vishwaroopam, and Vikram',
      'Played ten distinct roles in a single movie (Dasavathaaram) and founded party Makkal Needhi Maiam',
      'Celebrated across Indian cinema as "Ulaganayagan" (Universal Hero) (Initials: K. H.)'
    ]);

  add('Hrithik Roshan', ['Indian', 'Actors'], ['hrithik', 'duggu'],
    'Indian actor celebrated for extraordinary dance skills and action franchises.', [
      'Male', '52 years old', '1.80 m (5\'11")', 'Actor & Dancer', 'Indian (Mumbai, Maharashtra)',
      '2000 – Present', 'Swept both Best Debut and Best Actor Filmfare Awards for Kaho Naa... Pyaar Hai',
      'Starred in Koi... Mil Gaya, Krrish, Dhoom 2, Zindagi Na Milegi Dobara, and War',
      'Founded fitness brand HRX and famously has an extra thumb on his right hand',
      'Often called Bollywood\'s "Greek God" (Initials: H. R.)'
    ]);

  add('Priyanka Chopra', ['Indian', 'Actors', 'Celebrities'], ['priyanka chopra jonas', 'peecee'],
    'Miss World 2000 winner who achieved stardom in both Bollywood and Hollywood.', [
      'Female', '44 years old', '1.65 m (5\'5")', 'Actress, Producer & Philanthropist', 'Indian (Jamshedpur, Jharkhand)',
      '2000 – Present', 'Won Miss World 2000, a National Film Award (Fashion), and the Padma Shri',
      'Starred in Barfi!, Mary Kom, Bajirao Mastani, Quantico, and Citadel',
      'UNICEF Goodwill Ambassador married to singer Nick Jonas',
      'Global star affectionately nicknamed "PeeCee" and "Desi Girl" (Initials: P. C.)'
    ]);

  add('Prabhas', ['Indian', 'Actors'], ['uppalapati venkata suryanarayana prabhas raju', 'rebel star'],
    'Telugu superstar who ushered in the pan-India blockbuster era with Baahubali.', [
      'Male', '47 years old', '1.88 m (6\'2")', 'Actor', 'Indian (Born in Chennai; Telugu cinema)',
      '2002 – Present', 'First South Indian actor honored with a wax statue at Madame Tussauds Bangkok',
      'Starred in Baahubali 1 & 2, Mirchi, Salaar, and Kalki 2898 AD',
      'Dedicated five full years exclusively to filming S. S. Rajamouli\'s two-part epic',
      'Known to fans as "Rebel Star" and Amarendra Baahubali (Initial: P.)'
    ]);

  add('Allu Arjun', ['Indian', 'Actors'], ['bunny', 'icon star'],
    'Stylish Telugu actor and National Award winner behind the Pushpa phenomenon.', [
      'Male', '44 years old', '1.75 m (5\'9")', 'Actor & Dancer', 'Indian (Born in Chennai; Hyderabad)',
      '2003 – Present', 'First Telugu actor in history to win the National Film Award for Best Actor',
      'Starred in Arya, Race Gurram, Ala Vaikunthapurramuloo, and Pushpa 1 & 2',
      'Renowned as one of Indian cinema\'s finest dancers and nicknamed "Bunny"',
      'Famous for his beard-stroke gesture and "Jhukega Nahi" dialogue (Initials: A. A.)'
    ]);

  add('S. S. Rajamouli', ['Indian', 'Actors'], ['rajamouli', 'ss rajamouli'],
    'Visionary Indian director behind RRR and the Baahubali epics.', [
      'Male', '53 years old', '1.75 m (5\'9")', 'Film Director & Screenwriter', 'Indian (Born in Raichur, Karnataka; Telugu cinema)',
      '2001 – Present', 'Directed RRR, whose song "Naatu Naatu" won India\'s first Original Song Oscar',
      'Directed Magadheera, Eega, Baahubali 1 & 2, and RRR with an undefeated box-office record',
      'Born in Manvi, Raichur district of Karnataka; named to Time\'s 100 Most Influential People',
      'Master storyteller of epic Indian spectacles (Initials: S. S. R.)'
    ]);

  add('A. R. Rahman', ['Indian', 'Celebrities'], ['ar rahman', 'rahman'],
    'Two-time Oscar-winning Indian composer nicknamed the "Mozart of Madras."', [
      'Male', '59 years old', '1.68 m (5\'6")', 'Film Composer, Singer & Producer', 'Indian (Chennai, Tamil Nadu)',
      '1992 – Present', 'Won 2 Academy Awards, 2 Grammys, a BAFTA, and 7 National Film Awards',
      'Composed for Roja, Bombay, Lagaan, Rockstar, Ponniyin Selvan, and Slumdog Millionaire',
      'Composed the global hit "Jai Ho" and the iconic patriotic anthem "Maa Tujhe Salaam"',
      'Hailed around the world as the "Mozart of Madras" (Initials: A. R. R.)'
    ]);

  add('Lata Mangeshkar', ['Indian', 'Celebrities', 'History'], ['lata', 'mangeshkar'],
    'Legendary playback singer whose voice defined Indian cinema for seven decades.', [
      'Female', 'Lived 92 years (1929 – 2022)', '1.57 m (5\'2")', 'Playback Singer', 'Indian (Indore, Madhya Pradesh)',
      '1942 – 2022', 'Bharat Ratna recipient who recorded tens of thousands of songs in over 36 languages',
      'Sang timeless classics like "Lag Jaa Gale", "Ae Mere Watan Ke Logon", and "Tujhe Dekha To"',
      'Older sister of legendary singer Asha Bhosle',
      'Revered across India as the "Nightingale of India" (Initials: L. M.)'
    ]);

  add('Arijit Singh', ['Indian', 'Celebrities'], ['arijit'],
    'Most-followed artist on Spotify globally and the defining voice of modern Hindi film music.', [
      'Male', '39 years old', '1.68 m (5\'6")', 'Playback Singer & Composer', 'Indian (Jiaganj, West Bengal)',
      '2005 – Present', 'Became the most-followed musician in the world on Spotify; won 2 National Film Awards',
      'Sang "Tum Hi Ho", "Channa Mereya", "Kesariya", and "Chaleya"',
      'Rose from reality show Fame Gurukul while keeping a famously humble hometown lifestyle',
      'Soulful voice behind nearly every major modern Bollywood ballad (Initials: A. S.)'
    ]);

  add('Sachin Tendulkar', ['Indian', 'Celebrities'], ['sachin', 'tendulkar', 'master blaster'],
    'Cricket\'s "Master Blaster" and the only batter in history to score 100 international centuries.', [
      'Male', '53 years old', '1.65 m (5\'5")', 'Former Cricketer', 'Indian (Mumbai, Maharashtra)',
      '1989 – 2013', 'First sportsperson to receive the Bharat Ratna; 100 international centuries & 34,357 runs',
      'Won the 2011 Cricket World Cup and scored the first-ever men\'s ODI double century',
      'Debuted for India at age 16 and played a record 200 Test matches wearing No. 10',
      'Worshipped by cricket fans as the "God of Cricket" (Initials: S. T.)'
    ]);

  add('Virat Kohli', ['Indian', 'Celebrities'], ['kohli', 'king kohli', 'cheeku'],
    'Modern cricket icon, former India captain, and record holder for most ODI centuries.', [
      'Male', '38 years old', '1.75 m (5\'9")', 'International Cricketer', 'Indian (New Delhi)',
      '2008 – Present', 'First batter to score 50+ ODI centuries; ICC Male Cricketer of the Decade (2010s)',
      'Won 2011 ODI World Cup, 2013 Champions Trophy, 2024 T20 World Cup, and plays for RCB',
      'One of the world\'s most-followed athletes on Instagram; married actress Anushka Sharma',
      'Wears No. 18 and celebrated worldwide as "King Kohli" (Initials: V. K.)'
    ]);

  add('MS Dhoni', ['Indian', 'Celebrities'], ['mahendra singh dhoni', 'dhoni', 'msd', 'captain cool', 'thala'],
    'Only cricket captain in history to win all three major ICC white-ball trophies.', [
      'Male', '45 years old', '1.78 m (5\'10")', 'Cricketer & Former India Captain', 'Indian (Ranchi, Jharkhand)',
      '2004 – Present', 'Captained India to 2007 T20 World Cup, 2011 ODI World Cup, and 2013 Champions Trophy',
      'Led Chennai Super Kings to 5 IPL titles and finished the 2011 World Cup with an iconic six',
      'Worked as a railway ticket collector in Kharagpur before international cricket',
      'Wears No. 7 — famed for his helicopter shot as "Captain Cool" and "Thala" (Initials: M. S. D.)'
    ]);

  add('Rohit Sharma', ['Indian', 'Celebrities'], ['rohit', 'hitman'],
    'Explosive Indian captain and the only player to hit three ODI double centuries.', [
      'Male', '39 years old', '1.73 m (5\'8")', 'International Cricketer', 'Indian (Nagpur / Mumbai)',
      '2007 – Present', 'Only cricketer with 3 ODI double hundreds (including world-record 264) & 2024 T20 WC-winning captain',
      'Led Mumbai Indians to five IPL championships and holds the record for most international sixes',
      'Scored an unprecedented five centuries in a single 2019 ODI World Cup',
      'Wears No. 45 and nicknamed "Hitman" (Initials: R. S.)'
    ]);

  add('Kapil Dev', ['Indian', 'Celebrities'], ['kapil'],
    'Legendary all-rounder who captained India to its historic first Cricket World Cup in 1983.', [
      'Male', '67 years old', '1.83 m (6\'0")', 'Former Cricketer & Captain', 'Indian (Chandigarh, Punjab)',
      '1978 – 1994', 'Captained underdog India to victory at the 1983 Prudential World Cup at Lord\'s',
      'Only player in Test history with both 5,000+ runs and 400+ wickets',
      'Hit an unforgettable 175 not out against Zimbabwe and never missed a Test through injury',
      'Famed for his outswinger and nicknamed "The Haryana Hurricane" (Initials: K. D.)'
    ]);

  add('Jasprit Bumrah', ['Indian', 'Celebrities'], ['bumrah', 'boom boom'],
    'India\'s premier fast bowler renowned for lethal yorkers and an unorthodox slingy action.', [
      'Male', '32 years old', '1.78 m (5\'10")', 'International Cricketer', 'Indian (Ahmedabad, Gujarat)',
      '2013 – Present', 'Player of the Tournament in India\'s unbeaten 2024 T20 World Cup triumph',
      'First Asian fast bowler to take five-wicket hauls in South Africa, England, Australia, and West Indies',
      'Spearheads Mumbai Indians in the IPL and reached ICC No. 1 across all three formats',
      'Deadly death-overs pace ace nicknamed "Boom Boom" (Initials: J. B.)'
    ]);

  add('Neeraj Chopra', ['Indian', 'Celebrities'], ['neeraj'],
    'Indian javelin star who won India\'s first-ever Olympic track-and-field gold medal.', [
      'Male', '28 years old', '1.82 m (6\'0")', 'Olympic Javelin Thrower', 'Indian (Khandra, Panipat, Haryana)',
      '2016 – Present', 'Won Olympic gold in Tokyo 2020, Olympic silver in Paris 2024, and 2023 World Championship gold',
      'Also won Asian Games, Commonwealth Games, and Diamond League titles',
      'Serves as a Subedar Major in the Indian Army',
      'India\'s "Golden Boy" of javelin throw (Initials: N. C.)'
    ]);

  add('P. V. Sindhu', ['Indian', 'Celebrities'], ['pv sindhu', 'sindhu', 'pusarla venkata sindhu'],
    'First Indian woman to win two Olympic medals and a Badminton World Champion.', [
      'Female', '31 years old', '1.79 m (5\'10.5")', 'Professional Badminton Player', 'Indian (Hyderabad, Telangana)',
      '2009 – Present', 'Won Olympic silver (Rio 2016), Olympic bronze (Tokyo 2020), and 2019 World Championship gold',
      'First Indian to become Badminton World Champion; awarded Padma Bhushan',
      'Trained under Pullela Gopichand and won five total World Championship medals',
      'Towering badminton icon from Hyderabad (Initials: P. V. S.)'
    ]);

  add('Viswanathan Anand', ['Indian', 'Celebrities'], ['vishy anand', 'anand', 'vishy'],
    'India\'s first chess Grandmaster and five-time World Chess Champion.', [
      'Male', '56 years old', '1.75 m (5\'9")', 'Chess Grandmaster', 'Indian (Mayiladuthurai / Chennai, Tamil Nadu)',
      '1984 – Present', '5-time World Chess Champion and first recipient of the Khel Ratna Award',
      'Sparked India\'s chess boom mentoring young stars like Gukesh, Praggnanandhaa, and Arjun',
      'Also won two World Rapid Chess Championships and serves as FIDE Deputy President',
      'Nicknamed the "Lightning Kid" and "Tiger of Madras" (Initials: V. A.)'
    ]);

  add('Sunil Chhetri', ['Indian', 'Footballers'], ['chhetri', 'captain fantastic'],
    'India\'s all-time top football goalscorer and one of international football\'s highest scorers.', [
      'Male', '42 years old', '1.70 m (5\'7")', 'Professional Footballer', 'Indian (Secunderabad / Bengaluru)',
      '2002 – Present', 'Scored 94 international goals for India — behind only Ronaldo, Messi, and Ali Daei',
      'Seven-time AIFF Player of the Year and longtime captain of Bengaluru FC',
      'Awarded the Major Dhyan Chand Khel Ratna — the first footballer ever to receive it',
      'Beloved Indian football icon called "Captain Fantastic" (Initials: S. C.)'
    ]);

  add('Mukesh Ambani', ['Indian', 'Billionaires'], ['ambani'],
    'Indian industrialist leading Reliance Industries and telecom pioneer Jio.', [
      'Male', '69 years old', '1.69 m (5\'6.5")', 'Industrialist & Business Magnate', 'Indian (Raised in Mumbai)',
      '1981 – Present', 'Asia\'s wealthiest billionaire for much of the past decade',
      'Chairman and managing director of Reliance Industries and founder of Jio',
      'Lives in Antilia, a 27-story Mumbai residence, and owns IPL team Mumbai Indians',
      'Transformed Indian mobile internet with Reliance Jio (Initials: M. A.)'
    ]);

  add('Ratan Tata', ['Indian', 'Billionaires', 'History'], ['tata', 'ratan naval tata'],
    'Beloved Indian industrialist and philanthropist who took the Tata Group global.', [
      'Male', 'Lived 86 years (1937 – 2024)', '1.75 m (5\'9")', 'Industrialist & Philanthropist', 'Indian (Bombay / Mumbai)',
      '1962 – 2024', 'Chairman of Tata Sons for 21 years; awarded Padma Vibhushan',
      'Oversaw acquisitions of Jaguar Land Rover, Tetley, and Corus, and launched the Tata Nano',
      'Over 65% of Tata Sons profits flow into charitable Tata Trusts; famous for his love of dogs',
      'Revered symbol of ethical Indian business leadership (Initials: R. T.)'
    ]);

  add('Gautam Adani', ['Indian', 'Billionaires'], ['adani'],
    'Self-made Indian infrastructure billionaire leading the Adani Group.', [
      'Male', '64 years old', '1.68 m (5\'6")', 'Industrialist & Business Magnate', 'Indian (Ahmedabad, Gujarat)',
      '1988 – Present', 'Built India\'s largest private port operator (Mundra) and green-energy conglomerate',
      'Chairman of Adani Group spanning ports, airports, power, cement, and renewables',
      'Started as a teenage diamond sorter in Mumbai before founding his trading firm',
      'Gujarat-born infrastructure tycoon who briefly ranked #2 richest globally (Initials: G. A.)'
    ]);

  // ==================== KANNADA SECTION (also tagged Indian!) ====================
  add('Dr. Rajkumar', ['Kannada', 'Indian', 'Actors'], ['rajkumar', 'anna', 'annavru', 'mutturaj'],
    'Iconic matinee idol of Kannada cinema, singer, and cultural legend of Karnataka.', [
      'Male', 'Lived 77 years (1929 – 2006)', '1.74 m (5\'8.5")', 'Actor & Playback Singer', 'Indian — Kannadiga (Gajanur, Mysore State)',
      '1954 – 2006', 'Won Dadasaheb Phalke Award, Padma Bhushan, Karnataka Ratna, and National Award for Best Singer',
      'Starred in over 200 Kannada films including Bangarada Manushya, Mayura, and Kasturi Nivasa',
      'Led the historic Gokak agitation for the primacy of the Kannada language',
      'Born Singanalluru Puttaswamaiah Muthuraj; lovingly called "Annavru" and "Nata Sarvabhouma" (Initials: D. R.)'
    ]);

  add('Puneeth Rajkumar', ['Kannada', 'Indian', 'Actors'], ['puneeth', 'appu', 'power star'],
    'Beloved Kannada actor, singer, and philanthropist remembered forever as "Appu."', [
      'Male', 'Lived 46 years (1975 – 2021)', '1.73 m (5\'8")', 'Actor, Singer & Philanthropist', 'Indian — Kannadiga (Bengaluru, Karnataka)',
      '1976 – 2021', 'Won a National Award as a child actor (Bettada Hoovu) and posthumously awarded Karnataka Ratna',
      'Starred in Appu, Milana, Jackie, Raajakumara, and wildlife documentary Gandhada Gudi',
      'Hosted Kannadada Kotyadhipati and quietly funded free schools, orphanages, and eye donations',
      'Youngest son of Dr. Rajkumar, cherished as "Appu" and "Power Star" (Initials: P. R.)'
    ]);

  add('Vishnuvardhan', ['Kannada', 'Indian', 'Actors'], ['sahasa simha', 'sampath kumar'],
    'Charismatic Kannada superstar who starred in over 220 films across five languages.', [
      'Male', 'Lived 59 years (1950 – 2009)', '1.75 m (5\'9")', 'Actor & Singer', 'Indian — Kannadiga (Mysuru, Karnataka)',
      '1972 – 2009', 'Winner of 7 Karnataka State Film Awards; starred in over 200 Kannada movies',
      'Broke out in Naagarahaavu (as Ramachari) and starred in Bandhana, Yajamana, and Apthamitra',
      'Born Sampath Kumar and known for his signature silver kada bracelet',
      'Revered by fans as "Sahasa Simha" (The Lion of Adventure) (Initial: V.)'
    ]);

  add('Yash', ['Kannada', 'Indian', 'Actors'], ['naveen kumar gowda', 'rocking star', 'rocky bhai'],
    'Kannada superstar who catapulted Sandalwood onto the global map with K.G.F.', [
      'Male', '40 years old', '1.80 m (5\'11")', 'Actor & Producer', 'Indian — Kannadiga (Boovanahalli, Hassan, Karnataka)',
      '2004 – Present', 'Led K.G.F: Chapter 1 & 2, the highest-grossing Kannada film franchise in history',
      'Starred in Googly, Mr. and Mrs. Ramachari, Masterpiece, K.G.F, and Toxic',
      'Born Naveen Kumar Gowda; started in television serials like Nanda Gokula and theatre',
      'Known worldwide as "Rocking Star" and "Rocky Bhai" (Initial: Y.)'
    ]);

  add('Rishab Shetty', ['Kannada', 'Indian', 'Actors'], ['rishab', 'prashant shetty'],
    'National Award-winning Kannada actor and filmmaker behind the global phenomenon Kantara.', [
      'Male', '43 years old', '1.73 m (5\'8")', 'Actor, Film Director & Writer', 'Indian — Kannadiga (Kundapura, Udupi, Karnataka)',
      '2012 – Present', 'Won National Film Award for Best Actor (Kantara) and Best Children\'s Film (Sarkari Hi. Pra. Shaale)',
      'Directed Kirik Party and wrote, directed, and starred in Kantara celebrating coastal Tulu Nadu folklore',
      'Sold water bottles and worked odd jobs before becoming one of India\'s biggest filmmakers',
      'Brought Bhoota Kola and "Woooaaa!" to global cinemas (Initials: R. S.)'
    ]);

  add('Rakshit Shetty', ['Kannada', 'Indian', 'Actors'], ['rakshit', 'simple star'],
    'Creative Kannada actor, writer, and producer spearheading new-wave Sandalwood cinema.', [
      'Male', '43 years old', '1.78 m (5\'10")', 'Actor, Filmmaker & Producer', 'Indian — Kannadiga (Udupi, Karnataka)',
      '2010 – Present', 'Won a National Film Award as producer for 777 Charlie',
      'Starred in Simple Agi Ondh Love Story, Ulidavaru Kandanthe, Kirik Party, and Sapta Saagaradaache Ello',
      'Founded Paramvah Studios and known as part of the "Shetty Trio" from coastal Karnataka',
      'Beloved by fans as "Simple Star" (Initials: R. S.)'
    ]);

  add('Sudeep', ['Kannada', 'Indian', 'Actors'], ['kichcha sudeep', 'sudeepa', 'kichcha'],
    'Versatile Kannada star, director, cricketer, and longtime Bigg Boss Kannada host.', [
      'Male', '53 years old', '1.88 m (6\'2")', 'Actor, Director & TV Host', 'Indian — Kannadiga (Shivamogga, Karnataka)',
      '1996 – Present', 'Won 4 Filmfare Awards South and acclaimed across Kannada, Telugu (Eega), and Hindi cinema',
      'Starred in Huccha, Kempe Gowda, Eega, Vikrant Rona, and Max',
      'Captains the Karnataka Bulldozers in Celebrity Cricket League and hosted 11 seasons of Bigg Boss Kannada',
      'Tall, baritone-voiced star celebrated as "Kichcha" and "Abhinaya Chakravarthy" (Initial: S.)'
    ]);

  add('Upendra', ['Kannada', 'Indian', 'Actors'], ['uppi', 'real star', 'upendra rao'],
    'Avant-garde Kannada actor, director, and political founder famed for mind-bending films.', [
      'Male', '58 years old', '1.75 m (5\'9")', 'Actor, Director, Writer & Politician', 'Indian — Kannadiga (Kundapura / Bengaluru)',
      '1989 – Present', 'Revolutionized Indian gangster and psychological cinema with Om, A, and Upendra',
      'Starred in Shhh!, Super, Uppi 2, Kabzaa, and UI',
      'Founded the citizen-focused political party Uttama Prajaakeeya Party (UPP)',
      'Idiosyncratic genius called "Real Star" and "Uppi" (Initial: U.)'
    ]);

  add('Shiva Rajkumar', ['Kannada', 'Indian', 'Actors'], ['shivanna', 'shivarajkumar', 'hat-trick hero'],
    'Enduring Kannada star with over 125 films and eldest son of Dr. Rajkumar.', [
      'Male', '64 years old', '1.73 m (5\'8")', 'Actor & Producer', 'Indian — Kannadiga (Chennai / Bengaluru)',
      '1986 – Present', 'Delivered three consecutive blockbuster debuts (Anand, Ratha Sapthami, Mana Mecchida Hudugi)',
      'Starred in Om, Jogi, Mufti, Tagaru, Bhairathi Ranagal, and Jailer cameo',
      'Studied chemistry in Chennai before becoming one of Kannada cinema\'s most prolific heroes',
      'Known affectionately as "Shivanna" and "Hat-trick Hero" (Initials: S. R.)'
    ]);

  add('Shankar Nag', ['Kannada', 'Indian', 'Actors'], ['shankar nagarkatte', 'auto raja'],
    'Visionary Kannada actor-director behind Malgudi Days and early dreams of Bengaluru Metro.', [
      'Male', 'Lived 35 years (1954 – 1990)', '1.73 m (5\'8")', 'Actor, Director & Theatre Pioneer', 'Indian — Kannadiga (Honnavar, Uttara Kannada)',
      '1978 – 1990', 'Won Silver Peacock for Best Actor (Ondanondu Kaladalli) at IFFI on his debut',
      'Directed the beloved TV classic Malgudi Days and starred in Auto Raja and Geetha',
      'Co-founded Ranga Shankara theatre vision and proposed a metro rail system for Bengaluru in the 1980s',
      'Forever celebrated on thousands of Bengaluru autos as "Auto Raja" (Initials: S. N.)'
    ]);

  add('Anant Nag', ['Kannada', 'Indian', 'Actors'], ['ananth nag'],
    'Celebrated Kannada character actor, Padma Bhushan honoree, and former Karnataka minister.', [
      'Male', '78 years old', '1.75 m (5\'9")', 'Actor & Former Politician', 'Indian — Kannadiga (Honnavar / Shirali, Karnataka)',
      '1973 – Present', 'Awarded the Padma Bhushan (2025) and starred in over 300 films across five decades',
      'Starred in Ganeshana Maduve, Beladingala Baale, Mungaru Male, Godhi Banna Sadharana Mykattu, and K.G.F',
      'Older brother of Shankar Nag and also starred in Shyam Benegal classics like Ankur and Nishant',
      'Effortless comic and dramatic master of Kannada cinema (Initials: A. N.)'
    ]);

  add('Darshan', ['Kannada', 'Indian', 'Actors'], ['darshan thoogudeepa', 'challenging star', 'dboss'],
    'Mass-appeal Kannada actor known for commercial action hits and historical dramas.', [
      'Male', '49 years old', '1.89 m (6\'2.5")', 'Actor & Producer', 'Indian — Kannadiga (Ponnampet / Mysuru, Karnataka)',
      '1997 – Present', 'Delivered major Kannada box-office hits across two decades starting with Majestic',
      'Starred in Kariya, Krantiveera Sangolli Rayanna, Yajamana, Roberrt, and Kaatera',
      'Son of veteran Kannada villain actor Thoogudeepa Srinivas and avid wildlife photographer',
      'Tall action star dubbed "Challenging Star" (Initial: D.)'
    ]);

  add('Ambareesh', ['Kannada', 'Indian', 'Actors', 'World Leaders'], ['rebel star ambareesh', 'mandyaada gandu'],
    'Beloved Kannada film star and three-term Member of Parliament from Mandya.', [
      'Male', 'Lived 66 years (1952 – 2018)', '1.78 m (5\'10")', 'Actor & Politician', 'Indian — Kannadiga (Doddarasinakere, Mandya)',
      '1972 – 2018', 'Acted in over 200 films and served as Union Minister and Karnataka Housing Minister',
      'Debuted as Jaleela in Naagarahaavu and starred in Ranganayaki, Antha, and Ambi Ning Vayassaytho',
      'Married acclaimed actress and MP Sumalatha',
      'Fondly known across Karnataka as "Rebel Star" and "Mandyada Gandu" (Initial: A.)'
    ]);

  add('Ravichandran', ['Kannada', 'Indian', 'Actors'], ['v ravichandran', 'crazy star'],
    'Flamboyant Kannada actor, director, and composer who redefined grand musical cinema.', [
      'Male', '65 years old', '1.75 m (5\'9")', 'Actor, Director & Composer', 'Indian — Kannadiga (Bengaluru, Karnataka)',
      '1982 – Present', 'Directed, produced, and starred in the musical mega-hit Premaloka (1987)',
      'Starred in Ranadheera, Ramachari, Sipayi, and Drishya',
      'Longtime collaborator with lyricist-composer Hamsalekha under Eshwari Productions',
      'Showman of Sandalwood known as "Crazy Star" (Initial: R.)'
    ]);

  add('Ramesh Aravind', ['Kannada', 'Indian', 'Actors'], ['ramesh'],
    'Beloved Kannada and Tamil actor, director, motivational speaker, and Weekend with Ramesh host.', [
      'Male', '62 years old', '1.73 m (5\'8")', 'Actor, Director & TV Host', 'Indian — Kannadiga (Kumbakonam / Bengaluru)',
      '1986 – Present', 'Won multiple Karnataka State Film Awards for America America, Hoomale, and Amrutha Varshini',
      'Directed Kamal Haasan in Uttama Villain and Rama Shama Bhama',
      'Mechanical engineer from UVCE Bengaluru who hosted the hit chat show Weekend with Ramesh',
      'Known for warmth, wit, and his "Thyagaraja" romantic roles (Initials: R. A.)'
    ]);

  add('Ganesh', ['Kannada', 'Indian', 'Actors'], ['golden star ganesh'],
    'Kannada actor who rose from Comedy Time TV host to Mungaru Male record-breaker.', [
      'Male', '46 years old', '1.72 m (5\'7.5")', 'Actor & TV Presenter', 'Indian — Kannadiga (Adakamaranahalli, Nelamangala)',
      '2002 – Present', 'Starred in Mungaru Male (2006), the first Kannada film to cross ₹50 crore and run 1 year in multiplexes',
      'Starred in Cheluvina Chittara, Gaalipata, Maleyali Jotheyali, and Krishnam Pranaya Sakhi',
      'Became a household name hosting the Udaya TV show Comedy Time',
      'Affectionately titled "Golden Star" (Initial: G.)'
    ]);

  add('Prakash Raj', ['Kannada', 'Indian', 'Actors'], ['prakash rai'],
    'Five-time National Award-winning powerhouse actor from Bengaluru spanning five film industries.', [
      'Male', '61 years old', '1.78 m (5\'10")', 'Actor, Director & Producer', 'Indian — Kannadiga (Bengaluru, Karnataka)',
      '1988 – Present', 'Won 5 National Film Awards across Tamil, Telugu, Kannada, and Hindi cinema',
      'Starred in Iruvar, Kanchivaram, Singham, Pokiri, Bommarillu, and K.G.F: Chapter 2',
      'Began on Kannada theatre stages and Doordarshan serials before pan-Indian acclaim',
      'Born Prakash Rai; master of both terrifying villains and tender fathers (Initials: P. R.)'
    ]);

  add('Rashmika Mandanna', ['Kannada', 'Indian', 'Actors'], ['rashmika'],
    'Kodagu-born actress who debuted in Kirik Party before becoming a pan-Indian blockbuster star.', [
      'Female', '30 years old', '1.61 m (5\'3.5")', 'Actress', 'Indian — Kodava / Kannadiga (Virajpet, Kodagu, Karnataka)',
      '2016 – Present', 'Starred in multiple ₹1,000+ crore Indian blockbusters across languages',
      'Debuted in Kannada hit Kirik Party before Geetha Govindam, Pushpa 1 & 2, Animal, and Chhaava',
      'Studied psychology, journalism, and English literature at M. S. Ramaiah College, Bengaluru',
      'Played Saanvi in Kirik Party and Srivalli in Pushpa (Initials: R. M.)'
    ]);

  add('Deepika Padukone', ['Kannada', 'Indian', 'Actors', 'Celebrities'], ['deepika'],
    'Bengaluru-raised global Indian superstar and mental health advocate.', [
      'Female', '40 years old', '1.74 m (5\'8.5")', 'Actress & Producer', 'Indian — Kannadiga / Konkani (Raised in Bengaluru)',
      '2006 – Present', 'Named to Time\'s 100 Most Influential People and debuted in Kannada cinema (Aishwarya)',
      'Starred in Om Shanti Om, Chennai Express, Piku, Padmaavat, Pathaan, and Kalki 2898 AD',
      'Daughter of badminton legend Prakash Padukone; founded Live Love Laugh Foundation',
      'Unveiled the FIFA World Cup trophy in Qatar 2022 (Initials: D. P.)'
    ]);

  add('Aishwarya Rai', ['Kannada', 'Indian', 'Actors', 'Celebrities'], ['aishwarya rai bachchan', 'aishwarya'],
    'Mangaluru-born Miss World 1994 and celebrated international cinema icon.', [
      'Female', '53 years old', '1.70 m (5\'7")', 'Actress & Former Miss World', 'Indian — Tuluva / Karnataka (Mangaluru)',
      '1994 – Present', 'Crowned Miss World 1994, awarded Padma Shri, and longtime Cannes Film Festival regular',
      'Starred in Iruvar, Hum Dil De Chuke Sanam, Devdas, Jodhaa Akbar, and Ponniyin Selvan',
      'Born into a Tulu-speaking Bunt family in Mangaluru before studying architecture',
      'Globally admired green-eyed Indian cinema icon married to Abhishek Bachchan (Initials: A. R.)'
    ]);

  add('Prashanth Neel', ['Kannada', 'Indian', 'Actors'], ['neel'],
    'Kannada filmmaker who crafted the dark, high-octane worlds of Ugramm, K.G.F, and Salaar.', [
      'Male', '46 years old', '1.80 m (5\'11")', 'Film Director & Screenwriter', 'Indian — Karnataka (Hassan / Bengaluru)',
      '2014 – Present', 'Directed K.G.F: Chapter 2, which grossed over ₹1,200 crore globally',
      'Debuted with Kannada cult action thriller Ugramm before K.G.F and Salaar',
      'Signature style features coal-black cinematography, pounding scores, and mythic mother-son drama',
      'Architect of the "Neelverse" in modern Indian action cinema (Initials: P. N.)'
    ]);

  add('Sir M. Visvesvaraya', ['Kannada', 'Indian', 'History'], ['visvesvaraya', 'mokshagundam visvesvaraya', 'sir mv'],
    'Legendary civil engineer, Bharat Ratna recipient, and Diwan of Mysore whose birthday is Engineer\'s Day.', [
      'Male', 'Lived 100 years (1861 – 1962)', '1.68 m (5\'6")', 'Civil Engineer & Statesman', 'Indian — Kannadiga (Muddenahalli, Chikkaballapur)',
      '1884 – 1962', 'Awarded Bharat Ratna (1955); September 15 is celebrated across India as Engineer\'s Day',
      'Chief engineer behind the Krishna Raja Sagara (KRS) Dam, Mysuru Soap Factory, and State Bank of Mysore',
      'Served as Diwan of Mysore (1912–1918) and patented automatic sluice gates',
      'Always impeccably dressed in a Mysore Peta and suit — revered as "Sir MV" (Initials: M. V.)'
    ]);

  add('Kempegowda', ['Kannada', 'Indian', 'History', 'World Leaders'], ['nada prabhu kempegowda', 'kempe gowda'],
    '16th-century chieftain under the Vijayanagara Empire who founded the city of Bengaluru.', [
      'Male', 'Lived ~59 years (1510 – 1569)', '1.73 m (5\'8", est.)', 'Feudatory Ruler & City Founder', 'Indian — Kannadiga (Yelahanka, Karnataka)',
      '1513 – 1569', 'Founded Bengaluru in 1537 with a mud fort, planned petes (markets), and interconnected lakes',
      'Built iconic lakes like Kempambudhi and temples including Bull Temple and Gavi Gangadhareshwara',
      'Bengaluru\'s international airport and central bus/metro hub (Majestic) are named after him',
      'Honored across Karnataka as "Nadaprabhu" (Initial: K.)'
    ]);

  add('Kittur Rani Chennamma', ['Kannada', 'Indian', 'History'], ['rani chennamma', 'kittur chennamma', 'chennamma'],
    'Fearless Queen of Kittur who led an armed rebellion against the British in 1824.', [
      'Female', 'Lived 50 years (1778 – 1829)', '1.62 m (5\'4", est.)', 'Queen & Freedom Fighter', 'Indian — Kannadiga (Kakati, Belagavi, Karnataka)',
      '1824 – 1829', 'One of the earliest Indian rulers to fight British East India Company rule — 33 years before 1857',
      'Defeated British forces in the first Battle of Kittur alongside loyal warrior Sangolli Rayanna',
      'Honored with a statue inside the Indian Parliament complex in New Delhi',
      'Remembered every October during Kittur Utsava (Initials: K. R. C.)'
    ]);

  add('Basavanna', ['Kannada', 'Indian', 'History'], ['basaveshwara', 'jagajyothi basaveshwara'],
    '12th-century Kannada philosopher, statesman, and poet who pioneered social equality and Vachana literature.', [
      'Male', 'Lived ~65 years (1131 – 1196)', '1.70 m (5\'7", est.)', 'Philosopher, Poet & Social Reformer', 'Indian — Kannadiga (Basavana Bagewadi, Vijayapura)',
      '12th Century', 'Founded the Anubhava Mantapa — hailed as one of history\'s earliest democratic parliaments',
      'Spread social equality and rejected caste and gender discrimination through Kannada Vachanas',
      'Served as chief minister under King Bijjala II at Kalyana and founded the Lingayat tradition',
      'Taught "Kayakave Kailasa" (Work is Worship) — honored as "Jagajyothi" (Initial: B.)'
    ]);

  add('Kuvempu', ['Kannada', 'Indian', 'History'], ['kuppali venkatappa puttappa', 'puttappa'],
    'First Kannada writer to win the Jnanpith Award and author of Karnataka\'s state anthem.', [
      'Male', 'Lived 89 years (1904 – 1994)', '1.73 m (5\'8")', 'Poet, Novelist & Playwright', 'Indian — Kannadiga (Kuppali, Shivamogga)',
      '1922 – 1994', 'First Kannadiga to win the Jnanpith Award (Sri Ramayana Darshanam) and Karnataka Ratna',
      'Wrote Karnataka\'s state anthem "Jaya Bharata Jananiya Tanujate" and Malegalalli Madumagalu',
      'Served as Vice-Chancellor of University of Mysore and preached "Vishwa Manava" (Universal Human)',
      'Revered across Karnataka as "Rashtrakavi" (Initial: K.)'
    ]);

  add('Girish Karnad', ['Kannada', 'Indian', 'Actors', 'History'], ['karnad'],
    'Rhodes Scholar, Jnanpith-winning Kannada playwright, actor, and cultural polymath.', [
      'Male', 'Lived 81 years (1938 – 2019)', '1.78 m (5\'10")', 'Playwright, Actor & Film Director', 'Indian — Kannadiga (Matheran / Dharwad, Karnataka)',
      '1961 – 2019', 'Won the Jnanpith Award (1998), Padma Bhushan, and 10 National Film Awards',
      'Wrote landmark Kannada plays Yayati, Tughlaq, Hayavadana, and Nagamandala',
      'Played Swami\'s father in Malgudi Days and acted in Samskara, Iqbal, and Ek Tha Tiger',
      'Former director of FTII and Chairman of Sangeet Natak Akademi (Initials: G. K.)'
    ]);

  add('Rahul Dravid', ['Kannada', 'Indian', 'Celebrities'], ['dravid', 'the wall', 'jammy'],
    'Bengaluru cricket legend, former India captain, and 2024 T20 World Cup-winning head coach.', [
      'Male', '53 years old', '1.80 m (5\'11")', 'Former Cricketer & Coach', 'Indian — Kannadiga / Marathi (Raised in Bengaluru)',
      '1996 – Present', 'Scored over 24,000 international runs, took a record 210 Test catches, and coached India to 2024 T20 WC glory',
      'Faced a world-record 31,258 deliveries in Test cricket and starred in the 2001 Eden Gardens epic',
      'Coached India U-19 to World Cup glory before heading the NCA in Bengaluru',
      'Celebrated worldwide for his impenetrable defense as "The Wall" and "Indiranagar ka Gunda" (Initials: R. D.)'
    ]);

  add('Anil Kumble', ['Kannada', 'Indian', 'Celebrities'], ['kumble', 'jumbo'],
    'Bengaluru leg-spin legend, India\'s highest wicket-taker, and one of only three bowlers to take all 10 wickets in a Test innings.', [
      'Male', '56 years old', '1.85 m (6\'1")', 'Former Cricketer & Coach', 'Indian — Kannadiga (Bengaluru, Karnataka)',
      '1990 – 2008', 'Took 619 Test wickets (India\'s record) and a historic 10/74 against Pakistan in Delhi (1999)',
      'Famously bowled 14 overs with a bandaged broken jaw against the West Indies in 2002',
      'Mechanical engineer from RVCE Bengaluru who captained India and coached the national side',
      'Beloved Bengaluru icon nicknamed "Jumbo" (Initials: A. K.)'
    ]);

  add('Prakash Padukone', ['Kannada', 'Indian', 'Celebrities'], ['padukone'],
    'Bengaluru badminton trailblazer who became the first Indian to win the All England Open.', [
      'Male', '71 years old', '1.78 m (5\'10")', 'Former Badminton Player & Coach', 'Indian — Kannadiga / Konkani (Bengaluru, Karnataka)',
      '1971 – 1991', 'Reached World No. 1 in 1980 and became the first Indian to win the All England Championship',
      'Won 9 consecutive Indian National Badminton titles and 1978 Commonwealth Games gold',
      'Co-founded Olympic Gold Quest and mentored Lakshya Sen and other top Indian shuttlers',
      'Father of actress Deepika Padukone (Initials: P. P.)'
    ]);

  add('N. R. Narayana Murthy', ['Kannada', 'Indian', 'Billionaires'], ['narayana murthy', 'nrn', 'murthy'],
    'Co-founder of Infosys who helped transform Bengaluru into India\'s Silicon Valley.', [
      'Male', '80 years old', '1.63 m (5\'4")', 'IT Pioneer & Billionaire', 'Indian — Kannadiga (Shidlaghatta, Mysuru / Bengaluru)',
      '1981 – Present', 'Co-founded Infosys in 1981 with ₹10,000 borrowed from his wife; awarded Padma Vibhushan',
      'Pioneered India\'s global software outsourcing model and listed Infosys on NASDAQ in 1999',
      'Married author-philanthropist Sudha Murty; father-in-law of former UK PM Rishi Sunak',
      'Often called the "Father of the Indian IT Sector" (Initials: N. R. N.)'
    ]);

  add('Sudha Murty', ['Kannada', 'Indian', 'Billionaires', 'World Leaders'], ['sudha murthy'],
    'Author, philanthropist, Member of Parliament, and first female engineer at TELCO.', [
      'Female', '76 years old', '1.58 m (5\'2")', 'Engineer, Author, Philanthropist & MP', 'Indian — Kannadiga (Shiggaon, Haveri, Karnataka)',
      '1974 – Present', 'Padma Bhushan awardee, Rajya Sabha MP, and former Chairperson of Infosys Foundation',
      'Wrote a postcard to J. R. D. Tata protesting a "men only" job ad to become TELCO\'s first woman engineer',
      'Authored beloved Kannada and English books including Wise and Otherwise and Dollar Bahu',
      'Wife of Narayana Murthy known for simple sarees and warm storytelling (Initials: S. M.)'
    ]);

  add('Kiran Mazumdar-Shaw', ['Kannada', 'Indian', 'Billionaires'], ['kiran mazumdar', 'mazumdar shaw'],
    'Bengaluru biotech billionaire who founded Biocon from a garage with ₹10,000.', [
      'Female', '73 years old', '1.63 m (5\'4")', 'Biotech Entrepreneur & Billionaire', 'Indian — Karnataka (Bengaluru)',
      '1978 – Present', 'India\'s first self-made female billionaire in biotechnology; Padma Bhushan recipient',
      'Founded Biocon Limited in 1978, making affordable insulin and biosimilars worldwide',
      'Studied brewing in Australia before pivoting to industrial enzymes and biopharmaceuticals',
      'Leading civic voice of Bengaluru and EY World Entrepreneur of the Year 2020 (Initials: K. M. S.)'
    ]);

  add('H. D. Deve Gowda', ['Kannada', 'Indian', 'World Leaders'], ['deve gowda', 'hd deve gowda'],
    '11th Prime Minister of India and the only Kannadiga to hold the nation\'s top executive post.', [
      'Male', '93 years old', '1.65 m (5\'5")', 'Politician & Former Prime Minister', 'Indian — Kannadiga (Haradanahalli, Hassan, Karnataka)',
      '1962 – Present', 'Served as 11th Prime Minister of India (1996–1997) and 14th Chief Minister of Karnataka',
      'Founder and national president of Janata Dal (Secular) and longtime irrigation advocate',
      'Represented Hassan for decades and currently serves in the Rajya Sabha',
      'Proudly calls himself "Mannina Maga" (Son of the Soil) (Initials: H. D. D.)'
    ]);

  add('Siddaramaiah', ['Kannada', 'Indian', 'World Leaders'], ['siddu'],
    'Two-term Chief Minister of Karnataka and veteran politician who presented a record number of state budgets.', [
      'Male', '79 years old', '1.70 m (5\'7")', 'Politician & Chief Minister of Karnataka', 'Indian — Kannadiga (Siddaramanahundi, Mysuru)',
      '1983 – Present', 'Presented a record 15+ Karnataka state budgets and served two terms as Chief Minister',
      'Launched flagship welfare programs including Anna Bhagya, Indira Canteens, and Shakti free bus travel',
      'Practiced law in Mysuru before becoming Deputy CM and CM of Karnataka',
      'Known across Karnataka for his crisp white dhoti, kurta, and towel over his shoulder (Initial: S.)'
    ]);

  add('Raghu Dixit', ['Kannada', 'Indian', 'Celebrities'], ['dixit'],
    'Mysuru-born contemporary folk-rock musician who brought Kannada poetry to global stages.', [
      'Male', '52 years old', '1.73 m (5\'8")', 'Singer, Composer & Folk-Rock Frontman', 'Indian — Kannadiga (Mysuru, Karnataka)',
      '2000 – Present', 'Performed for Queen Elizabeth II\'s Diamond Jubilee and at Glastonbury Festival',
      'Composed for Psycho, Love Mocktail, Orchestra Mysuru, and sang "Mysore Se Aayi" & "Lokada Kalaji"',
      'Gold medalist in microbiology and trained Bharatanatyam dancer before music',
      'Instantly recognizable performing barefoot in colorful traditional lungis (Initials: R. D.)'
    ]);

  add('Vijay Prakash', ['Kannada', 'Indian', 'Celebrities'], ['vp'],
    'Mysuru-born playback singer who voiced "Jai Ho" and iconic Kannada hits like "Bombe Helutaite."', [
      'Male', '50 years old', '1.70 m (5\'7")', 'Playback Singer & Composer', 'Indian — Kannadiga (Mysuru, Karnataka)',
      '1996 – Present', 'One of the four lead vocalists of Oscar- and Grammy-winning song "Jai Ho"',
      'Sang Kannada classics "Bombe Helutaite", "Belageddu", "Singara Siriye", and "Khali Quarter"',
      'Trained in Carnatic music and popular judge on Sa Re Ga Ma Pa Kannada',
      'Beloved Mysuru vocalist frequently collaborating with A. R. Rahman (Initials: V. P.)'
    ]);
})();
