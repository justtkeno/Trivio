import type { Bonus, Tossup } from '../types';
import { bn, tu } from './helpers';

/** A second batch of original questions across the academic categories. */
export const TOSSUPS: Tossup[] = [
  // ---------------- Literature ----------------
  tu('lit-14', 'Literature', 'British Literature',
    'This novel is framed by letters from the explorer Robert Walton to his sister Margaret Saville, written while his ship is trapped in Arctic ice. A character in this novel learns to read by secretly watching the De Lacey family and finds copies of "Paradise Lost" and Plutarch\'s "Lives." The servant Justine Moritz is wrongly executed for the murder of young William in this novel. (*) Its title character, a Genevan student at Ingolstadt, flees in horror after bringing to life a creature he assembled. For 10 points, name this 1818 Mary Shelley novel subtitled "The Modern Prometheus."',
    '<b><u>Frankenstein</u></b> [or <b><u>Frankenstein; or, The Modern Prometheus</u></b>]'),
  tu('lit-17', 'Literature', 'Classical Literature',
    'In this play, a messenger from Corinth brings news of King Polybus\'s death and then reveals that he once received an infant from a shepherd on Mount Cithaeron. The blind prophet Tiresias is accused of plotting with Creon in this play, which opens with a priest begging the king to end a plague afflicting Thebes. (*) After Jocasta hangs herself, the title character of this play blinds himself with her brooches upon learning he killed his father and married his mother. For 10 points, name this Greek tragedy by Sophocles.',
    '<b><u>Oedipus Rex</u></b> [or <b><u>Oedipus Tyrannus</u></b>; or <b><u>Oedipus the King</u></b>; or <b><u>Oidipous Tyrannos</u></b>; prompt on <u>Oedipus</u>]', 2),

  // ---------------- History ----------------
  tu('hist-13', 'History', 'American History',
    'Members of this undertaking spent the winter of 1804 to 1805 at Fort Mandan, where they hired the French-Canadian trader Toussaint Charbonneau as an interpreter. An enslaved man named York took part in this effort, whose only death was Sergeant Charles Floyd, probably of appendicitis. It spent a later winter at Fort Clatsop near the mouth of the Columbia. (*) Charbonneau\'s Shoshone wife Sacagawea helped guide this Corps of Discovery. For 10 points, name this journey commissioned by Thomas Jefferson to explore the Louisiana Purchase and reach the Pacific, led by two army officers.',
    '<b><u>Lewis and Clark</u></b> Expedition [or <b><u>Corps of Discovery</u></b> Expedition]'),
  tu('hist-16', 'History', 'European History',
    'A chronicler claimed that this event reached Europe after Mongol besiegers at Caffa catapulted infected corpses over the city walls. Flagellant processions and massacres of Jewish communities followed this event, which Boccaccio described in the frame story of the "Decameron." Labor shortages after this event led England to pass the Statute of Labourers. (*) Spread largely by fleas carried on rats, this pandemic killed perhaps a third or more of Europe\'s population. For 10 points, name this 14th-century outbreak of bubonic plague that peaked from 1347 to 1351.',
    '<b><u>Black Death</u></b> [or the <b><u>Great Mortality</u></b>; or the <b><u>Pestilence</u></b>; prompt on <u>bubonic plague</u> or <u>plague</u>]'),
  // ---------------- Science ----------------
  tu('sci-14', 'Science', 'Biology',
    'Carbon monoxide is dangerous because it binds this protein more than two hundred times more tightly than its usual partner does. A single amino acid change from glutamic acid to valine in this protein causes sickle cell disease. The Bohr effect describes how a lower pH reduces this protein\'s affinity for the gas it carries. (*) This protein has four subunits, each holding a heme group with an iron atom at its center. For 10 points, name this protein in red blood cells that carries oxygen.',
    '<b><u>hemoglobin</u></b> [or <b><u>haemoglobin</u></b>; or <b><u>Hb</u></b>]'),
  tu('sci-15', 'Science', 'Chemistry',
    'A cycle named for this element, nitrogen, and oxygen fuses hydrogen into helium in stars more massive than the Sun. By mass, this element is the second most abundant in the human body. Buckminsterfullerene is a form of this element shaped like a soccer ball. The isotope of this element with mass number 14 is used to date organic remains. (*) Graphene is a single layer of this element\'s atoms in a hexagonal lattice, and the element also forms graphite and diamond. For 10 points, name this element with atomic number 6, the basis of organic chemistry.',
    '<b><u>carbon</u></b> [or <b><u>C</u></b>]', 2),
  tu('sci-16', 'Science', 'Chemistry',
    'Neil Bartlett showed in 1962 that one of these elements could form compounds when he made a hexafluoroplatinate of xenon. William Ramsay discovered several of these elements, and he isolated on Earth one that had first been detected in the Sun\'s spectrum. Radon, a radioactive member of this family, can build up in basements. (*) These elements have full outer electron shells, which makes them very unreactive. For 10 points, name this group 18 of the periodic table, which includes helium, neon, and argon.',
    '<b><u>noble gas</u></b>es [or group <b><u>18</u></b> elements; or <b><u>inert gas</u></b>es; or <b><u>rare gas</u></b>es]'),
  tu('sci-18', 'Science', 'Physics',
    'Snell\'s law relates the angles involved in this phenomenon to the indices of the two materials. When light strikes a boundary beyond a certain critical angle, this phenomenon gives way to total internal reflection, which keeps light inside optical fibers. A prism separates white light into colors because of this phenomenon. (*) This phenomenon makes a straw in a glass of water look bent, and it happens because light changes speed as it passes between materials. For 10 points, name this bending of a wave as it crosses a boundary, which lets lenses focus light.',
    '<b><u>refraction</u></b> [or <b><u>refracting</u></b>]'),

  // ---------------- Fine Arts ----------------
  tu('fa-14', 'Fine Arts', 'Visual Fine Arts',
    'This artist painted the surgeon Nicolaes Tulp demonstrating the muscles of a corpse\'s arm to a group of guild members. He went bankrupt in 1656 and spent his last years in poverty, still painting dozens of searching self-portraits. His wife Saskia died in 1642, the same year he completed a huge group portrait of a militia company led by Captain Frans Banninck Cocq. (*) That painting, darkened by old varnish, is known as "The Night Watch." For 10 points, name this Dutch Golden Age painter known for dramatic light and shadow.',
    '<b><u>Rembrandt</u></b> Harmenszoon van Rijn [or <b><u>Rembrandt</u></b> van Rijn]'),
  tu('fa-16', 'Fine Arts', 'Auditory Fine Arts',
    'In this opera, the officer Zuniga is captured by smugglers after he fights with a jealous soldier. Its heroine sings a "Seguidilla" to persuade her guard to let her escape, and she reads death in the cards during a later trio. (*) The bullfighter Escamillo boasts in the "Toreador Song" in this opera, whose title character sings a "Habanera" that calls love a rebellious bird. For 10 points, name this Georges Bizet opera about a Spanish cigarette-factory worker who is stabbed by Don José.',
    '<b><u>Carmen</u></b>', 2),

  // ---------------- Religion ----------------
  // ---------------- Mythology ----------------
  tu('myth-14', 'Mythology', 'Mythology',
    'This hero was set adrift in a wooden chest with his mother after his grandfather Acrisius heard a prophecy that his grandson would kill him. Years later, this hero fulfilled the prophecy by accident when a discus he threw at funeral games struck Acrisius. He forced the three Graeae to help him by stealing the single eye they shared. (*) Using a polished shield from Athena and winged sandals from Hermes, this hero beheaded Medusa, then rescued Andromeda from a sea monster. For 10 points, name this Greek hero, the son of Zeus and Danaë.',
    '<b><u>Perseus</u></b>', 2),
  tu('myth-15', 'Mythology', 'Mythology',
    'This figure won ownership of all stories from the sky god Nyame by capturing a python, a leopard, a swarm of hornets, and a fairy. In one tale, this figure tries to hoard all the world\'s wisdom in a pot but drops it while trying to climb a tree. Enslaved Africans carried tales of this figure to the Caribbean, where the name sometimes became "Aunt Nancy." (*) This trickster of Akan folklore from Ghana usually takes the form of a spider. For 10 points, name this clever spider of West African stories.',
    '<b><u>Anansi</u></b> [or Kwaku <b><u>Anansi</u></b>; or <b><u>Ananse</u></b>; or <b><u>Anancy</u></b>; or Aunt <b><u>Nancy</u></b>]', 4),

  // ---------------- Philosophy ----------------
  tu('phil-13', 'Philosophy', 'Philosophy',
    'In this thinker\'s dialogue the "Symposium," Aristophanes gives a speech about the first humans, who were split in half by Zeus and now search for their other halves. Another work by this philosopher describes the Ring of Gyges, which makes its wearer invisible. (*) This student of Socrates described prisoners watching shadows on a cave wall and founded the Academy in Athens. For 10 points, name this Greek philosopher who wrote "The Republic" and developed the theory of Forms.',
    '<b><u>Plato</u></b> [or <b><u>Platon</u></b>]', 2),
  // ---------------- Social Science ----------------
  // ---------------- Geography ----------------
  tu('geo-13', 'Geography', 'Geography',
    'Near Manaus, this river is joined by the Rio Negro at the "Meeting of Waters," where dark and pale water flow side by side for miles without mixing. A tidal bore called the pororoca surges up this river from the ocean. (*) This river carries more water than any other on Earth, and it rises in the Peruvian Andes before flowing east across Brazil to the Atlantic. For 10 points, name this South American river surrounded by the largest tropical rainforest.',
    '<b><u>Amazon</u></b> [or Rio <b><u>Amazonas</u></b>]', 1),
  // ---------------- Other Academic ----------------
  tu('oa-13', 'Other Academic', 'Other Academic',
    'One proof of this result was published by future U.S. President James Garfield using a trapezoid made of three right triangles. Sets of whole numbers that satisfy the equation in this result, such as 3, 4, and 5, are called its "triples." (*) This result is generalized by the law of cosines, and it says that a squared plus b squared equals c squared. For 10 points, name this statement about the sides of a right triangle, named for a Greek mathematician from Samos.',
    '<b><u>Pythagorean</u></b> theorem [or <b><u>Pythagoras</u></b>\'s theorem]', 1),
  // ---------------- Pop Culture ----------------
  tu('pop-13', 'Pop Culture', 'Movies',
    'A sequel to this film introduced the cowgirl Jessie and the scheming prospector Stinky Pete. In this film, a cruel neighbor named Sid mangles toys, and a cocky space-ranger toy insists that he can fly. (*) Tom Hanks voiced a pull-string cowboy in this film, which in 1995 became the first fully computer-animated feature film. For 10 points, name this Pixar film about Woody and Buzz Lightyear.',
    '<b><u>Toy Story</u></b>', 1),
  tu('pop-14', 'Pop Culture', 'Music',
    'This musician performed with four of his brothers as a child before his solo career took off. He first did the moonwalk on television during a 1983 special celebrating Motown\'s 25th anniversary. His 1987 album "Bad" produced five number-one singles. (*) His 1982 album, which includes "Billie Jean" and "Beat It," is the best-selling album of all time. For 10 points, name this "King of Pop" who released "Thriller."',
    'Michael <b><u>Jackson</u></b> [or Michael Joseph <b><u>Jackson</u></b>]', 1),
  tu('pop-15', 'Pop Culture', 'Sports',
    'This athlete won the 2017 Australian Open while about eight weeks pregnant, beating her sister in the final. Her father coached her on public courts in Compton, California. She won 23 Grand Slam singles titles, the most by anyone in the Open Era. (*) Together with her older sister Venus, she also won 14 Grand Slam doubles titles and three Olympic gold medals in doubles. For 10 points, name this American tennis star who retired in 2022.',
    'Serena <b><u>Williams</u></b> [prompt on <u>Williams</u>]', 1),
  tu('pop-17', 'Pop Culture', 'Video Games',
    'In this series, players pay off home loans to the raccoon Tom Nook, and the dog Isabelle helps run the town. A guitar-playing dog named K.K. Slider performs songs on Saturday nights in this series. (*) Its 2020 entry "New Horizons," set on a deserted island, became a huge hit during COVID-19 lockdowns. For 10 points, name this Nintendo life simulation series in which players live in a village of talking creatures.',
    '<b><u>Animal Crossing</u></b>', 1),
];

