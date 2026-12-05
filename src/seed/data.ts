export const genres = ['Drama', 'Comedy', 'Romance', 'Mystery', 'Documentary'] as const

export const critics = ['Clara Bennett', 'Marcus Hale', 'Priya Nair', 'Tomás Ruiz', 'Hannah Okafor'] as const

export const stills = {
  harbor: {
    file: 'the-quiet-harbor.jpg',
    alt: 'A woman stands on a stone pier at dusk, looking toward a lit lighthouse across the water',
  },
  shelter: {
    file: 'one-stop-away.jpg',
    alt: 'Two older women sit in a coastal bus shelter beside a winding road',
  },
  lanterns: {
    file: 'lanterns-in-the-rain.jpg',
    alt: 'A man walks down a rain-soaked alley strung with glowing paper lanterns',
  },
  ferry: {
    file: 'the-evening-ferry.jpg',
    alt: 'Passengers lean on the rail of a wooden ferry deck at sunset',
  },
  cafe: {
    file: 'table-for-two.jpg',
    alt: 'A young woman and an older man share coffee at a café window table',
  },
  street: {
    file: 'when-morning-comes.jpg',
    alt: 'A lone figure walks a cobbled street toward the harbour at dawn',
  },
} as const

type Still = keyof typeof stills
type Genre = (typeof genres)[number]
type Critic = (typeof critics)[number]

export type SeedReview = {
  critic: Critic
  headline: string
  body: string[]
  spoilers?: string[]
  scores?: { overall: number; story?: number; performances?: number; visuals?: number }
}

export type SeedMovie = {
  title: string
  releaseYear: number
  genre: Genre
  runtime: number
  still: Still
  synopsis: string
  editorNote?: string
  reviews: SeedReview[]
}

