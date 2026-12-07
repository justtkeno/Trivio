import type { Tossup } from '../../types';
import { lt, tu } from '../helpers';

const C = 'Literature';
const T = (n: number, sub: string, q: string, a: string, d = 3, topics?: string[]) => tu(`lit3-${n}`, C, sub, q, a, d, topics);
const L = (n: number, sub: string, q: string, a: string, d: number, topics?: string[]) => lt(`lit3-${n}`, C, sub, q, a, d, topics);
const AM = 'American Literature', BR = 'British Literature', CL = 'Classical Literature', EU = 'European Literature', WO = 'World Literature', OT = 'Other Literature';

export const TOSSUPS: Tossup[] = [
  // American
  T(1, AM, `The last book of this novel, "Cuzak's Boys," finds its narrator visiting an old friend who now has a large family on a farm. Earlier, he kills a huge rattlesnake in a prairie-dog town and sees a plough outlined against the setting sun. The title character's father, Mr. Shimerda, (*) kills himself during a harsh winter. Its narrator, Jim Burden, grows up near the town of Black Hawk alongside a Bohemian immigrant girl. For 10 points, name this 1918 novel of the Nebraska prairie by Willa Cather.`,
    '<b><u>My Ántonia</u></b> [or <b><u>My Antonia</u></b>]', 4),
  T(2, AM, `In one story by this author, a Bible salesman named Manley Pointer steals the wooden leg of a woman who has renamed herself Hulga. Her novel Wise Blood follows Hazel Motes, who preaches a "Church Without Christ." She raised peacocks on her farm, Andalusia, (*) and died of lupus at 39. In her most famous story, a grandmother's family meets an escaped convict called the Misfit on a back road. For 10 points, name this Georgia Catholic author of "A Good Man Is Hard to Find."`,
    'Flannery <b><u>O\'Connor</u></b> [or Mary Flannery <b><u>O\'Connor</u></b>]', 4),
  T(3, AM, `In this play, a man named Karl Lindner offers money on behalf of the Clybourne Park Improvement Association. A Nigerian student named Joseph Asagai courts the daughter Beneatha, and Walter Lee loses much of the family's money when Willy Harris (*) runs off with it instead of opening a liquor store. Its matriarch, Lena, uses a $10,000 life insurance check to buy a house in a white neighborhood. For 10 points, name this 1959 Lorraine Hansberry play about the Younger family of Chicago.`,
    '<b><u>A Raisin in the Sun</u></b>', 3),
  T(4, AM, `In this play, a letter is addressed to Jane Crofut at a farm, a town, a planet, the universe, and "the Mind of God." The choir director Simon Stimson drinks heavily, and Mrs. Gibbs dreams of seeing Paris. After dying in childbirth, its heroine (*) relives her twelfth birthday and asks whether anyone ever realizes life while they live it. A Stage Manager narrates this play's three acts, set in Grover's Corners, New Hampshire. For 10 points, name this Thornton Wilder play about Emily Webb and George Gibbs.`,
    '<b><u>Our Town</u></b>', 3),
  T(5, AM, `This author co-wrote The Decoration of Houses and designed her own Massachusetts estate, The Mount. In one of her novels, Lily Bart dies of an overdose of chloral after failing to marry well. In another, a man and Mattie Silver (*) deliberately sled into an elm tree, leaving them crippled and cared for by his wife Zeena. She became the first woman to win the Pulitzer Prize for Fiction for a novel in which Newland Archer falls for Countess Ellen Olenska. For 10 points, name this author of Ethan Frome and The Age of Innocence.`,
    'Edith <b><u>Wharton</u></b> [or Edith Newbold Jones <b><u>Wharton</u></b>]', 4),

  // British
  T(6, BR, `This novel ends by praising people who "lived faithfully a hidden life, and rest in unvisited tombs." In it, the banker Bulstrode is blackmailed by John Raffles, and the doctor Tertius Lydgate makes an unhappy marriage to Rosamond Vincy. (*) Its heroine, Dorothea Brooke, marries the dry scholar Edward Casaubon, who never finishes his "Key to All Mythologies," and later loves Will Ladislaw. For 10 points, name this George Eliot novel subtitled "A Study of Provincial Life."`,
    '<b><u>Middlemarch</u></b>', 4),
  T(7, BR, `This author wrote a poem imagining an "Immanent Will" pairing the Titanic with an iceberg, and another in which an "aged thrush" sings on a bleak winter evening. In one of his novels, the child Little Father Time hangs himself and his siblings. In another, Michael Henchard sells his wife (*) at a country fair. His heroines include Bathsheba Everdene and a milkmaid who is arrested at Stonehenge. For 10 points, name this author of Far from the Madding Crowd and Tess of the d'Urbervilles, set in his fictional Wessex.`,
    'Thomas <b><u>Hardy</u></b>', 3),
  T(8, BR, `This play's governess, Miss Prism, admits that she once left a baby in a handbag in the cloakroom of Victoria Station, on the Brighton line. One character invents an invalid friend named Bunbury as an excuse to escape to the country. (*) Lady Bracknell objects when Jack Worthing reveals he was found in a handbag, and both Cecily and Gwendolen insist on marrying a man with the same first name. For 10 points, name this Oscar Wilde comedy "for serious people."`,
    '<b><u>The Importance of Being Earnest</u></b>', 3),
  T(9, BR, `In this book, scientists at the Academy of Lagado try to extract sunbeams from cucumbers, and the immortal Struldbrugs grow ever more miserable with age. Its hero puts out a palace fire by urinating on it and learns of a war fought over which end of an egg to crack. (*) It ends with Lemuel, its narrator, preferring the company of the rational horses called Houyhnhnms to the brutish Yahoos. For 10 points, name this 1726 satire by Jonathan Swift that visits Lilliput and Brobdingnag.`,
    '<b><u>Gulliver\'s Travels</u></b> [or <b><u>Travels into Several Remote Nations of the World</u></b>]', 3),
  T(10, BR, `This poet wrote a series of "bog poems," including one about the preserved body of the Tollund Man. In another poem, he recalls his little brother lying in "a four-foot box, a foot for every year." His 1999 verse translation of Beowulf (*) begins with the single word "So." He won the 1995 Nobel Prize in Literature. In his poem "Digging," the squat pen rests between his finger and thumb "snug as a gun." For 10 points, name this Northern Irish poet of Death of a Naturalist.`,
    'Seamus <b><u>Heaney</u></b> [or Seamus Justin <b><u>Heaney</u></b>]', 4),

  // Classical
  T(11, CL, `In this play, a woman named Myrrhine teases her husband Kinesias by promising herself to him and then repeatedly walking away. A Spartan woman named Lampito joins its title character's plan, and the women seize the treasury on the (*) Acropolis so the men cannot pay for the war. First performed in 411 BC, it shows the women of Athens and Sparta refusing to sleep with their husbands until they make peace. For 10 points, name this Aristophanes comedy about ending the Peloponnesian War.`,
    '<b><u>Lysistrata</u></b>', 4),
  T(12, CL, `An epigram attributed to Plato calls this poet the "tenth Muse." One of this poet's poems describes a tongue breaking and fire running under the skin at the sight of a beloved, a poem that Catullus adapted into Latin. (*) This poet's "Hymn to Aphrodite" was preserved by Dionysius of Halicarnassus, and a four-line stanza form is named after this poet. For 10 points, name this lyric poet from the island of Lesbos, the most famous female poet of ancient Greece.`,
    '<b><u>Sappho</u></b>', 4),
  T(13, CL, `This work was paired with a lost satyr play called Proteus and won first prize in 458 BC. In its first part, a watchman sees a beacon announcing the fall of Troy, and the captive prophet Cassandra foresees her own death. (*) Its title figure is later tried before the Areopagus, where Athena casts the deciding vote and the Furies become the "Kindly Ones." For 10 points, name this only surviving complete Greek tragic trilogy by Aeschylus, made up of Agamemnon, The Libation Bearers, and The Eumenides.`,
    '<b><u>Oresteia</u></b> [or <b><u>The Oresteia</u></b>]', 4),
  T(14, CL, `This poet dedicated his small book to Cornelius Nepos and attacked Julius Caesar in several insulting poems. He ended an elegy for his brother, who died near Troy, with the words "ave atque vale." (*) He mourned the death of his mistress's pet sparrow and asked her for "a thousand kisses, then a hundred." In a two-line poem, he says "I hate and I love." For 10 points, name this Roman poet from Verona who wrote poems to "Lesbia."`,
    '<b><u>Catullus</u></b> [or Gaius Valerius <b><u>Catullus</u></b>]', 5),
  T(15, CL, `This poet boasted that he had built a monument "more lasting than bronze," and he wrote the Carmen Saeculare for the Secular Games of 17 BC. He fought for Brutus at Philippi, but his patron Maecenas later gave him a Sabine farm. (*) His Ars Poetica advises starting a story "in medias res," and one of his odes says that it is sweet and fitting to die for one's country. For 10 points, name this Roman poet who told Leuconoe to "seize the day," or "carpe diem."`,
    '<b><u>Horace</u></b> [or Quintus Horatius <b><u>Flaccus</u></b>]', 4),

  // European
  T(16, EU, `In this play, a dying Dr. Rank leaves visiting cards marked with a black cross. The heroine secretly eats macaroons and frantically dances the tarantella to delay her husband from reading a letter. The bank clerk Krogstad (*) threatens to reveal that she forged her father's signature on a loan. It ends with Nora walking out on Torvald Helmer and slamming the door behind her. For 10 points, name this 1879 Henrik Ibsen drama.`,
    '<b><u>A Doll\'s House</u></b> [or <b><u>Et dukkehjem</u></b>]', 3),
  T(17, EU, `In this play, a pastry cook named Ragueneau feeds poets for free, and the Comte de Guiche sends a company of Gascon cadets to the siege of Arras. Its hero composes a ballade while fighting a duel with Valvert, and his last word is "panache." (*) Hiding under a balcony at night, he speaks words of love for the handsome Christian, who is courting Roxane. For 10 points, name this 1897 Edmond Rostand play about a swordsman-poet with an enormous nose.`,
    '<b><u>Cyrano de Bergerac</u></b> [or <b><u>Cyrano</u></b>]', 3),
  T(18, EU, `This play ends with the old servant Firs locked alone inside an empty house. Before that, the "eternal student" Trofimov makes speeches about the future, and Gaev gives a speech to a hundred-year-old bookcase. (*) A mysterious sound like a breaking string is heard twice. The former serf's son Lopakhin buys the estate of Lyubov Ranevskaya at auction and has its trees cut down. For 10 points, name this final play by Anton Chekhov.`,
    '<b><u>The Cherry Orchard</u></b> [or <b><u>Vishnyovy sad</u></b>]', 3),
  T(19, EU, `In this work, an old woman tells how she lost one buttock to hungry soldiers, and the hero finds sheep loaded with gold and jewels in El Dorado with his servant Cacambo. The Lisbon earthquake is followed by an auto-da-fé (*) in which the tutor Pangloss is hanged, though he survives. After years of disaster with his beloved Cunégonde, its hero decides "we must cultivate our garden." For 10 points, name this 1759 Voltaire satire of the idea that this is the best of all possible worlds.`,
    '<b><u>Candide</u></b> [or <b><u>Candide, ou l\'Optimisme</u></b>; or <b><u>Candide, or Optimism</u></b>]', 3),
  T(20, EU, `This writer's lament for a bullfighter repeats the line "at five in the afternoon." He gave a lecture on the "duende," wrote the collection Poet in New York, and led the traveling student theater troupe La Barraca. (*) His plays include Yerma and one in which the Moon and Death appear as characters while the Bride runs off with Leonardo. He was shot by Nationalist forces near Granada in 1936. For 10 points, name this Spanish author of Blood Wedding and The House of Bernarda Alba.`,
    'Federico García <b><u>Lorca</u></b>', 4),

  // World
  T(21, WO, `In this novel, a muleteer named Abundio guides a traveler into a town where he hears whispers and murmurs that eventually kill him. Its narrator later speaks from a shared grave with a woman named Dorotea. (*) The title character's son Miguel dies falling from a horse, and the title character loves Susana San Juan. Juan Preciado goes to Comala to find his father at his dying mother's request. For 10 points, name this 1955 Mexican novel by Juan Rulfo.`,
    '<b><u>Pedro Páramo</u></b> [or <b><u>Pedro Paramo</u></b>]', 5),
  T(22, WO, `This writer's novel Children of the Alley, an allegory of the Abrahamic faiths, was banned in his country, and he was stabbed in the neck by an extremist in 1994. He also wrote Midaq Alley. (*) His best-known trilogy follows the stern merchant al-Sayyid Ahmad Abd al-Jawad, his wife Amina, and their son Fahmy, who is killed in the 1919 revolution. For 10 points, name this Egyptian author of the Cairo Trilogy, the first Arabic-language writer to win the Nobel Prize in Literature.`,
    'Naguib <b><u>Mahfouz</u></b> [or Najib <b><u>Mahfuz</u></b>]', 4),
  T(23, WO, `In one play by this author, the village beauty Sidi chooses the old chief Baroka over the schoolteacher Lakunle. In another, the colonial officer Pilkings stops Elesin from performing a ritual suicide, so Elesin's son Olunde dies instead. (*) He wrote the prison notes The Man Died after being jailed during his country's civil war, and his poem "Telephone Conversation" mocks a racist landlady. For 10 points, name this Nigerian author of Death and the King's Horseman, the first Black African to win the Nobel Prize in Literature.`,
    'Wole <b><u>Soyinka</u></b> [or Akinwande Oluwole Babatunde <b><u>Soyinka</u></b>]', 4),
  T(24, WO, `This poet's son Sultan Walad helped organize his followers into the Mevlevi order, known for its whirling dervishes. His great poem of about 25,000 couplets opens by asking the reader to listen to a reed flute lamenting its separation from the reed bed. (*) He named a huge collection of his lyric poems for Shams of Tabriz, a wandering mystic whose disappearance left him heartbroken. For 10 points, name this 13th-century Persian Sufi poet of the Masnavi, who lived in Konya.`,
    '<b><u>Rumi</u></b> [or Jalal ad-Din Muhammad <b><u>Rumi</u></b>; or <b><u>Mawlana</u></b>; or <b><u>Mevlana</u></b>; or <b><u>Balkhi</u></b>]', 4),
  T(25, WO, `This writer imagined a man named Ireneo Funes who forgets nothing after a riding accident. In another story, a Chinese spy working for Germany kills a sinologist named Stephen Albert to send a message. He also imagined a universe made of endless hexagonal rooms filled with books, (*) and a French writer who rewrites parts of Don Quixote word for word. Nearly blind, he later directed his country's National Library. For 10 points, name this Argentine author of "The Library of Babel" and the collection Ficciones.`,
    'Jorge Luis <b><u>Borges</u></b>', 4),

  // Other
  T(26, OT, `Jean Passerat's "J'ay perdu ma Tourterelle" became the model for this form, whose name comes from an Italian word for a rustic song. Theodore Roethke's "The Waking" and Sylvia Plath's "Mad Girl's Love Song" use it. (*) Elizabeth Bishop's "One Art" repeats "The art of losing isn't hard to master." Its nineteen lines are five tercets and a quatrain built on two refrains. For 10 points, name this poetic form of Dylan Thomas's "Do not go gentle into that good night."`,
    '<b><u>villanelle</u></b>', 4),
  T(27, OT, `This book won the 1964 Caldecott Medal and was adapted into a 2009 film directed by Spike Jonze. Its hero threatens "I'll eat you up!" and is sent to bed without any supper. (*) A forest grows in his room, and he sails to an island of monsters who make him their king. He comes home to find his supper still hot. For 10 points, name this 1963 picture book by Maurice Sendak about Max in a wolf suit.`,
    '<b><u>Where the Wild Things Are</u></b>', 2),
  T(28, OT, `Chaucer is often credited with bringing this meter into English. Alexander Pope wrote heroic couplets in it, while unrhymed lines of it are called blank verse, used by Milton in Paradise Lost. (*) Lines in it have ten syllables, like "But soft, what light through yonder window breaks?" Each line has five feet in which an unstressed syllable is followed by a stressed one. For 10 points, name this meter used in Shakespeare's sonnets.`,
    '<b><u>iambic pentameter</u></b>', 2),
  T(29, OT, `In this book, a rat named Templeton gathers words from scraps of magazines at the dump. Its title character leaves behind an egg sac she calls her "magnum opus," and three of her daughters, Joy, Aranea, and Nellie, stay on the farm. (*) Fern Arable saves a runt from her father's ax, and the runt later lives on Homer Zuckerman's farm. Words like "Some Pig," "Terrific," and "Radiant" save Wilbur from slaughter. For 10 points, name this 1952 children's book by E. B. White about a spider.`,
    '<b><u>Charlotte\'s Web</u></b>', 2),
  T(30, OT, `Laclos's Dangerous Liaisons and Goethe's The Sorrows of Young Werther take this form. Bram Stoker's Dracula uses a version of it, mixing diaries and newspaper clippings with correspondence. (*) Samuel Richardson's Pamela and Clarissa are classic eighteenth-century examples. Alice Walker's The Color Purple tells Celie's story this way, through what she writes to God and her sister Nettie. For 10 points, name this kind of fiction told through letters.`,
    '<b><u>epistolary</u></b> novel [or <b><u>epistolary</u></b> fiction; or <b><u>epistolary</u></b> form; prompt on <u>letters</u>]', 4),
];

