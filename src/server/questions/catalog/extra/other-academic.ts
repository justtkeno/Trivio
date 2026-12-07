import type { Tossup } from '../../types';
import { lt, tu } from '../helpers';

const C = 'Other Academic';
const T = (n: number, q: string, a: string, d = 3, topics?: string[]) => tu(`oa3-${n}`, C, C, q, a, d, topics);
const L = (n: number, q: string, a: string, d: number, topics?: string[]) => lt(`oa3-${n}`, C, C, q, a, d, topics);
const MATH = ['math'], TECH = ['tech'];

export const TOSSUPS: Tossup[] = [
  // ---------------- Math ----------------
  T(1, `This man claimed that two raised to the power two to the n, plus one, is always prime, but Euler showed the value for n equals 5 is divisible by 641. He stated that light follows the path of least time, and his 1654 letters with Blaise Pascal about dividing the stakes of an unfinished game helped found probability. (*) His "little theorem" says that a to the p, minus a, is divisible by any prime p. For 10 points, name this French lawyer whose "Last Theorem," scribbled in a book's margin, was proven by Andrew Wiles.`,
    'Pierre de <b><u>Fermat</u></b>', 4, MATH),
  T(2, `This mathematician's 1899 book Foundations of Geometry gave Euclid's geometry a complete modern set of axioms. His "program" hoped to prove that mathematics is consistent, a goal that Kurt Gödel's incompleteness theorems undercut. His tombstone in Göttingen reads "We must know, we will know," and (*) his 1900 list of 23 unsolved problems shaped the next century of research. For 10 points, name this German mathematician who imagined a fully booked hotel with infinitely many rooms that can still take in a new guest.`,
    'David <b><u>Hilbert</u></b>', 4, MATH),
  T(3, `Giuseppe Peano made a version of this principle one of his axioms for the natural numbers, and a "strong" form of it lets you assume every earlier case at once. Blaise Pascal used an early form of it in his treatise on the arithmetic triangle. (*) A proof by this method is often compared to toppling an endless line of dominoes: you prove a base case, then show that if a claim holds for n, it holds for n plus 1. For 10 points, name this proof technique that shares its name with reasoning from specific cases to a general rule.`,
    '<b><u>induction</u></b> [or mathematical <b><u>induction</u></b>; or proof by <b><u>induction</u></b>]', 4, MATH),
  T(4, `According to legend, a follower of Pythagoras named Hippasus was drowned at sea for revealing that these quantities exist. Johann Lambert showed in the 1760s that pi is one of them, and every whole number that is not a perfect square has a square root of this kind. (*) The classic proof that the square root of two is one of them assumes it equals a fraction in lowest terms and reaches a contradiction. For 10 points, name these real values that cannot be written as a ratio of two integers, whose decimals never end or repeat.`,
    '<b><u>irrational</u></b> numbers [or <b><u>irrationals</u></b>]', 3, MATH),
  T(5, `This function's name comes from a Latin word for "fold" or "bay," the result of a medieval mistranslation of an Arabic term that came from the Sanskrit for "bowstring." A law named for it says each side of a triangle, divided by this function of the opposite angle, gives the same ratio. (*) Its graph is a smooth wave that repeats every 2 pi radians, and its derivative is cosine. For 10 points, name this trigonometric function equal to the opposite side over the hypotenuse in a right triangle, the "SOH" in "SOH-CAH-TOA."`,
    '<b><u>sine</u></b> [or <b><u>sin</u></b>]', 3, MATH),
  T(6, `Japanese students practice anzan, doing sums in their heads by picturing this device. The Russian version, the schoty, has ten beads on most of its wires, while the Japanese soroban has one bead above its bar and four below. (*) The Chinese suanpan has two beads above the bar and five below on each rod. For 10 points, name this ancient counting frame whose beads slide along rods, a word that may come from a Greek term for a "board" or "tablet."`,
    '<b><u>abacus</u></b> [or <b><u>abaci</u></b>; or <b><u>abacuses</u></b>; accept <b><u>soroban</u></b> or <b><u>suanpan</u></b> or <b><u>schoty</u></b> before mentioned]', 2, MATH),
  T(7, `In geometry, three segments with this name, each joining a vertex to the midpoint of the opposite side, meet at a triangle's centroid. In a box-and-whisker plot, this value is marked by the line drawn inside the box. (*) Economists often report household income with this statistic because, unlike the mean, it barely moves when a few billionaires are added. For 10 points, name this measure of center, the middle value of a data set once it is put in order.`,
    '<b><u>median</u></b>', 2, MATH),
  T(8, `Apollonius of Perga gave this curve its name in his work on conic sections, alongside the parabola and hyperbola. You can draw one by looping a string around two pins and tracing with a pencil held tight against it. (*) Its eccentricity is between 0 and 1, and its area is pi times the product of its two semi-axes. Johannes Kepler's first law says each planet's orbit has this shape, with the Sun at one focus. For 10 points, name this oval curve, a stretched-out circle.`,
    '<b><u>ellipse</u></b> [or <b><u>ellipses</u></b>; prompt on <u>oval</u> before mentioned]', 3, MATH),
  T(9, `This scientist's 1945 "First Draft of a Report on the EDVAC" described a computer that keeps both its program and its data in the same memory. He proved the minimax theorem and wrote Theory of Games and Economic Behavior with Oskar Morgenstern. (*) He worked on the implosion design of the atomic bomb at Los Alamos and studied self-reproducing cellular automata at Princeton's Institute for Advanced Study. For 10 points, name this Hungarian-American polymath who gave his name to the standard "architecture" of stored-program computers.`,
    'John <b><u>von Neumann</u></b> [or <b><u>Neumann</u></b> János Lajos]', 4, MATH),
  T(10, `A theorem named for this mathematician proved the first case of Fermat's Last Theorem for primes p where 2p plus 1 is also prime, and such primes now bear this person's name. In 1816 this mathematician won a Paris Academy prize for a paper on the vibrations of elastic plates. (*) During the French occupation of Brunswick, she asked a general to keep Carl Friedrich Gauss safe, and Gauss then learned that his pen pal "Monsieur LeBlanc" was a woman. For 10 points, name this self-taught French mathematician.`,
    '<b><u>Sophie Germain</u></b> [or Marie-<b><u>Sophie Germain</u></b>; prompt on <u>Germain</u>]', 5, MATH),
  T(11, `As a teenager, this mathematician won gold medals at the 1994 and 1995 International Mathematical Olympiads, with a perfect score the second time. Her Harvard thesis, supervised by Curtis McMullen, counted simple closed geodesics on hyperbolic surfaces. (*) She taught at Stanford, covered huge sheets of paper with doodles that her young daughter called "painting," and died of breast cancer in 2017 at age 40. For 10 points, name this Iranian mathematician who in 2014 became the first woman to win the Fields Medal.`,
    'Maryam <b><u>Mirzakhani</u></b>', 4, MATH),
  T(12, `Stirling's approximation estimates this function for large inputs, and the gamma function extends it beyond whole numbers. The Alsatian mathematician Christian Kramp introduced its modern notation in 1808. Its value at zero is defined to be 1, and (*) its value at 52 counts the possible orders of a shuffled deck of cards. For 10 points, name this operation that multiplies a positive integer by every positive integer below it, written with an exclamation point.`,
    '<b><u>factorial</u></b>', 3, MATH),

  // ---------------- Computer science and technology ----------------
  T(13, `Dan Bricklin and Bob Frankston created VisiCalc, the first of these programs for personal computers, which became the Apple II's "killer app" in 1979. Lotus 1-2-3 later ruled this kind of software on IBM PCs. (*) In these programs, a cell such as B2 is named by its column letter and row number, and formulas like SUM add up whole ranges. For 10 points, name this kind of program, such as Microsoft Excel or Google Sheets, that arranges numbers and formulas in a grid.`,
    '<b><u>spreadsheet</u></b>s [or <b><u>spreadsheet</u></b> programs; prompt on <u>Excel</u> or <u>Google Sheets</u> before mentioned]', 3, TECH),
  T(14, `Grace Hopper's A-0 system of 1952 is often called the first of these programs, and John Backus's team at IBM spent years building one for FORTRAN. A famous textbook about them is nicknamed the "Dragon Book." (*) They usually work in stages such as lexical analysis, parsing, optimization and code generation. Unlike an interpreter, which runs a program one statement at a time, one of these translates the whole thing ahead of time. For 10 points, name these programs that turn source code into machine code.`,
    '<b><u>compiler</u></b>s', 4, TECH),
  T(15, `Big O notation describes how the running time of one of these grows with the size of its input. Tony Hoare invented a fast sorting one called quicksort, and Euclid's method for finding the greatest common divisor is one of the oldest still in use. (*) This word comes from the Latin form of the name of the Persian scholar al-Khwarizmi. For 10 points, give this term for a finite, step-by-step procedure for solving a problem, like the ones that decide what social media apps show you.`,
    '<b><u>algorithm</u></b>s', 3, TECH),
  T(16, `Searching Google for this term famously brings up the joke "Did you mean" followed by the same term. The acronym GNU, short for "GNU's Not Unix," is a well-known example of it. Without a base case, a function that uses it can cause a stack overflow, and (*) it gives a very short solution to the Towers of Hanoi puzzle. For 10 points, name this programming technique in which a function solves a problem by calling itself on smaller versions of the same problem.`,
    '<b><u>recursion</u></b> [or <b><u>recursive</u></b> functions]', 4, TECH),
  T(17, `John Backus led the IBM team that released this language in 1957, and he later won the Turing Award partly for it. Its early programs were typed onto punched cards, with fixed columns for labels and for marking continued lines. (*) Its name is short for "Formula Translation," and it is still used on supercomputers for weather and physics simulations. For 10 points, name this first widely used high-level programming language, built for scientific and engineering calculations.`,
    '<b><u>Fortran</u></b> [or <b><u>FORTRAN</u></b>; or <b><u>Formula Translation</u></b>]', 5, TECH),
  T(18, `Australia's science agency CSIRO earned large payments from a patent used in this technology, which grew out of its radio astronomy research. The branding firm Interbrand coined its name in 1999 as a play on "hi-fi." (*) It is defined by the IEEE 802.11 family of standards and mostly uses the 2.4 and 5 gigahertz radio bands. For 10 points, name this wireless networking technology that connects phones and laptops to a home router.`,
    '<b><u>Wi-Fi</u></b> [or <b><u>WiFi</u></b>; or <b><u>wireless LAN</u></b>; or <b><u>WLAN</u></b>; or IEEE <b><u>802.11</u></b> before mentioned]', 3, TECH),
  T(19, `Robert Noyce of Fairchild Semiconductor developed a silicon version of this device in 1959, months after a germanium one was demonstrated by Jack Kilby at Texas Instruments. Kilby won the 2000 Nobel Prize in Physics for it, and (*) Moore's law describes how the number of transistors on one doubled about every two years. For 10 points, name this electronic component, also called a microchip, that packs many transistors onto one small piece of semiconductor.`,
    '<b><u>integrated circuit</u></b> [or <b><u>IC</u></b>; or <b><u>microchip</u></b>; or <b><u>chip</u></b>]', 4, TECH),
  T(20, `Lou Montulli at Netscape created these in 1994 so a website could remember what a visitor had put in a shopping cart, borrowing an old Unix term for a small token passed between programs. (*) "Third-party" ones let advertisers follow people across websites, and European privacy rules led to countless pop-up banners asking users to accept them. For 10 points, name these small pieces of data that a website stores in your browser, which share their name with a baked treat.`,
    '<b><u>cookies</u></b> [or HTTP <b><u>cookies</u></b>; or web <b><u>cookies</u></b>; or browser <b><u>cookies</u></b>]', 3, TECH),
  T(21, `IBM introduced an 8-inch version of these in 1971 to load instructions into its mainframes, and Shugart Associates later shrank them to 5 and a quarter inches. Sony's 3.5-inch kind, held in hard plastic with a sliding metal shutter, usually stored 1.44 megabytes. (*) Many programs still use a picture of one as their "Save" icon. For 10 points, name these removable magnetic storage media whose early versions were thin and bendable.`,
    '<b><u>floppy</u></b> disks [or <b><u>floppies</u></b>; or <b><u>diskette</u></b>s]', 2, TECH),

  // ---------------- Words, units, flags, buildings ----------------
  T(22, `This term comes from Greek roots meaning "name" and "making." Its examples differ between languages: a dog's bark is "wan wan" in Japanese, and a French rooster cries "cocorico." (*) The 1960s Batman TV series flashed examples like "POW!" and "BAM!" on screen during fights. For 10 points, name this figure of speech in which a word imitates the sound it describes, as in "buzz," "sizzle" and "cuckoo."`,
    '<b><u>onomatopoeia</u></b> [or <b><u>onomatopoeic</u></b> words]', 2),
  T(23, `In 2017, a court sided with dairy delivery drivers in Maine because an overtime law listed "packing for shipment or distribution" without this mark, and the company later settled for 5 million dollars. The Associated Press stylebook generally leaves it out. (*) It is the subject of a joke about a book dedicated "to my parents, Ayn Rand and God." For 10 points, name this optional punctuation mark placed before "and" or "or" at the end of a list, also called the serial or Harvard one.`,
    '<b><u>Oxford comma</u></b> [or <b><u>serial comma</u></b>; or <b><u>Harvard comma</u></b>]', 3),
  T(24, `From 1889 to 2019, this unit was defined by a platinum-iridium cylinder nicknamed "Le Grand K," kept in a vault near Paris. Since 2019 it has been defined by fixing the value of Planck's constant, which can be measured with a Kibble balance. (*) It is the only SI base unit with a prefix in its name, and it was first meant to be the mass of one liter of water. For 10 points, name this base unit of mass equal to 1,000 grams.`,
    '<b><u>kilogram</u></b> [or <b><u>kg</u></b>; or <b><u>kilo</u></b>]', 3),
  T(25, `Whitney Smith, who coined the name of this field in the 1950s, also designed Guyana's "Golden Arrowhead." Its name comes from a Latin word for a Roman military standard. Fans of this field often mock U.S. state banners that are just a seal on a blue background, and Mississippi and Utah adopted new designs in the 2020s. (*) A booklet called Good Flag, Bad Flag by Ted Kaye lists its basic design rules, such as using two or three colors and no lettering or seals. For 10 points, name this study of flags.`,
    '<b><u>vexillology</u></b>', 4),
  T(26, `This flag has a correct way up: its broader white diagonal stripes go on top on the side next to the flagpole. It added a red saltire for Saint Patrick in 1801, but it has no symbol for Wales. (*) It appears in the corner of the flags of Australia, New Zealand, Fiji, Tuvalu and the U.S. state of Hawaii. For 10 points, name this flag of the United Kingdom, which combines the crosses of Saints George, Andrew and Patrick.`,
    '<b><u>Union Jack</u></b> [or <b><u>Union Flag</u></b>; prompt on British flag or flag of the United Kingdom]', 3),
  T(27, `Ecologist Robert Paine used this term for species, like a starfish he removed from tide pools, whose loss changes a whole ecosystem. Mack Sennett's silent comedies featured a bumbling police squad with this name. (*) In architecture, this is the wedge-shaped stone at the top of an arch, which locks the other stones, called voussoirs, in place. For 10 points, name this central stone that gives Pennsylvania its state nickname.`,
    '<b><u>keystone</u></b> [prompt on <u>capstone</u>]', 3),
  T(28, `The engineer who designed this structure died of tetanus in 1869 after a ferry crushed his foot. His son Washington was disabled by the bends from working in its underwater caissons and oversaw the work from a window, while Washington's wife Emily relayed his orders. (*) In 1884, P. T. Barnum led 21 elephants across it to show that it was sturdy. For 10 points, name this steel-wire suspension span over New York's East River, completed by the Roebling family in 1883.`,
    '<b><u>Brooklyn Bridge</u></b>', 3),
  T(29, `Justinian rebuilt this building after the Nika riots, and it was finished in 537 by Anthemius of Tralles and Isidore of Miletus. Its first dome partly collapsed in 558 after earthquakes, and four pendentives let its huge dome rest on a square base. (*) Mehmed II converted it into a mosque in 1453, Atatürk's government made it a museum in the 1930s, and it became a mosque again in 2020. For 10 points, name this great domed former cathedral in Istanbul whose name means "Holy Wisdom."`,
    '<b><u>Hagia Sophia</u></b> [or <b><u>Ayasofya</u></b>; or <b><u>Hagia Sofia</u></b>; or <b><u>Sancta Sophia</u></b>; or Church of the <b><u>Holy Wisdom</u></b>]', 3),
  T(30, `Raphael is buried in this building, which became a church called Santa Maria ad Martyres in 609. Its front still bears an inscription crediting Marcus Agrippa, though the present building was put up under Hadrian. (*) Its dome is as tall as it is wide, so a sphere would fit neatly inside, and it is still the largest unreinforced concrete dome in the world. Light enters only through an open oculus at the top. For 10 points, name this Roman temple to all the gods.`,
    '<b><u>Pantheon</u></b> [or <b><u>Pantheon</u></b> of Rome]', 3),
  T(31, `This system's creator, a young librarian at Amherst College, also helped found the American Library Association and pushed for simplified spelling. It is now maintained by the library group OCLC, while big research libraries often use a rival system from the Library of Congress. (*) It sorts knowledge into ten main classes, so the 500s hold science and math and the 800s hold literature. For 10 points, name this library system, first published in 1876, that shelves nonfiction by three-digit call numbers.`,
    '<b><u>Dewey Decimal</u></b> Classification [or <b><u>Dewey Decimal</u></b> System; or <b><u>DDC</u></b>]', 2),
];

