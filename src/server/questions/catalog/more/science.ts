import type { Tossup } from '../../types';
import { lt, tu } from '../helpers';

const C = 'Science';
const T = (n: number, sub: string, q: string, a: string, d = 3) => tu(`sci2-${n}`, C, sub, q, a, d);
const L = (n: number, sub: string, q: string, a: string, d: number) => lt(`sci2-${n}`, C, sub, q, a, d);
const BI = 'Biology', CH = 'Chemistry', PH = 'Physics', OT = 'Other Science';

export const TOSSUPS: Tossup[] = [
  T(1, BI, `Jan Ingenhousz showed that this process needs light, building on Joseph Priestley's finding that a plant could "restore" air spoiled by a candle. Its light-independent stage is called the Calvin cycle. (*) It takes place in chloroplasts, where the pigment chlorophyll captures sunlight to turn carbon dioxide and water into glucose, releasing oxygen. For 10 points, name this process by which plants make food.`,
    '<b><u>photosynthesis</u></b>'),
  T(2, BI, `These structures have their own small circular DNA, which is inherited only from the mother. Lynn Margulis argued that they began as free-living bacteria swallowed by another cell. (*) Their folded inner membranes, called cristae, are where most of a cell's ATP is made during cellular respiration. For 10 points, name these organelles called "the powerhouse of the cell."`,
    '<b><u>mitochondria</u></b> [or <b><u>mitochondrion</u></b>]'),
  T(3, BI, `This scientist later studied the structure of viruses, including tobacco mosaic virus, before dying of ovarian cancer at thirty-seven. Her student Raymond Gosling helped her take a famous image. (*) Her X-ray diffraction image "Photo 51" was shown without her knowledge to James Watson and helped him and Francis Crick work out the double helix of DNA. For 10 points, name this British chemist.`,
    'Rosalind <b><u>Franklin</u></b>'),
  T(4, BI, `This scientist studied barnacles for eight years and wrote a final book about earthworms. He delayed publishing his big idea for two decades until Alfred Russel Wallace wrote to him with the same theory. (*) His observations of finches and tortoises on the Galápagos during the voyage of HMS Beagle helped lead to his 1859 book On the Origin of Species. For 10 points, name this English naturalist who proposed natural selection.`,
    'Charles <b><u>Darwin</u></b> [or Charles Robert <b><u>Darwin</u></b>]'),
  T(5, BI, `This scientist later became abbot of his monastery and spent his last years in a dispute over taxes. His work was ignored until it was rediscovered in 1900 by three botanists. (*) Experimenting on pea plants in a monastery garden in Brno, he discovered the basic laws of heredity, including dominant and recessive traits. For 10 points, name this "father of genetics."`,
    'Gregor <b><u>Mendel</u></b> [or Gregor Johann <b><u>Mendel</u></b>]'),
  T(6, BI, `This scientist also discovered lysozyme, an enzyme in tears, after a drop from his runny nose fell on a culture. Howard Florey and Ernst Chain later turned his best-known discovery into a usable drug. (*) In 1928, he noticed that a mold growing on a forgotten petri dish of bacteria had killed the bacteria around it, leading to the first antibiotic, penicillin. For 10 points, name this Scottish scientist.`,
    'Alexander <b><u>Fleming</u></b>'),
  T(7, BI, `This scientist used swan-necked flasks to disprove the idea of spontaneous generation. He also developed a vaccine for rabies, first tested on a boy named Joseph Meister in 1885. (*) He showed that microbes cause fermentation and disease, and he invented a process of heating milk and wine to kill germs that is named after him. For 10 points, name this French scientist.`,
    'Louis <b><u>Pasteur</u></b>'),
  T(8, CH, `This chemist supposedly saw his big idea in a dream, and an element, number 101, was later named for him. He left gaps in his chart for undiscovered elements such as "eka-aluminium." (*) In 1869 this Russian chemist arranged the elements by atomic weight into a table and correctly predicted the properties of gallium and germanium before they were found. For 10 points, name this creator of the periodic table.`,
    'Dmitri <b><u>Mendeleev</u></b> [or Dmitry Ivanovich <b><u>Mendeleyev</u></b>]'),
  T(9, CH, `This element's isotope with mass 14 is used to date things that were once alive, up to about 50,000 years old. Its forms, or allotropes, include graphene, buckyballs, and graphite. (*) It has atomic number 6, forms the backbone of all organic molecules, and in its hardest form it is diamond. For 10 points, name this element, the basis of life on Earth.`,
    '<b><u>carbon</u></b> [or <b><u>C</u></b>]'),
  T(10, CH, `This element was first found in the spectrum of the Sun during an 1868 solar eclipse, before it was found on Earth. Most of the world's supply comes from natural gas wells. It is the second most abundant element in the universe, and it is used to cool the magnets in MRI machines. (*) Breathing it makes the voice sound high and squeaky. For 10 points, name this noble gas used to fill party balloons.`,
    '<b><u>helium</u></b> [or <b><u>He</u></b>]'),
  T(11, PH, `This scientist spent much of his later life as Warden and then Master of the Royal Mint, pursuing counterfeiters. He also studied alchemy and Bible prophecy. He showed that white light is made of a spectrum of colors using a prism, (*) built the first reflecting telescope, and in his Principia set out three laws of motion and the law of universal gravitation. For 10 points, name this English scientist.`,
    'Isaac <b><u>Newton</u></b>'),
  T(12, PH, `This scientist worked as a clerk in a patent office in Bern during his "miracle year" of 1905. He wrote a 1939 letter warning President Roosevelt that Germany might build an atomic bomb. (*) He won the 1921 Nobel Prize for explaining the photoelectric effect, and his theory of special relativity includes the equation E equals mc squared. For 10 points, name this German-born physicist.`,
    'Albert <b><u>Einstein</u></b>'),
  T(13, PH, `This scientist drove mobile X-ray units called "little Curies" to the front during World War I. Her notebooks are still too radioactive to handle without protection. (*) She discovered polonium, named for her homeland, and radium, and she became the first person to win Nobel Prizes in two different sciences, physics and chemistry. For 10 points, name this Polish-French scientist.`,
    'Marie <b><u>Curie</u></b> [or Maria <b><u>Skłodowska</u></b>-Curie; or Marie <b><u>Sklodowska</u></b>-Curie]'),
  T(14, PH, `Ole Rømer first estimated this quantity in 1676 by timing the eclipses of Jupiter's moon Io. Michelson and Morley failed to detect an "ether" that would change it. (*) It is exactly 299,792,458 meters per second in a vacuum, nothing with mass can reach it, and it is written as the letter c. For 10 points, name this cosmic limit on how fast anything can travel.`,
    '<b><u>speed of light</u></b> [or <b><u>c</u></b> before mentioned]'),
  T(15, PH, `This inventor claimed to have built an "earthquake machine" and a "death ray," and he loved pigeons, especially one white one. He lost a famous "war of the currents." (*) This Serbian-American engineer developed the alternating current system and the induction motor and built a coil that makes huge sparks. An electric car company is named after him. For 10 points, name this inventor.`,
    'Nikola <b><u>Tesla</u></b>'),
];

