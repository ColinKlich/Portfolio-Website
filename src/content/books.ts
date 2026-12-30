export type BookCategory = 'fiction' | 'nonfiction';

export type BookHighlight = {
  title: string;
  body: string;
};

export type BookSeries = {
  id: string;
  name: string;
  bookNumber: number;
  totalBooks: number;
  summary: string;
  totalWords: string;
};

export type Book = {
  slug: string;
  status: 'Published' | 'Coming Soon' | 'Drafting';
  title: string;
  shortTitle: string;
  subtitle?: string;
  category: BookCategory;
  genre: string;
  cover: string;
  coverAlt: string;
  premise: string;
  description: string[];
  highlights?: BookHighlight[];
  highlightsHeading?: string;
  chapters?: string[];
  excerpt: string;
  excerptTitle: string;
  excerptSource: string;
  /** Verbatim opening excerpt paragraphs; the literal string "***" renders as a scene break. */
  excerptParagraphs: string[];
  /** Direct Amazon product page URL. Falls back to AMAZON_AUTHOR_URL when omitted. */
  amazonUrl?: string;
  series?: BookSeries;
  forReadersOf?: string[];
  wordCount: string;
  chapterCount: string;
  formats?: string[];
  asin?: string;
  isbn?: string;
  publishedDate?: string;
  keywords: string[];
  progress: number;
  progressLabel: string;
};

export const SITE_URL = 'https://www.colinklich.com';
export const AMAZON_AUTHOR_URL = 'https://www.amazon.com/author/colinklich';

export const LEGACY_TRILOGY_SUMMARY =
  'Seven years ago, Lord Edren Ashenvane was executed for treason. Now his son Kael carries Oathkeeper, a grey wool coat too big for his shoulders, and a blood oath that forbids him from stopping. A complete three-book epic fantasy series—no waiting for the next installment.';