export const LIGHTNING: Tossup[] = [
  // Quick math
  L(1, 'What is 15 percent of 200?', '<b><u>30</u></b> [or <b><u>thirty</u></b>]', 1, MATH),
  L(2, 'What is 13 squared?', '<b><u>169</u></b>', 2, MATH),
  L(3, 'What is the square root of 225?', '<b><u>15</u></b> [or <b><u>fifteen</u></b>]', 2, MATH),
  L(4, 'What is the sum of the whole numbers from 1 to 10?', '<b><u>55</u></b> [or <b><u>fifty-five</u></b>]', 3, MATH),
  L(5, 'What is the least common multiple of 6 and 8?', '<b><u>24</u></b> [or <b><u>twenty-four</u></b>]', 2, MATH),
  L(6, 'What decimal number is written 1010 in binary?', '<b><u>10</u></b> [or <b><u>ten</u></b>]', 3, TECH),
  L(7, 'How many degrees do the interior angles of a hexagon add up to?', '<b><u>720</u></b>', 4, MATH),
  L(8, 'What year is written MCM in Roman numerals?', '<b><u>1900</u></b>', 3, MATH),
  L(9, 'What is the next Fibonacci number after 8 and 13?', '<b><u>21</u></b> [or <b><u>twenty-one</u></b>]', 2, MATH),
  L(10, 'What is a triangle with no two sides equal called?', '<b><u>scalene</u></b> triangle', 2, MATH),
  L(11, 'What is a polygon with ten sides called?', '<b><u>decagon</u></b>', 1, MATH),
  L(12, 'Which branch of math takes its name from an Arabic word meaning "restoration"?', '<b><u>algebra</u></b>', 3, MATH),
  L(13, 'Which English mathematician wrote "The Laws of Thought" and gave his name to true-or-false logic?', 'George <b><u>Boole</u></b>', 5, MATH),
  // Units
  L(14, 'How many feet are in a mile?', '<b><u>5,280</u></b> [or <b><u>5280</u></b>]', 2),
  L(15, 'Which unit of power did James Watt devise to compare steam engines with draft animals?', '<b><u>horsepower</u></b> [or <b><u>hp</u></b>]', 4),
  L(16, 'A nautical mile was based on one minute of arc of what geographic coordinate?', '<b><u>latitude</u></b> [accept arc of a <b><u>meridian</u></b>]', 5),
  // Grammar and words
  L(17, 'What punctuation mark joins two closely linked independent clauses without a conjunction?', '<b><u>semicolon</u></b>', 3),
  L(18, 'What figure of speech compares two things using "like" or "as"?', '<b><u>simile</u></b>', 1),
  L(19, 'What is the study of where words come from called?', '<b><u>etymology</u></b>', 3),
  L(20, 'What word for an ideal society did Thomas More coin from Greek roots meaning "no place"?', '<b><u>utopia</u></b>', 5),
  L(21, 'What is a verb form ending in "-ing" that acts as a noun, as in "Swimming is fun"?', '<b><u>gerund</u></b>', 5),
  // Flags and buildings
  L(22, 'Which country\'s flag shows a green cedar tree between two red stripes?', '<b><u>Lebanon</u></b>', 3),
  L(23, 'Which African country\'s flag includes an AK-47 rifle?', '<b><u>Mozambique</u></b>', 5),
  L(24, 'Which Italian city has a famous leaning bell tower?', '<b><u>Pisa</u></b>', 1),
  L(25, 'Which architect designed the glass pyramid at the Louvre?', 'I. M. <b><u>Pei</u></b> [or Ieoh Ming <b><u>Pei</u></b>]', 4),
  // Technology
  L(26, 'What does the file format abbreviation "PDF" stand for?', '<b><u>Portable Document Format</u></b>', 4, TECH),
  L(27, 'What does the "S" in HTTPS stand for?', '<b><u>Secure</u></b>', 4, TECH),
  L(28, 'Which Apple voice assistant debuted on the iPhone 4S in 2011?', '<b><u>Siri</u></b>', 2, TECH),
  L(29, 'What internet system translates names like example.com into IP addresses?', '<b><u>DNS</u></b> [or <b><u>Domain Name System</u></b>]', 6, TECH),
  L(30, 'Which business programming language, released in 1959, drew heavily on Grace Hopper\'s FLOW-MATIC?', '<b><u>COBOL</u></b> [or <b><u>Common Business-Oriented Language</u></b>]', 6, TECH),
  L(31, 'Which German engineer completed the Z3, an early programmable computer, in 1941?', 'Konrad <b><u>Zuse</u></b>', 7, TECH),
];