export const BONUSES: Bonus[] = [
  bn('lit-5', 'Literature', 'American Literature',
    'Answer the following about the works of Edgar Allan Poe. For 10 points each:',
    [
      'In this Poe poem, a bird perched on a bust of Pallas repeats the word "Nevermore."',
      'In this Poe story, a narrator is driven to confess his crime by the sound of a buried victim\'s heart.',
      'Poe\'s detective C. Auguste Dupin discovers that an orangutan committed the crime in this story.',
    ],
    ['The <b><u>Raven</u></b>', 'The <b><u>Tell-Tale Heart</u></b>', 'The <b><u>Murders in the Rue Morgue</u></b>'], 2),
  bn('hist-5', 'History', 'American History',
    'Answer the following about the American Civil War. For 10 points each:',
    [
      'This 1863 battle in Pennsylvania ended with the failure of Pickett\'s Charge.',
      'This Confederate general surrendered to Ulysses S. Grant at Appomattox Court House in 1865.',
      'This Union general led a destructive march from Atlanta to Savannah in 1864.',
    ],
    ['Battle of <b><u>Gettysburg</u></b>', 'Robert E. <b><u>Lee</u></b>', 'William Tecumseh <b><u>Sherman</u></b>'], 2),
  bn('sci-5', 'Science', 'Chemistry',
    'Name these chemical elements from their symbols and properties. For 10 points each:',
    [
      'This soft alkali metal, with symbol Na, reacts violently with water.',
      'This metal, with symbol Hg, is a liquid at room temperature.',
      'This precious metal, with symbol Au, has atomic number 79.',
    ],
    ['<b><u>sodium</u></b>', '<b><u>mercury</u></b>', '<b><u>gold</u></b>'], 1),
  bn('geo-5', 'Geography', 'Geography',
    'Name these African capital cities. For 10 points each:',
    [
      'This capital of Kenya is home to a national park with lions and giraffes within sight of its skyscrapers.',
      'This capital of Egypt, on the Nile, is the largest city in the Arab world.',
      'This capital of Ethiopia is home to the headquarters of the African Union.',
    ],
    ['<b><u>Nairobi</u></b>', '<b><u>Cairo</u></b> [or Al-<b><u>Qahirah</u></b>]', '<b><u>Addis Ababa</u></b>'], 2),
  bn('fa-5', 'Fine Arts', 'Auditory Fine Arts',
    'Answer the following about Ludwig van Beethoven. For 10 points each:',
    [
      'Beethoven\'s symphony with this number opens with a famous four-note "fate" motif: three short notes and a long one.',
      'Beethoven\'s Ninth Symphony ends with a choral setting of this poem by Friedrich Schiller.',
      'Beethoven\'s only opera is this work, in which Leonore disguises herself as a man to rescue her husband from prison.',
    ],
    ['<b><u>Fifth</u></b> Symphony [or Symphony No. <b><u>5</u></b>]', '"<b><u>Ode to Joy</u></b>" [or "An die <b><u>Freude</u></b>"]', '<b><u>Fidelio</u></b>'], 3),
  bn('pop-hp-1', 'Pop Culture', 'Other Pop Culture',
    'Answer the following about the Harry Potter books. For 10 points each:',
    [
      'The Sorting Hat places Harry in this Hogwarts house, whose symbol is a lion.',
      'This is the name of Harry\'s snowy owl, a gift from Hagrid.',
      'Harry plays Seeker in this sport played on broomsticks, whose Golden Snitch ends the game when caught.',
    ],
    ['<b><u>Gryffindor</u></b>', '<b><u>Hedwig</u></b>', '<b><u>Quidditch</u></b>'], 1),
];