export const books: Book[] = [
  {
    slug: 'this-is-fine',
    status: 'Published',
    title: "This Is Fine: The Absurdist's Guide to the Burning Room",
    shortTitle: 'This Is Fine',
    subtitle: "The Absurdist's Guide to the Burning Room",
    category: 'nonfiction',
    genre: 'Absurdist Cultural Criticism',
    cover: 'https://m.media-amazon.com/images/I/61m2n7YtrHL.jpg',
    coverAlt: "Cover of This Is Fine: The Absurdist's Guide to the Burning Room by Colin Klich",
    premise:
      'Cultural criticism for people who cope by cracking the joke before the feeling lands. Drawing on Camus, Frankl, Dunbar, and KC Green, this is an absurdist guide to burnout, digital noise, and finding calm when the room is on fire.',
    description: [
      "Your nervous system was designed for a hundred and fifty people and a walk across a valley. Today, before you’ve even found your shoes, your phone hands you a war you can’t stop, a wildfire three time zones away, a missing stranger, and an advertisement for a mattress.",
      'So you build a suit. You reach for the joke, the meme, the ironic detachment, and the reflex to make the darkest joke in the room over a jammed office printer. You sit in the orange light, drink your coffee, and say the three words everyone knows: This is fine.',
      "In This Is Fine: The Absurdist's Guide to the Burning Room, Colin Klich skips the 30-day digital detox and the five-step cure. Drawing on Albert Camus, Viktor Frankl, Robin Dunbar, and KC Green’s original comic, this is cultural criticism for people who cope by cracking the joke before the feeling lands—and want to know what happens when the armor fuses to their skin.",
      'You are not broken; the room just got too big. If you’ve ever stared at the news, blinked, and tried to stay awake inside the noise, pull up a chair. The coffee’s still warm.',
    ],
    highlightsHeading: "Inside, you'll explore",
    highlights: [
      {
        title: 'The Village Brain vs. The Planetary Hose',
        body: 'Why Stone-Age hardware stalls under a 24/7 global feed—and why your body has an "enough" switch for pizza, not for news.',
      },
      {
        title: 'The Radiation Suit & Its Limits',
        body: 'How irony and dark humor keep people standing, and what breaks on the bad nights when the suit fails.',
      },
      {
        title: 'Therapy Speak & "Main Character" Energy',
        body: 'How clinical vocabulary and film scripts became polite ways to end hard conversations and survive a crowded feed.',
      },
      {
        title: 'AI, Doomscrolling & Reality Collapse',
        body: 'What infinite media loops and synthetic noise do to attention, grief, and shared reality.',
      },
      {
        title: 'The Re-Read of the Dog',
        body: 'Moving past passive denial into Camus’s eyes-open honesty—refusing both numbness and false comfort.',
      },
    ],
    chapters: [
      'Introduction: This Is Fine',
      'Chapter 1: Doomscrolling as a Lifestyle',
      'Chapter 2: Therapy Speak Everywhere',
      'Chapter 3: The Performance and the Protagonist',
      'Chapter 4: "I\'m Gonna Kill Myself"',
      'Chapter 5: School Shootings and the Collapse of the Unimaginable',
      'Chapter 6: Irony Brain',
      "Chapter 7: The Night the Suit Didn't Work",
      'Chapter 8: AI, Deepfakes, and Reality Collapse',
      'Chapter 9: Why Humor Matters',
      'Chapter 10: The Danger of Untouchable Topics',
      "Chapter 11: Absurdism Isn't Nihilism",
      'You Still Have to Wake Up Tomorrow',
    ],
    excerpt:
      'Forty tragedies before breakfast, and your village-sized brain was never built to hold a single one of them.',
    excerptTitle: 'Introduction: This Is Fine',
    excerptSource: 'Opening excerpt from the Introduction',
    excerptParagraphs: [
      "I sent the burning-dog meme to a group chat this morning. About an email I didn't want to answer. Coffee in my own hand, no caption needed — three people laughed, one sent the exact same dog back, and we immediately moved on to lunch.",
      "So we're clear: I am in the chair, not standing in the doorway pointing at everyone else.",
      'KC Green drew that dog in 2013, panels one and two of Gunshow #648. Small hat, wooden chair, plain mug untouched on the table, flames climbing up to his ears. For more than a decade we\'ve laughed at him as the patron saint of oblivious denial. Hold your eyes on the picture ten seconds longer than you normally do, though, and the joke curdles. His eyes are wide open. The flames are right there in his frame. You start wondering whether "this is fine" is cluelessness at all, or a creature looking dead at the smoke and making a quiet, bleak call not to mention it.',
      'Before we chase that question through the rest of this book, we have to talk about where the fire came from. You were never built to sit inside a room this big.',
      '***',
      'Your brain was built for a village of about a hundred and fifty people.',
      "I mean that close to literally. A hundred and fifty is roughly the number of faces a human mind can hold as fully, weightily real. It's the number of people you can care about the way you care about your family and the guy at the coffee place and the six friends you'd actually call at three in the morning. Anthropologist Robin Dunbar put a number to it — roughly 150, give or take, less a hard biological wall than a working ceiling on how many people your mind can keep fully three-dimensional at once. You need the feeling of the number, which is this: everyone you would ever meet, in a whole life, in a world the size of a walk. Past a hundred and fifty, the hardware starts rounding people off. Into types. Into crowds. Into a figure at the bottom of a headline. This is not a moral failing. It's the storage limit on the machine, and it was set a very long time ago, by conditions that no longer exist anywhere on earth.",
      'The same machine was built to absorb, across an entire lifetime, maybe a dozen deaths. People it knew. People in the village. A dozen times, spread over seventy years, this instrument was asked to break its own heart, and it had that long to recover between breaks.',
      'This morning, before you were properly awake, before you had earned your coffee, before the dog, your phone handed that same hundred-and-fifty-person heart the deaths of strangers on three continents, a war you can do nothing about, a wildfire you can do nothing about, the collapse of an institution you half-trusted, the private catastrophe of someone you went to high school with and haven\'t spoken to in nine years, a photograph of a child who will not be getting older, and an advertisement for a mattress.',
      'We call this the news. We call it staying informed. We call it a Tuesday.',
      "It is none of those things. It is a design spec being violated forty times before breakfast. A village-sized nervous system, getting fed the raw grief of an entire planet, on an empty stomach, before it can find its shoes. And the fact that you're still upright and functional and able to think about lunch is not proof that you processed any of it. It's proof you've stopped trying to. The stopping-to-try is not a bug you developed. It's the only thing that lets you stand up in the morning, and nobody thanked you for it, because nobody saw it happen, because it happened inside you every day for years while you assumed everyone else was fine.",
      "I've started calling that thing the Village Brain, this Stone-Age instrument we're all running planet-scale software on, and I know that's a little glib, and I'm going to keep using it, because I need a short name for the gap or the book gets too heavy to carry. Forty tragedies before breakfast. A hundred-and-fifty-person heart doing eight-billion-person work, with no upgrade coming, ever, because the machine is you.",
      '***',
      "So what does a defenseless mind do when it's handed a thing it cannot possibly hold?",
      'It builds a suit.',
      "Not a real one. An improvised one, out of whatever's lying around, the way you'd tape a garbage bag over a broken window because the actual window is not an option today. The suit is made of irony. It's made of the bit, the reflexive joke, the ability to look at a photograph of the end of someone's world and reach for the funny caption before you've decided to reach for anything. Without deciding. It's the dog's three words. It's the meme I sent this morning over an email.",
      "I've started calling it the radiation suit, and I'll keep the name, because that's what it is. When the input is radioactive and there's no lead in the house, you improvise a suit out of jokes, and you put it on because the alternative is standing there bare in front of the reactor, and no one can do that. Not for forty tragedies. Not before coffee. Not day after day for the rest of a life that shows no sign of getting quieter.",
      "I want to be fair to the suit, because the suit is not the villain of this book, or not only. It works. That is precisely the problem, and we'll be sitting with it for the rest of this book: the coping mechanism works, which is exactly why we can't tell it apart from the disease.",
    ],
    forReadersOf: ['Four Thousand Weeks', 'Trick Mirror', 'Albert Camus', 'Viktor Frankl'],
    amazonUrl: 'https://www.amazon.com/dp/B0H9H9BC4B',
    asin: 'B0H9H9BC4B',
    wordCount: '~37,000 words',
    chapterCount: 'Intro + 11 chapters',
    publishedDate: '2026',
    keywords: [
      'This Is Fine book',
      'Colin Klich',
      "The Absurdist's Guide to the Burning Room",
      'absurdism',
      'burnout',
      'doomscrolling',
      'digital noise',
      'cultural criticism',
    ],
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
  {
    slug: 'the-disgraced-son',
    status: 'Published',
    title: 'The Disgraced Son (Legacy Trilogy Book 1)',
    shortTitle: 'The Disgraced Son',
    subtitle: 'Legacy Trilogy · Book 1',
    category: 'fiction',
    genre: 'Epic Fantasy',
    cover: 'https://m.media-amazon.com/images/I/819yhB5AegL.jpg',
    coverAlt: 'Cover of The Disgraced Son (Legacy Trilogy Book 1) by Colin Klich',
    premise:
      'Book I of The Legacy Trilogy. Kael Ashenvane, son of an executed traitor, carries a blood oath to restore his house—or die trying. A complete three-book epic fantasy series.',
    description: [
      'Seven years ago, Lord Edren Ashenvane was executed for treason. His lands were seized. His allies scattered. His fourteen-year-old son watched from the crowd.',
      "Now Kael Ashenvane carries his father's sword, his father's coat, and a blood oath that forbids him from stopping. As a Namesworn—bound to restore his house or die trying—he wanders the realm taking contracts no sane sellsword would touch. Monster nests. Haunted ruins. Creatures that make seasoned fighters walk away.",
      'Each kill earns a story. Each story earns a name.',
      'But fame draws eyes. And there are powerful men who buried secrets with Lord Edren\'s body—men who never expected an Ashenvane to make the world look at that name again. When a dying knight whispers that Kael\'s father "didn\'t fall—he knelt," the quest to clear a traitor\'s name becomes something far more dangerous: the search for why a good man chose to destroy himself.',
      'With a sharp-tongued sellsword, a disgraced scholar, and a thief who trusts nothing but her own hands, Kael climbs from cellar jobs to dragon-slaying—and toward a truth his father bled to bury.',
      'Some legacies are restored. Others must be protected.',
    ],
    excerpt:
      'His father died a traitor. Kael will make the name mean something else—or die wearing it.',
    excerptTitle: 'Chapter 1: The Cellar Job',
    excerptSource: 'Opening excerpt from Book I of The Legacy Trilogy',
    excerptParagraphs: [
      "The cellar stank of rot and fear-piss, the merchant's, not the creatures'. Kael drew Oathkeeper and let his eyes adjust. Overhead, through the floorboards, the merchant's wife was fretting over the inventory. The merchant was fretting over coin.",
      'Below their feet, things with too many legs were eating their grain stores and would eventually get bored and eat something else.',
      'Six silver for the job. Barely worth the walk. But worth the telling, a merchant saved, a creature killed, a name spoken afterward in the right tavern to the right people. That was the economy now. Not gold. Stories.',
      'He went down the stairs.',
      'The first skarvling came from the left, a blur of chitin and venom-wet mandibles, fast enough that he felt it before he saw it. Oathkeeper took it mid-lunge, the blade splitting the skull plate with a crack that echoed off the cellar walls. He kicked the body sideways before its legs stopped twitching and set his feet for the rest.',
      'The rest came.',
      "Three of them, pouring from a gap where the foundation stones had shifted. Their bodies caught the lamplight in segments. Pale, armored, eyeless. They moved wrong. Too many joints working at once, the scuttle of something that had never needed to see.",
      "Kael found the quiet. Not calm, his arms-master had been clear about that, years ago, in a courtyard that didn't exist anymore. Not calm. Just the absence of everything except the next movement.",
      "The nearest skarvling reared and he cut it from mandible to thorax in a single stroke that left chitin fragments spinning in the lamplight. The third and fourth came together, tangling in the narrow space between barrels, their clicking rising into something that was almost language but wasn't. He used the half-second of their collision to step left, pivot, and take the third through the gap between its head plates where the armor was thin as parchment.",
      "The fourth came low and fast from behind the barrels. He turned too late — felt the mandibles clip the sleeve of the coat at the forearm, a half-inch from skin. His back foot caught a broken stave and his weight shifted wrong for one bad instant before training corrected it.",
      "Oathkeeper punched through the thing's body and pinned it to the floor. The mandibles kept working for three seconds after the rest of it stopped.",
      "Silence. Except for the drip of something from the ceiling, a leaking pipe or maybe a barrel cracked by the creatures' burrowing, and the sound of his own breathing settling back to something human.",
      'Four. The merchant had said three. But merchants counted poorly when they were frightened, and frightened was the only thing this one had been since the scratching started beneath his floorboards.',
      'Kael cleaned the blade on a grain sack. Checked the gap in the stonework. No more movement, no sound, the nest likely cleared. The venom on his knuckles burned faintly, a tingling heat that would raise welts by morning. Nothing serious.',
      "The coat, his father's campaign coat, had caught something during the fight. A smear of ichor across the hem where the grey wool dragged the floor. The coat was too long for him. Had been too long for two years now and showed no signs of fitting right. His father had been broader across the shoulders, thicker through the chest. A larger man in every sense that mattered.",
      'Kael wiped the hem against the stone step. The stain spread but lightened.',
      'He climbed the stairs.',
      '***',
      'He was writing his report on the back of the contract slip — four skarvlings, adult, nesting in cellar foundation gap, no viable eggs observed, recommend stonework repair, when the barmaid came back for his empty glass and stopped.',
      "She'd leaned in close to take it — close enough that the breast of the coat was at her eye level, the tallow light falling directly on the fabric. She was looking at where the emblem had been unpicked. The thread-marks were still there if you knew what you were looking at, the ghost of a crest, the outline of a tower and crossed swords that had once meant something in this part of the country.",
      '"Ashenvane," she said.',
      'Not a question. A recognition.',
      "The two sellswords at the fireside bench looked up. One of the merchants' apprentices turned. The noise in the room didn't stop. That would have been dramatic, and drama was for songs. But it shifted. A subtle redistribution of attention, like a current changing direction in a river. People who'd been ignoring him were now specifically choosing to look away.",
      'Kael\'s hand stopped writing. His grip on the pen stayed loose.',
      '"My name is Kael," he said. "I\'m here on guild business."',
      '"Ashenvane," the barmaid said again, quieter now. Not cruel. The opposite, almost. There was something soft in her expression that was worse than cruelty would have been. "Lord Edren\'s boy."',
      "Lord Edren's boy. He was twenty-one years old and carrying a sword and had just killed four things in a basement, and she said it like he was still the child who'd stood in a crowd and watched—",
      "The memory came. His father's hands. Steady on the platform. Not shaking. The smile — half-turned, directed at the crowd but meant for him. Steady hands. Steady.",
      "He'd been fourteen.",
    ],
    series: {
      id: 'legacy-trilogy',
      name: 'The Legacy Trilogy',
      bookNumber: 1,
      totalBooks: 3,
      summary: LEGACY_TRILOGY_SUMMARY,
      totalWords: '~334,000 words',
    },
    forReadersOf: ['The Witcher', 'The Name of the Wind', 'Blood Song'],
    amazonUrl: 'https://www.amazon.com/dp/B0HDJ17D9G',
    asin: 'B0HDJ17D9G',
    wordCount: '~95,000 words',
    chapterCount: '30 chapters',
    publishedDate: '2026',
    keywords: [
      'The Disgraced Son',
      'Legacy Trilogy',
      'Colin Klich',
      'Kael Ashenvane',
      'epic fantasy adventure',
      'wandering hero fantasy',
      'monster hunter sword and sorcery',
      'dragon slayer fantasy',
    ],
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
  {
    slug: 'the-sea-of-storms',
    status: 'Published',
    title: 'The Sea of Storms (Legacy Trilogy Book 2)',
    shortTitle: 'The Sea of Storms',
    subtitle: 'Legacy Trilogy · Book 2',
    category: 'fiction',
    genre: 'Epic Fantasy',
    cover: 'https://m.media-amazon.com/images/I/81sSn-RNJlL.jpg',
    coverAlt: 'Cover of The Sea of Storms (Legacy Trilogy Book 2) by Colin Klich',
    premise:
      'Book II of The Legacy Trilogy. The dragon-slayer legend is a lie, and the sea is the only place left to hide. A complete three-book epic fantasy series.',
    description: [
      "Eight months after Kael Ashenvane watched seven hundred voices roar his father's name back to life, the realm calls him a hero. Kael knows better: the dragon didn't die, his left palm carries the burn, and every song sung about House Ashenvane only pulls dangerous eyes closer to a secret meant to stay buried.",
      'When a dying Vossian messenger reaches shore bearing pre-Sundering coordinates into the lawless Shattered Reach, Kael trades courtly halls for Drownhaven—a floating city of smugglers, sailors, and exiles who owe no allegiance to any crown. There he meets Nephara Solenne, a pirate queen who has guarded the other half of Edren Ashenvane\'s secret alone since she was nineteen.',
      "Apart, each half is only a rumor. Together, they hold something powerful enough to unmake a kingdom—while Lord Protector Corwen's money crosses the water, the ancient seal begins to crack, and the freedom Kael found at sea slips out of reach.",
      "Stay hidden in the life he built, or sail back north to face the war already rising. Kael can't keep both.",
    ],
    excerpt:
      'The dragon-slayer legend is a lie—and the sea is the only place left to hide from it.',
    excerptTitle: "Chapter 1: The Dragon-Slayer's Burden",
    excerptSource: 'Opening excerpt from Book II of The Legacy Trilogy',
    excerptParagraphs: [
      "The banquet hall smelled of too much — too much perfume, too many candles burning from iron chandeliers that could have armed a battalion if someone melted them down, too many people breathing the same heated air and pretending the room was large enough for what they wanted from it. Roses in bowls on every table. Three different kinds of incense competing from braziers along the walls. And beneath it all, beneath the layered assault of Lord Auric's hospitality, the particular warm-skin smell of a hundred bodies in summer finery pressed into a space designed to hold sixty.",
      'Kael stood near the third pillar from the left because the third pillar had the deepest shadow and the clearest sightline to the door.',
      "His father's coat was wrong for this room. Grey campaign wool over travel leathers, the kind of thing a soldier wore on march in autumn, the kind of thing that breathed when the air was cold and suffocated when the air was not. Everyone else was in silks and summer linens — Lord Auric's guests dressed for the coastal heat, all exposed throat and thin fabric, their bodies declaring: I am comfortable here. I belong in this season. The coat said something else. The coat said: I came from somewhere that no longer exists, and I refuse to pretend otherwise.",
      "He hadn't drunk the wine. The cup sat warm in his hand like a prop in a stage-play he hadn't auditioned for but couldn't seem to leave. Good glass. Delicate. The kind that would shatter in a grip that forgot to be careful.",
      '"—and the dragon-slayer himself, our honored guest, a man whose name needs no—"',
      "Lord Auric's voice from the dais. Third speech of the evening. Kael had stopped listening four months ago, in a different hall, in a different province, when the name had gotten too large for the person inside it. Dragon-slayer. The word had a shape now — he could feel it the way you felt an old scar when the weather changed, a pulling along skin that had healed wrong. The dragon had not been slain. The dragon had been driven off by four exhausted people and something like luck, and the Tellings didn't care. The Tellings wanted glory. The Tellings wanted a single figure standing in fire, blade raised, the beast falling. What they got was Kael on his knees coughing blood while the thing fled north trailing smoke and corruption, and Mara shouting obscenities at it as it went, and that made a terrible story. So they fixed it. Everyone fixed it.",
      'Through the tall windows: the harbor. Moonlight on masts. Dozens of them, the rigging between them like scaffolding on an unfinished cathedral, structure without walls, an architecture of rope and tension. The ships were dark except for running lanterns, small yellow points that swayed with a rhythm the banquet didn\'t share. He\'d been watching them all evening. The way they moved against their moorings. The way the ropes held and gave and held again.',
      'Mara appeared at his shoulder the way she always appeared, already there by the time he registered the approach. Flask first. The metal catching candlelight.',
      '"You look like a man contemplating either murder or a very long walk."',
      '"Just the walk."',
      '"That\'s less fun for me." She drank from the flask she hadn\'t offered him. Her eyes moved across the room, the quick sweep, doors and windows and number of armed men, the scout\'s reflex she\'d never dropped and never would. "Aldric found a lord who collects pre-Sundering pottery. He\'s been talking for forty minutes. The lord looks trapped. It\'s beautiful."',
      'Kael\'s mouth pulled at the corner. Not quite a smile. "Sera?"',
      '"Balcony. Third time she\'s circled the room\'s perimeter." Mara\'s voice dropped a register. "She doesn\'t like the attention we\'re drawing. People watching us watch you."',
      'People watching us watch you.',
      "That was the machinery of fame. You didn't just become visible — everyone near you became visible. Mara, Aldric, Sera. They were \"the dragon-slayer's companions\" now in every Telling, reduced to supporting pillars in someone else's story. He knew it ground against Mara's edges. She'd survived the Thornwatch by being invisible, and he'd taken that from her.",
      'The speech ended. Applause filled the hall like heat rising off stone. Lord Auric raised his cup toward the pillar where Kael stood and every head in the room turned.',
      'Every single head.',
      'The coat was too warm. The candlelight pressed against his face like something with weight. He raised his untouched wine in return, the gesture costing nothing, revealing nothing, offering the room exactly what it wanted: a symbol, acknowledging its audience. The crowd exhaled satisfaction.',
      'Then they came.',
    ],
    series: {
      id: 'legacy-trilogy',
      name: 'The Legacy Trilogy',
      bookNumber: 2,
      totalBooks: 3,
      summary: LEGACY_TRILOGY_SUMMARY,
      totalWords: '~334,000 words',
    },
    forReadersOf: ['Red Seas Under Red Skies', 'The Bone Ships', 'Robin Hobb'],
    amazonUrl: 'https://www.amazon.com/dp/B0HJJSJ86V',
    asin: 'B0HJJSJ86V',
    wordCount: '~119,000 words',
    chapterCount: '33 chapters',
    publishedDate: '2026',
    keywords: [
      'The Sea of Storms',
      'Legacy Trilogy Book 2',
      'Colin Klich',
      'nautical maritime fantasy',
      'pirate queen fantasy',
      'epic fantasy sequel',
    ],
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
  {
    slug: 'the-crown-of-ashes',
    status: 'Published',
    title: 'The Crown of Ashes (Legacy Trilogy Book 3)',
    shortTitle: 'The Crown of Ashes',
    subtitle: 'Legacy Trilogy · Book 3',
    category: 'fiction',
    genre: 'Epic Fantasy',
    cover: 'https://m.media-amazon.com/images/I/81LoeNiyvOL.jpg',
    coverAlt: 'Cover of The Crown of Ashes (Legacy Trilogy Book 3) by Colin Klich',
    premise:
      'Book III of The Legacy Trilogy—the epic conclusion. The dragon he never slew is alive, and it is hunting him.',
    description: [
      "Eight years ago, Kael Ashenvane watched his father die on the block as a traitor. Now he wears that father's coat, speaks in that father's voice, and leads a fragile alliance of minor houses by his father's methods: silence, sacrifice carried alone, victory by spectacle.",
      'But the dragon is poisoned by a failing seal beneath the Ashenvane seat, and the scale-pattern branded into Kael\'s palm draws it to every town he stands in. Selwick burned first. More will follow.',
      "Lord Protector Corwen, his father's oldest partner, has a plan. Crown the charming, sincere Lord Tereth. Stage a dragon-slaying that steals Kael's own legend. Outlaw anyone who objects, and own the truth forever.",
      "Every victory Kael wins the old way costs more than the last. A volley at a river ford. A chant on a battlefield that was never true. A fissure opening across the land toward his family's ruined home.",
      "To save the dragon, the vault, and the people who follow him, Kael must find out who he is when he is not his father's son.",
      'Not what it was. What it became.',
    ],
    excerpt: 'The dragon he never slew is alive, and it is hunting him.',
    excerptTitle: 'Chapter 1: The Order',
    excerptSource: 'Opening excerpt from Book III of The Legacy Trilogy',
    excerptParagraphs: [
      '"Pull the garrison at Wetherly south to the Selwick road. Full company. Before dark."',
      "The tent was loud with rain. Kael set the order down and squared its edge to the map beneath it. The motion was automatic and the precision was no use to anyone. Wetherly's garrison was forty men, and the Selwick road ran along open headland with nothing on it taller than a fence.",
      '"Lord Ashenvane." Captain Hale stood at the far corner of the table with his jaw working. "Wetherly is the only screen its granary has. Pull the company and the first band of hungry farmers to find it will have the doors off by morning."',
      '"I know what it screens." Kael moved the next report to the top of the stack. Sera\'s dispatch, her quick angular hand, three more places marked. He read the coordinates and set it aside. "Selwick holds nine hundred people, a harbor wall and one road inland. If that creature comes down the coast again they will need the road kept open and someone standing on it who can count. Grain can be replaced. The men can\'t be spent twice."',
      'Hale opened his mouth. Closed it. Opened it again. "The farmers at Wetherly have children too, my lord. I\'ve bought bread from that granary. I know the woman who keeps the key."',
      '"Then you will tell her yourself that the company comes back as soon as the road is safe. And you will mean it." Kael did not raise his voice. "Captain. I am not asking you to like it. I am asking you to be on the road within the hour."',
      'Hale looked at the map, at the squared stack, at the hand flat on the table. Whatever he had been about to say, he put away unspent.',
      '"Questions are for now." Kael looked up. The tent held seven people and only three of them mattered for this decision: Hale, whose men would march; Aldric, standing near the back wall and silent for twenty minutes; and the messenger at the entrance, whose report had been delivered an hour ago and who had not been told he could go. He was fifteen, perhaps sixteen. His lip was split from the ride and the blood had dried down his chin in a brown line. "Sit," Kael said to him. "Someone get him water."',
      '***',
      'The boy came forward, uncertain of the rules in a place like this, and leaned over the map. He put his finger on the headland and a drop of blood fell from his lip, and then another, and a third, onto the paper. They landed on the coastline where it curved south of Selwick, and the ink beneath them swelled and bled.',
      '"I\'m sorry," the boy said. "I\'m sorry, my lord, I\'ll —"',
      '"Leave it." Kael looked at the drops and did not wipe them away. "Get him a dry blanket and food. He rides back at dawn with our reply."',
      "The boy went out with the adjutant. His blood stayed. Kael looked at the map the way he looked at everything lately, from the inside out. Greymouth, in Sera's black ink, a small cross. Further north the fishing hamlet that was too small for the printed maps, another cross. Now the headland at Orrel Head, under the boy's finger and his blood, a third mark in seven weeks. Each one a little farther south. He knew where he had slept the night before each of them. He did not need the camp book. Vance Cross. The Tamsey ford. The field east of the mill, last night, where the palm had woken him in the dark.",
      "A hard day's ride, each time. A day and a half at the outside.",
      'He moved his left hand across the map and let it rest over the three marks. A man might lean on a table that way. Nobody in the tent looked at it.',
      '"Aldric," he said. "Sera\'s three new sites."',
      'Aldric had been writing in his leather notebook, pen scratching in the lamplight. He capped the ink. "Three places where the leak has come up through the ground. All of them within thirty leagues of Ashenvane lands, and all of them on the line of the old water table, which is what I would expect." He took off his spectacles and cleaned them on his sleeve. "At Harrow Mill the well has turned the color of weak tea. A dog that drank from it lay down and would not get up. At Ferrick, the ewes are lambing wrong. Wool growing inside the mouth. Sera\'s people burned the carcasses and the shepherd would not stay to watch. And the spring below Daw\'s Hill, which has run clear for as long as there has been a Daw\'s Hill, is full of trout. All dead, all facing the same way."',
      '"Which way."',
      '"Uphill." Aldric put the spectacles back on. "The water under the Ashenvane estate is no longer being held. It is going where water goes, and taking what is in it along."',
    ],
    series: {
      id: 'legacy-trilogy',
      name: 'The Legacy Trilogy',
      bookNumber: 3,
      totalBooks: 3,
      summary: LEGACY_TRILOGY_SUMMARY,
      totalWords: '~334,000 words',
    },
    forReadersOf: ['The Legacy Trilogy', 'Epic Fantasy', 'Sieges & Political Intrigue'],
    amazonUrl: 'https://www.amazon.com/dp/B0HRHCQGK7',
    asin: 'B0HRHCQGK7',
    wordCount: '~120,000 words',
    chapterCount: '36 chapters',
    publishedDate: '2026',
    keywords: [
      'The Crown of Ashes',
      'Legacy Trilogy Book 3',
      'Colin Klich',
      'epic fantasy finale',
      'completed fantasy trilogy',
    ],
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
  {
    slug: 'worth-more-when-youre-gone',
    status: 'Published',
    title: "Worth More When You're Gone: The Quiet Economics of Being Invisible at Work",
    shortTitle: "Worth More When You're Gone",
    subtitle: 'The Quiet Economics of Being Invisible at Work',
    category: 'nonfiction',
    genre: 'Workplace & Economics',
    cover: 'https://m.media-amazon.com/images/I/71s-o2RP4WL.jpg',
    coverAlt:
      "Cover of Worth More When You're Gone: The Quiet Economics of Being Invisible at Work by Colin Klich",
    premise:
      "A look at the math and blind spots inside the conference room—what preventive work costs, and what it's worth when you're gone. For readers of Bullshit Jobs, Four Thousand Weeks, and Thinking in Bets.",
    description: [
      "You catch errors before they become incidents. You absorb the friction between teams that stopped talking to each other last spring. From the outside, it looks easy—so the org chart prices it as easy. Then you ask for a raise and hear there's no budget. Then you leave, and the company cheerfully pays $120,400 in one-time replacement costs plus the exact $130,000 salary you asked for to hire someone who doesn't yet know where the folders live.",
      'Skip the outraged LinkedIn thread about "toxic bosses." Worth More When You\'re Gone looks straight at the math and the blind spots inside the conference room—written by someone who has been both the worker nobody noticed and the manager who failed to see her.',
    ],
    highlightsHeading: "Inside, you'll explore",
    highlights: [
      {
        title: 'The Honest Receipt',
        body: 'A check-it-yourself breakdown separating one-time switching costs ($120,425, rounded to $120,400) from recurring payroll.',
      },
      {
        title: 'The Bus Factor Trap',
        body: 'Why hoarding undocumented knowledge feels like armor at twenty-six and turns into a cage at forty-eight.',
      },
      {
        title: "Why Managers Can't Say Yes",
        body: 'Calendar pressure, budget ceilings, and the structural incentives that reward firefighting over prevention.',
      },
      {
        title: "The Economist's Pushback",
        body: "A running debate with Halvorsen—who defends markets, invokes Akerlof's lemons, and wins more rounds than you expect.",
      },
      {
        title: 'Moves Without a VP Title',
        body: 'How to turn preventive work into visible proof, protect your mobility, and read a counteroffer honestly.',
      },
    ],
    chapters: [
      'Chapter 1: The Raise That Never Came',
      'Chapter 2: The Most Expensive Cheap Decision',
      'Chapter 3: Nobody Knows What You Actually Do',
      "Chapter 4: If You're So Valuable, Why Didn't Anyone Notice?",
      'Chapter 5: The Bus Factor of One',
      "Chapter 6: Why Managers Can't Say Yes",
      'Chapter 7: The Economist Is Right',
      'Chapter 8: Appreciation Has Been Outsourced to Compensation',
      'Chapter 9: The Counteroffer Trap',
      'Chapter 10: Ellen',
      'Chapter 11: Appreciation Is Daily, Not Annual',
      'Chapter 12: Designing Companies That Deserve Loyalty',
      'Epilogue',
    ],
    excerpt:
      'The better you are at your job, the less anyone sees what it costs to keep the building running.',
    excerptTitle: 'Chapter 1: The Raise That Never Came',
    excerptSource: 'Opening excerpt from Chapter 1',
    excerptParagraphs: [
      'On a Tuesday in March, she put her resignation letter in the printer tray by the third-floor kitchen. It sat there for forty minutes before anyone noticed. This was, in a way, the problem in miniature.',
      "Not that the letter sat unnoticed — though that's part of it, the small concrete fact of a piece of paper waiting in a place no one walks past anymore, but that the person who wrote it had become the kind of person whose desk you don't walk past. Whose hallway you take the long way around. Not because you're avoiding her. Because the route you take through the building every day, the one your body has memorized, the one that connects the meetings and the coffee and the people whose faces you need to see, doesn't include her desk. She has been excised from the map without anyone drawing a line through her name.",
      "She knew this, obviously. You always know when you've become the person no one walks past. It's not dramatic. It doesn't announce itself. One week your calendar has three meetings a day and the next week it has one and the week after that it has none that anyone actually shows up for. The Slack messages slow down. The questions stop coming. The small, daily acts of inclusion — someone swinging by to ask if you want coffee, someone pulling you into a conversation in the hallway because they want your take — evaporate so gradually you can't point to the day they stopped.",
      "What you can point to is the day you print your resignation letter and realize you're not sure who will find it first. Because you're not sure whose route includes you anymore.",
      'Her manager found it at 10:12 a.m. Twenty-three minutes later, the manager was in her office, door closed, saying the sentence every competent person hears at least once in their working life: "I had no idea you were unhappy."',
      "Let's take that sentence apart, because it does a great deal of heavy lifting and most of it happens underground where no one is required to look at it.",
      '"I had no idea you were unhappy" means: I did not see you. Not in the sense that I failed to notice you were present — I knew you were here, I have seen your reports, I approved your time off in January, but in the sense that I did not look. Looking and seeing are two different actions and only one of them costs attention, and attention is the resource I have the least of, and so I looked at you the way you look at a building you pass every day on your commute. I can confirm it is still standing. I could not tell you what color it is.',
      'She nodded. She said it wasn\'t about being unhappy, which was true, which was the whole problem in five words. She finished her two weeks. She was, to the end, extremely professional about the whole thing.',
      'The company replaced her in nine weeks at a salary thirty percent higher than she\'d been earning. Nobody did this math. Nobody gathered the senior team and said, "We told her we had no budget, and then we found budget for her replacement at one-point-four times her cost, and perhaps we should examine the sentence we just said with our organizational mouth." The budget appeared. The req was approved. The job was posted. A recruiter was retained at fifteen percent of first-year salary. The new hire started in July and spent six months getting up to speed, which means six months of asking questions that she used to answer, pulling files she used to maintain, attending meetings she used to run.',
      'The total cost — recruiter fee, hiring manager time, onboarding, lost productivity during ramp, institutional knowledge gap, overtime for colleagues covering her absence, customer relationships that frayed when she left because she was the one who actually knew the account history — came to something well past a hundred thousand dollars in one-time switching costs. This is not an exaggeration. This is math you can do on a napkin if you\'re willing to count all the costs instead of only the ones that appear in a budget line labeled "Replacement Cost."',
      "The raise she'd asked for was thirty thousand dollars.",
      'I know this because I was her manager.',
      '***',
      'The system cannot see her until she\'s gone. That\'s not a bug. That\'s the architecture.',
    ],
    forReadersOf: ['Bullshit Jobs', 'Four Thousand Weeks', 'Thinking in Bets'],
    amazonUrl: 'https://www.amazon.com/dp/B0H1YJZS2V',
    asin: 'B0H1YJZS2V',
    wordCount: '~48,000 words',
    chapterCount: '12 chapters + Epilogue',
    publishedDate: '2026',
    keywords: [
      "Worth More When You're Gone",
      'Colin Klich',
      'workplace economics',
      'invisible work',
      'employee retention turnover cost',
      'corporate culture',
      'salary negotiation',
      'career nonfiction',
    ],
    progress: 100,
    progressLabel: 'Available on Amazon',
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export function getBookAmazonUrl(book: Book): string {
  return book.amazonUrl || AMAZON_AUTHOR_URL;
}

export function getBookAmazonCta(book: Book): string {
  return book.amazonUrl ? 'Buy on Amazon' : 'Find on Amazon';
}

export function getBooksByCategory(category: BookCategory): Book[] {
  return books.filter((b) => b.category === category);
}

export function getSeriesBooks(seriesId: string): Book[] {
  return books
    .filter((b) => b.series?.id === seriesId)
    .sort((a, b) => (a.series?.bookNumber ?? 0) - (b.series?.bookNumber ?? 0));
}

export function getRelatedBooks(current: Book): Book[] {
  if (current.series) {
    const othersInSeries = getSeriesBooks(current.series.id).filter((b) => b.slug !== current.slug);
    const otherBooks = books.filter((b) => b.series?.id !== current.series?.id);
    return [...othersInSeries, ...otherBooks];
  }
  return books.filter((b) => b.slug !== current.slug);
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
