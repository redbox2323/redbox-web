/* ==========================================================
   RED BOX — STRÁNKA ABOUT US (#/about)
   Texty a fotky stránky. Vykresluje je js/app-v2.js (pages.about).
   ========================================================== */

window.ABOUT = {
  title: "About Us",
  // společná fotka ze studia (stejná jako na české stránce)
  studio: "assets/cz/studio-hero.jpg",

  hero: {
    kicker: "About Red Box Records",
    lines: ["Good music", "starts with", "good chemistry."],
    lead: [
      "We’re Red Box Records. An independent record label and a small creative team of songwriters, musicians and producers across Europe and the United States, with a rather large appetite for music.",
      "We write songs, produce records and develop artists and musical projects across genres, languages and occasionally good judgement."
    ]
  },

  // krátký typografický blok hned pod úvodem
  start: ["Some of us start with a melody.", "Others with a beat, a story or a perfectly unreasonable idea."],
  startEnd: "Somehow, it works.",

  team: {
    kicker: "The people behind the music",
    title: "Our team",
    lead: "Four core members, many more voices. Around this team we work with a wider circle of musicians, singers, lyricists and external collaborators who join us project by project."
  },

  people: [
    {
      name: "Ludwig Smith",
      role: "Creative Lead · Songwriter · Producer",
      place: "Berlin, Germany",
      photo: "assets/about/ludwig-smith.jpg",
      text: [
        "Ludwig has a soft spot for big emotions hiding in small moments. A conversation that ended too soon. A light left on in an empty apartment. The things we almost said.",
        "As the creative lead of Red Box, he develops original concepts, writes songs and lyrics, and shapes the artistic direction of projects across the label. His own music moves between intimate folk, electronic textures and contemporary pop."
      ],
      kicker: "He also has a habit of taking things out of a song until only the important bits remain.",
      link: { label: "Explore Ludwig Smith solo projects", href: "#/artist/ludwig-smith" }
    },
    {
      name: "Maisha Ray",
      role: "Vocalist · Songwriter · Vocal Arranger",
      place: "Paris, France",
      photo: "assets/about/maisha-ray.jpg",
      text: [
        "Maisha can change the meaning of a line simply by changing the way she sings it.",
        "Originally from Los Angeles and rooted in gospel, soul, R&B and jazz, with a natural affinity for electronic music and trip-hop, she brings warmth, instinct and a beautifully unpredictable sense of phrasing to the studio.",
        "Alongside her own music, she contributes vocals, melodies and creative ideas to other Red Box projects, including West Coast Mess."
      ],
      kicker: "She knows exactly when a song needs a little more soul. And when it needs a little less of everything else.",
      link: { label: "Explore Maisha Ray solo projects", href: "#/artist/maisha-ray" }
    },
    {
      name: "Malik Reed",
      role: "MC · DJ · Producer · Vocalist",
      place: "Los Angeles, USA",
      photo: "assets/about/malik.jpg",
      text: [
        "Malik thinks in rhythm.",
        "A loose drum pattern, an unexpected sample, a bassline that sits just behind the beat. He builds tracks from the ground up and has a particularly good ear for the moment when something starts to move.",
        "Behind the decks or in front of the microphone, he moves effortlessly between rap, spoken word and melodic vocals.",
        "The driving force behind West Coast Mess, Malik brings hip-hop, underground electronic music and a healthy disregard for genre boundaries into the Red Box studio."
      ],
      kicker: "He’s usually the first to turn the volume up.",
      link: { label: "Explore West Coast Mess", href: "#/artist/west-coast-mess" }
    },
    {
      name: "Taylor Milles",
      role: "Singer · Songwriter · Guitarist",
      place: "Seattle, USA",
      photo: "assets/about/taylor-milles.jpg",
      text: [
        "Taylor likes his guitars well played, his stories a little complicated and his songs honest.",
        "With roots in Americana, country, folk and rock, he brings an instinctive understanding of live instruments, storytelling and the quiet power of a well-placed guitar part.",
        "Beyond his own records, Taylor contributes to songwriting, guitar arrangements and acoustic production across the label."
      ],
      kicker: "He firmly believes that most problems can be solved with the right guitar. He may be right.",
      link: { label: "Explore Taylor Milles & Friends", href: "#/artist/taylor-milles" }
    }
  ],

  sounds: {
    kicker: "Many sounds. One Red Box.",
    title: "We’ve never been particularly good at sticking to one genre.",
    punch: "In fact, we’ve stopped trying.",
    text: [
      "Our catalogue ranges from alternative rock and intimate songwriting to soul, hip-hop, electronic music, children’s songs and contemporary meditation music.",
      "Some projects grow around a distinctive artistic personality. Others begin with a concept, a story or a simple question: what would that sound like?"
    ],
    together: "And our best ideas rarely come from one person. They come from the room: a melody meets a beat, a story meets a voice, somebody says “what if…” and everybody leans in.",
    rbm: "Red Box Music is our collective creative project. It gives us the freedom to explore musical ideas beyond our individual artist identities, from playful songs for children to experimental albums and music in different languages. It’s where some of our most unexpected ideas find a home.",
    link: { label: "Discover Red Box Music", href: "#/artist/red-box-music" }
  },

  limits: {
    kicker: "Our philosophy",
    title: "Music without limits.",
    lines: ["No genre police.", "No borders.", "No age limit.", "No algorithm telling us what to write."],
    cols: [
      { h: "Without limits", t: "For us, Music without limits means freedom. A soul ballad can sit next to a children’s song, a meditation album next to a hip-hop record. We write in different languages, for different ages and different moods, and we follow the song wherever it wants to go." },
      { h: "Fair to music", t: "We believe music should be heard because it moves people, not because it fits a playlist formula or a big marketing budget. As an independent label we give small authors and unusual ideas the same care as anything else, and we measure success by songs people come back to, not just by numbers." },
      { h: "Human at heart", t: "We use every modern technology available to us, from digital production to AI-assisted tools. They help us experiment and get things right. But the idea, the story and the soul of every song are always ours." }
    ],
    questions: ["Does it feel right?", "Would we play it again?"]
  },

  outro: {
    title: "This is where it all comes together.",
    text: "Different backgrounds. Different tastes. Occasionally very different opinions about the snare drum.",
    punch: "One shared love of making music.",
    sign: "Red Box Records.",
    link: { label: "Get in touch", href: "#/contact" }
  },

  // poctivá poznámka o uměleckých identitách (lze smazat nebo upravit)
  // prázdné = nezobrazí se. Původní text:
  // "Ludwig Smith, Maisha Ray, Malik Reed and Taylor Milles are artistic identities developed by the Red Box creative team. The portraits and studio photographs are a visual interpretation of the Red Box world."
  note: ""
};