export const movies: SeedMovie[] = [
  {
    title: 'The Quiet Harbor',
    releaseYear: 2026,
    genre: 'Drama',
    runtime: 104,
    still: 'harbor',
    synopsis:
      'Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.',
    editorNote:
      'Our pick of the month: a patient, salt-worn drama that trusts its silences. See it on the biggest screen you can find.',
    reviews: [
      {
        critic: 'Clara Bennett',
        headline: 'Where the tide keeps secrets',
        body: [
          'With salt in its air and grief at its heart, The Quiet Harbor finds poetry in a lighthouse keeper’s daily rituals. A cache of unsent letters draws her back into the life of the town she left behind. Small gestures carry the story, while the patient camera lets sea and silence say what its characters cannot.',
        ],
        spoilers: [
          'The final letter is from her younger self, posted the week she left. The film never shows her reading it aloud; we only see the lamp turn on, a beat later than usual.',
        ],
        scores: { overall: 4, story: 4.5, performances: 4, visuals: 3.5 },
      },
    ],
  },
  {
    title: 'One Stop Away',
    releaseYear: 2025,
    genre: 'Comedy',
    runtime: 92,
    still: 'shelter',
    synopsis:
      'Two rival neighbours stranded at a clifftop bus shelter discover the timetable was never the problem.',
    editorNote: 'A small, warm comedy that earns every laugh. Bring a parent.',
    reviews: [
      {
        critic: 'Marcus Hale',
        headline: 'A two-hander with perfect timing',
        body: [
          'Almost the entire film happens on one bench, and it never feels small. The leads trade barbs with the ease of people who have been arguing for forty years, and the script knows exactly when to let the sea wind interrupt them.',
        ],
        scores: { overall: 4, story: 3.5, performances: 4.5, visuals: 3.5 },
      },
      {
        critic: 'Priya Nair',
        headline: 'Gentle, funny, slightly too tidy',
        body: [
          'One Stop Away is a pleasure while it lasts. The last act ties its bows a little too neatly, but the performances are generous enough to forgive it.',
        ],
        spoilers: ['The bus does come — and neither of them gets on it.'],
        scores: { overall: 3.5, story: 3, performances: 4, visuals: 3.5 },
      },
    ],
  },
  {
    title: 'Lanterns in the Rain',
    releaseYear: 2025,
    genre: 'Drama',
    runtime: 111,
    still: 'lanterns',
    synopsis:
      'On the night of a lantern festival, a night-shift doctor retraces the route of a patient who vanished.',
    reviews: [
      {
        critic: 'Tomás Ruiz',
        headline: 'A city lit from the inside',
        body: [
          'Shot almost entirely after dark, Lanterns in the Rain glows. Its mystery is slight, but its sense of place — wet stone, paper light, distant music — is unforgettable.',
        ],
        scores: { overall: 4, story: 3, performances: 3.5, visuals: 5 },
      },
      {
        critic: 'Hannah Okafor',
        headline: 'Beautiful, and a little lost',
        body: [
          'Every frame could hang on a wall, but the story wanders as much as its heroine does. Worth seeing for the atmosphere alone.',
        ],
        scores: { overall: 3, story: 2.5, performances: 3.5, visuals: 4.5 },
      },
    ],
  },
  {
    title: 'The Evening Ferry',
    releaseYear: 2024,
    genre: 'Drama',
    runtime: 98,
    still: 'ferry',
    synopsis:
      'Strangers on the last crossing of the season share stories as the weather closes in.',
    reviews: [
      {
        critic: 'Clara Bennett',
        headline: 'An anthology that finds its sea legs',
        body: [
          'Some of these stories land harder than others, but the ferry itself — creaking, lamplit, slowly emptying — holds the film together.',
        ],
        scores: { overall: 3.5, story: 3, performances: 3.5, visuals: 4 },
      },
    ],
  },
  {
    title: 'Table for Two',
    releaseYear: 2023,
    genre: 'Comedy',
    runtime: 95,
    still: 'cafe',
    synopsis:
      'A food critic and the retired chef she once panned are forced to share a booth during a citywide blackout.',
    reviews: [
      {
        critic: 'Marcus Hale',
        headline: 'Pleasant company, thin menu',
        body: [
          'The chemistry is real and the dialogue often sparkles, but the film runs out of things to say well before the lights come back on.',
        ],
        scores: { overall: 3, story: 2.5, performances: 3.5, visuals: 3 },
      },
    ],
  },
  {
    title: 'When Morning Comes',
    releaseYear: 2024,
    genre: 'Drama',
    runtime: 101,
    still: 'street',
    synopsis:
      'A baker walks the same harbour street every dawn, until the morning someone walks it with him.',
    editorNote: 'Full review coming soon. Our first impressions are below.',
    reviews: [
      {
        critic: 'Priya Nair',
        headline: 'First impressions from the festival',
        body: [
          'A quiet, observant film that we want to sit with before scoring. Early notes: beautifully shot, and the lead performance is something special.',
        ],
      },
    ],
  },
  {
    title: 'The Last Intermission',
    releaseYear: 2025,
    genre: 'Drama',
    runtime: 118,
    still: 'harbor',
    synopsis:
      'On the final night of a seaside cinema, its projectionist screens the film he has hidden for thirty years.',
    reviews: [
      {
        critic: 'Hannah Okafor',
        headline: 'A love letter that knows its limits',
        body: [
          'Films about the magic of cinema can curdle into nostalgia. This one stays honest, and its final reel is genuinely moving.',
        ],
        scores: { overall: 4.5, story: 4.5, performances: 4, visuals: 4.5 },
      },
    ],
  },
  {
    title: 'A Small Delay',
    releaseYear: 2024,
    genre: 'Comedy',
    runtime: 88,
    still: 'shelter',
    synopsis: 'A wedding party misses the only bus to the island, and the groom isn’t on board.',
    reviews: [
      {
        critic: 'Tomás Ruiz',
        headline: 'Farce with a soft centre',
        body: [
          'The gags come fast and the cast clearly had fun. It is slight, but it never outstays its welcome.',
        ],
        scores: { overall: 3.5, story: 3, performances: 4, visuals: 3 },
      },
    ],
  },
  {
    title: 'Paper Lanterns at Noon',
    releaseYear: 2023,
    genre: 'Romance',
    runtime: 106,
    still: 'lanterns',
    synopsis:
      'Two lantern-makers from competing workshops fall for each other in the week before the festival.',
    reviews: [
      {
        critic: 'Clara Bennett',
        headline: 'Sweet, slow and sincere',
        body: [
          'Its pace will test some viewers, but the craft scenes are hypnotic and the romance is played with real restraint.',
        ],
        scores: { overall: 3.5, story: 3, performances: 3.5, visuals: 4.5 },
      },
    ],
  },
  {
    title: 'The Second Ferry',
    releaseYear: 2022,
    genre: 'Mystery',
    runtime: 109,
    still: 'ferry',
    synopsis:
      'A passenger insists there was a second ferry that night. The harbour log says otherwise.',
    reviews: [
      {
        critic: 'Marcus Hale',
        headline: 'A tidy puzzle box',
        body: [
          'The mystery mechanics are clever and fairly played, even if the characters are thinner than the plot.',
        ],
        spoilers: ['The second ferry is the same boat — logged twice by a harbourmaster covering his own absence.'],
        scores: { overall: 3.5, story: 4, performances: 3, visuals: 3.5 },
      },
    ],
  },
  {
    title: 'Winter in Room 4',
    releaseYear: 2025,
    genre: 'Romance',
    runtime: 97,
    still: 'cafe',
    synopsis:
      'Snowed into a guesthouse, a widowed translator and a touring pianist trade languages and lessons.',
    reviews: [
      {
        critic: 'Priya Nair',
        headline: 'A chamber piece in a minor key',
        body: [
          'Two fine performances in one small room. It is sad and funny in equal measure, and wiser than it first appears.',
        ],
        scores: { overall: 4, story: 3.5, performances: 4.5, visuals: 3.5 },
      },
    ],
  },
  {
    title: 'After the Credits',
    releaseYear: 2026,
    genre: 'Documentary',
    runtime: 84,
    still: 'street',
    synopsis:
      'The staff of a small-town cinema spend its last summer deciding what the building should become.',
    reviews: [
      {
        critic: 'Hannah Okafor',
        headline: 'A town talks to itself',
        body: [
          'An unshowy, affectionate documentary about the places that hold communities together, and what happens when they go.',
        ],
        scores: { overall: 4, story: 3.5, performances: 4, visuals: 3.5 },
      },
    ],
  },
  {
    title: 'Salt and Static',
    releaseYear: 2024,
    genre: 'Documentary',
    runtime: 79,
    still: 'harbor',
    synopsis: 'The last coastal radio operators on the northern isles keep listening for ships.',
    reviews: [
      {
        critic: 'Tomás Ruiz',
        headline: 'Listening as an act of care',
        body: [
          'Minimal and meditative, built almost entirely from sound. Not for everyone, but haunting if you surrender to it.',
        ],
        scores: { overall: 3.5, story: 3, performances: 3.5, visuals: 4 },
      },
    ],
  },
  {
    title: 'The Long Way to Brindle',
    releaseYear: 2023,
    genre: 'Comedy',
    runtime: 101,
    still: 'shelter',
    synopsis:
      'Three estranged sisters take the slow road to scatter their father’s ashes, and every bus is the wrong one.',
    reviews: [
      {
        critic: 'Clara Bennett',
        headline: 'A road movie without a car',
        body: [
          'Messy, loud and often very funny. The sisters feel lived-in, and the final stop earns its tears.',
        ],
        scores: { overall: 3.5, story: 3.5, performances: 4, visuals: 3 },
      },
    ],
  },
  {
    title: 'North of the Pier',
    releaseYear: 2022,
    genre: 'Drama',
    runtime: 112,
    still: 'ferry',
    synopsis:
      'A fisherman’s son must decide whether to sell the boat that has kept his family afloat for three generations.',
    reviews: [
      {
        critic: 'Marcus Hale',
        headline: 'Weathered and honest',
        body: [
          'Familiar beats, but played with conviction. The scenes at sea are some of the most convincing in recent memory.',
        ],
        scores: { overall: 3, story: 2.5, performances: 3.5, visuals: 4 },
      },
    ],
  },
  {
    title: 'A House with Blue Shutters',
    releaseYear: 2025,
    genre: 'Romance',
    runtime: 103,
    still: 'street',
    synopsis:
      'An architect returns to restore her grandmother’s house and finds the neighbour has been tending it all along.',
    reviews: [
      {
        critic: 'Hannah Okafor',
        headline: 'Comfort viewing, done well',
        body: [
          'You know where this is going from the first shot. It gets there with charm and a lovely sense of light.',
        ],
        scores: { overall: 3, story: 2.5, performances: 3.5, visuals: 4 },
      },
    ],
  },
  {
    title: 'The Night Archivist',
    releaseYear: 2026,
    genre: 'Mystery',
    runtime: 115,
    still: 'lanterns',
    synopsis:
      'Cataloguing a dead novelist’s papers, an archivist finds a chapter describing events that haven’t happened yet.',
    reviews: [
      {
        critic: 'Priya Nair',
        headline: 'Literary, eerie, very nearly great',
        body: [
          'A slow-burn mystery with an excellent central performance. The ending divides, but the journey is gripping.',
        ],
        spoilers: [
          'The final chapter is written in the archivist’s own handwriting — the film leaves open whether she wrote it.',
        ],
        scores: { overall: 4, story: 4, performances: 4.5, visuals: 3.5 },
      },
    ],
  },
  {
    title: 'Small Hours',
    releaseYear: 2023,
    genre: 'Drama',
    runtime: 94,
    still: 'cafe',
    synopsis: 'A late-night café, its insomniac regulars, and the waitress who knows all their orders.',
    reviews: [],
  },
]