export const LIGHTNING: Tossup[] = [
  L(1, BI, 'What process do plants use to turn sunlight into food?', '<b><u>photosynthesis</u></b>', 1),
  L(2, BI, 'What green pigment lets plants capture sunlight?', '<b><u>chlorophyll</u></b>', 2),
  L(3, BI, 'Which monk experimented with pea plants to discover heredity?', 'Gregor <b><u>Mendel</u></b>', 3),
  L(4, BI, 'Which scientist discovered penicillin in 1928?', 'Alexander <b><u>Fleming</u></b>', 3),
  L(5, BI, 'How many chambers does a human heart have?', '<b><u>four</u></b> [or <b><u>4</u></b>]', 2),
  L(6, BI, 'What organ filters blood to make urine?', '<b><u>kidney</u></b>s', 2),
  L(7, BI, 'How many chromosomes do most humans have?', '<b><u>46</u></b> [or <b><u>forty-six</u></b>]', 4),
  L(8, BI, 'What is the largest artery in the human body?', '<b><u>aorta</u></b>', 4),
  L(9, BI, 'Which French scientist invented a heating process to keep milk safe?', 'Louis <b><u>Pasteur</u></b>', 3),
  L(10, BI, 'Whose X-ray "Photo 51" revealed the shape of DNA?', 'Rosalind <b><u>Franklin</u></b>', 5),
  L(11, CH, 'What is the chemical symbol for gold?', '<b><u>Au</u></b>', 2),
  L(12, CH, 'What is the chemical symbol for sodium?', '<b><u>Na</u></b>', 3),
  L(13, CH, 'What gas makes up about 78 percent of Earth\'s air?', '<b><u>nitrogen</u></b>', 3),
  L(14, CH, 'What is the most abundant element in the universe?', '<b><u>hydrogen</u></b>', 2),
  L(15, CH, 'What element has the atomic number 6?', '<b><u>carbon</u></b>', 3),
  L(16, CH, 'Which element is the only metal that is liquid at room temperature?', '<b><u>mercury</u></b>', 3),
  L(17, CH, 'What is the common name for sodium chloride?', 'table <b><u>salt</u></b>', 1),
  L(18, CH, 'What scale measures how acidic or basic a substance is?', '<b><u>pH</u></b> scale', 2),
  L(19, PH, 'Which scientist wrote the equation E = mc²?', 'Albert <b><u>Einstein</u></b>', 1),
  L(20, PH, 'Who was the first person to win Nobel Prizes in two sciences?', 'Marie <b><u>Curie</u></b>', 3),
  L(21, PH, 'What is the SI unit of electric current?', '<b><u>ampere</u></b> [or <b><u>amp</u></b>]', 4),
  L(22, PH, 'What is the SI unit of power, named for a Scottish inventor?', '<b><u>watt</u></b>', 3),
  L(23, PH, 'What letter stands for the speed of light in physics equations?', '<b><u>c</u></b>', 3),
  L(24, PH, 'Which inventor championed alternating current against Thomas Edison?', 'Nikola <b><u>Tesla</u></b>', 3),
  L(25, OT, 'What is the name for scientists who study earthquakes?', '<b><u>seismologist</u></b>s', 5),
];