export const LIGHTNING: Tossup[] = [
  L(1, AM, 'Which Willa Cather novel follows Alexandra Bergson running her family farm in Nebraska?', '<b><u>O Pioneers!</u></b>', 6),
  L(2, AM, 'Which Zora Neale Hurston novel follows Janie Crawford and her three marriages?', '<b><u>Their Eyes Were Watching God</u></b>', 4),
  L(3, AM, 'In Washington Irving\'s "The Legend of Sleepy Hollow," which schoolmaster flees the Headless Horseman?', '<b><u>Ichabod</u></b> Crane', 3),
  L(4, AM, 'Which Kurt Vonnegut novel\'s hero, Billy Pilgrim, comes "unstuck in time" after surviving the bombing of Dresden?', '<b><u>Slaughterhouse-Five</u></b> [or <b><u>The Children\'s Crusade</u></b>]', 4),
  L(5, AM, 'Which Tennessee Williams play features Amanda, Tom, and Laura Wingfield?', '<b><u>The Glass Menagerie</u></b>', 4),
  L(6, BR, 'Which Brontë sister wrote "The Tenant of Wildfell Hall"?', '<b><u>Anne</u></b> Brontë', 5),
  L(7, BR, 'Which Charles Dickens novel features the orphan Pip and the jilted Miss Havisham?', '<b><u>Great Expectations</u></b>', 2),
  L(8, BR, 'Which Jane Austen heroine plays matchmaker in the village of Highbury?', '<b><u>Emma</u></b> Woodhouse', 3),
  L(9, BR, 'Which Romantic poet wrote the sonnet "Ozymandias"?', 'Percy Bysshe <b><u>Shelley</u></b>', 4),
  L(10, BR, 'Which Kazuo Ishiguro novel is narrated by Stevens, an English butler?', '<b><u>The Remains of the Day</u></b>', 5),
  L(11, CL, 'Which Greek tragedian wrote "The Bacchae," in which Pentheus is torn apart by his mother?', '<b><u>Euripides</u></b>', 5),
  L(12, CL, 'Which Greek poet wrote the "Theogony" and "Works and Days"?', '<b><u>Hesiod</u></b>', 5),
  L(13, CL, 'In the Aeneid, which queen of Carthage kills herself after Aeneas sails away?', '<b><u>Dido</u></b>', 3),
  L(14, CL, 'Which Roman poet wrote the philosophical poem "On the Nature of Things"?', '<b><u>Lucretius</u></b>', 6),
  L(15, CL, 'Which Roman wrote the "Satyricon," which includes the feast of Trimalchio?', '<b><u>Petronius</u></b>', 7),
  L(16, EU, 'Which Franz Kafka story begins with Gregor Samsa waking up as a giant insect?', '<b><u>The Metamorphosis</u></b>', 2),
  L(17, EU, 'Which French author wrote "Les Misérables"?', 'Victor <b><u>Hugo</u></b>', 2),
  L(18, EU, 'Which Russian author wrote "Dead Souls," in which Chichikov buys up dead serfs?', 'Nikolai <b><u>Gogol</u></b>', 5),
  L(19, EU, 'Which Molière comedy\'s title hypocrite fools the wealthy Orgon?', '<b><u>Tartuffe</u></b>', 4),
  L(20, EU, 'Which Thomas Mann novel is set at a tuberculosis sanatorium in the Swiss Alps?', '<b><u>The Magic Mountain</u></b> [or <b><u>Der Zauberberg</u></b>]', 6),
  L(21, EU, 'Which Italian playwright wrote "Six Characters in Search of an Author"?', 'Luigi <b><u>Pirandello</u></b>', 6),
  L(22, WO, 'Which Salman Rushdie novel\'s narrator, Saleem Sinai, was born at the moment of India\'s independence?', '<b><u>Midnight\'s Children</u></b>', 5),
  L(23, WO, 'Which Persian poet wrote the national epic "Shahnameh," or "Book of Kings"?', '<b><u>Ferdowsi</u></b> [or <b><u>Firdausi</u></b>]', 6),
  L(24, WO, 'Which classic Chinese novel, also called "The Story of the Stone," follows Jia Baoyu?', '<b><u>Dream of the Red Chamber</u></b> [or <b><u>Hongloumeng</u></b>; or <b><u>The Story of the Stone</u></b>]', 6),
  L(25, WO, 'Which Canadian author wrote "The Handmaid\'s Tale"?', 'Margaret <b><u>Atwood</u></b>', 3),
  L(26, OT, 'What five-line comic poem form usually rhymes AABBA?', '<b><u>limerick</u></b>', 2),
  L(27, OT, 'What term names a word that imitates a sound, like "buzz" or "sizzle"?', '<b><u>onomatopoeia</u></b>', 1),
  L(28, OT, 'Which Dr. Seuss character "speaks for the trees"?', 'The <b><u>Lorax</u></b>', 1),
  L(29, OT, 'What medal honors the author of the year\'s most distinguished American children\'s book?', '<b><u>Newbery</u></b> Medal', 4),
  L(30, OT, 'In A. A. Milne\'s Winnie-the-Pooh books, what is the name of the gloomy old donkey?', '<b><u>Eeyore</u></b>', 1),
];
