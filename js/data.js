/* ==========================================================
   RED BOX — DATA WEBU
   Tady se edituje veškerý obsah. Popis polí je v README.md.
   ========================================================== */

window.SITE = {
  // true = tlačítko Buy jde přes vlastní pokladnu (Stripe -> Printful). false = odkazy "url" (Wix).
  "checkout": true,
  "name": "RED BOX",
  "sub": "records",
  "tagline": "Independent record label & music production.",
  "services": "Production, songwriting, lyrics, arrangement, dramaturgy, remastering.",
  "claim": "Music without limits.",
  // e-mail je schovaný před roboty: base64 z adresy pozpátku. Nový kód: btoa("adresa".split("").reverse().join(""))
  "emailCode": "bW9jLmxpYW1nQHNkbnVvcy54b2JkZXI=",
  "socials": {
    "instagram": "https://www.instagram.com/redboxrecords.music/",
    "facebook": "",
    "youtube": "",
    "tiktok": "",
    "spotify": ""
  },
  "currency": "Kč",
  "player": "spotify",
  "contactFormEndpoint": "/api/contact",
  // Ruční výběr desek do rolleru na úvodní stránce (pořadí = pořadí v rolleru). Ostatní řazení to neovlivní.
  "featured": [
    "love-in-loops",
    "connections",
    "system-songs",
    "power-of-gravity",
    "friendly-fire"
  ],
  "heroVideo": "",
  "heroPoster": "",
  "topLyrics": [
    "1MtznEC728thv1wtO0UNHO",
    "5TGOFtDJNk5NShoixHMDt3",
    "3Y2C3VaGYRuztGyPuF7qYa",
    "6BzjWyM9NdBE2R1SV51Zax",
    "1ykoRPNF0wUPc1NRxDHOok",
    "1137xpbSyx6JjJqwpd3UFL",
    "07GsjiZnPDJ8p4NH0UzR37",
    "6fG3qIm7rWtJWshKQ6AceJ",
    "4LTMYO3jzyjKuJGmHTV0ei",
    "1yg1fVnM0Ld7lxClPjhJKh"
  ]
};
// topLyrics – žebříček „Most popular“ na stránce Lyrics (Spotify ID skladeb, v tomto pořadí).
//   Ta jarní obloha, Balóny, Zjevení, Where the Mountains Meet the Sky, No Parade for This,
//   City Is Burnin', Don't Tell Me To Calm Down, Easy, Above, I Don't Know Why
// featured   – slugy desek pro hero na úvodní stránce, např. ["connections", "jak-se-mi-to-mohlo-stat"].
//              Prázdné = nejnovější deska od každého umělce. Za deskou je velká fotka umělce
//              (ARTISTS[].hero, jinak .header); desce lze dát vlastní obrázek polem "heroImage": "assets/...jpg".
//              Barva se bere z obalu (u bledého obalu červená labelu), vlastní: "color": "#1d3c8f".
// heroVideo  – (jen interaktivní verze) cesta k videu na pozadí, např. "assets/hero.mp4".
//              Prázdné = prolínají se fotky umělců. heroPoster = obrázek, než se video načte.

window.ARTISTS = [
  {
    "slug": "maisha-ray",
    // profiles = další oficiální profily jen pro vyhledávače (JSON-LD sameAs), na stránce se nezobrazují; ikony na stránce jsou v socials
    "profiles": ["https://music.apple.com/artist/maisha-ray/1789527306", "https://music.youtube.com/channel/UCR6Zz32QdaxS3bRkvdXCFWw"],
    "name": "Maisha Ray",
    "activeSince": 2015,
    "tagline": "Soul voice from Los Angeles — R&B, trip hop, jazz.",
    "genres": [
      "R&B",
      "Soul",
      "Trip Hop",
      "Electronic",
      "Hip-Hop",
      "Jazz"
    ],
    "origin": "Los Angeles, CA",
    "claim": "Life. Light. Quiet strength.",
    "line": {"text": "I choose my gravity. The weight I trust.", "track": "262Zku6yWxOL3lp1vwFJXv"},
    "intro": "There's something about the way Maisha Ray sings that makes a song feel like a conversation you weren't quite ready to have. She blends soul, R&B, jazz and electronic music into songs about desire, independence and the quiet strength of feeling deeply.",
    "story": [
      "Her name is a small poem in itself. Maisha means “life” in Swahili, and a ray is a beam of light. Life and light run through everything she makes: hope, memory, inner energy, and sometimes just the way late-afternoon sun falls across a café table. Her voice is warm, velvety and slightly smoky, and it rarely needs to be loud. More often it sounds like she's singing to just one person. Usually you.",
      "Her roots are in soul, gospel, jazz and R&B, but she has never been afraid of machines. Deep basslines, hypnotic beats, warm synths and layered harmonies give her songs a space where a very human voice can glow against cooler electronic textures. It's music for dancing, for headphones on a night train, for staring out of a window and thinking about someone.",
      "She writes about what happens between people, often without words: attraction, touch, distance, trust and the courage to let someone go. And about the complicated business of being a woman on her own terms. Tender and strong, sensual and spiritual, close and independent, all at once. She doesn't try to resolve those contradictions. She sings them. Lately her songs have moved from big themes to tiny moments: a stranger on the last train home, a familiar perfume in an unfamiliar city, the strange intimacy of being alone among millions.",
      "With West Coast Mess, Maisha reveals another side of herself. She arrived as a regular guest, helped shape the collective's sound and grew into its most distinctive voice next to Malik Reed. Fiercer, more outspoken, occasionally furious. Just as honest. Whatever the setting, she has a gift for making something deeply personal feel like it happened to you. Originally from Los Angeles, Maisha now lives in Paris."
    ],
    "backstage": [
      {
        "k": "Name means",
        "v": "Life + a ray of light"
      },
      {
        "k": "Start with",
        "v": "I Don’t Know Why",
        "play": "1yg1fVnM0Ld7lxClPjhJKh"
      },
      {
        "k": "Best heard",
        "v": "Headphones, last train home"
      },
      {
        "k": "Signature line",
        "v": "“My silence is not a question. My softness is not a sign.”"
      },
      {
        "k": "Two sides",
        "v": "Solo: looking inward. With WCM: looking out at the world."
      },
      {
        "k": "Lives in",
        "v": "Paris (originally from Los Angeles)"
      }
    ],
    "socials": {
      "instagram": "https://www.instagram.com/maisharay.music/",
      "spotify": "https://open.spotify.com/artist/2sN07rDQ7nwypg5BFqNYg2",
      "apple": "",
      "amazon": "",
      "youtube": "",
      "bandcamp": "",
      "facebook": "",
      "tiktok": ""
    },
    "spotify": "2sN07rDQ7nwypg5BFqNYg2",
    "photo": "assets/artists/maisha-ray-card.jpg?v=7",
    "header": "assets/artists/maisha-ray-header.jpg",
    "hero": "assets/artists/maisha-ray-hero.jpg",
    "avatar": "assets/artists/maisha-ray-avatar.jpg?v=7",
    "popular": [
      "1yg1fVnM0Ld7lxClPjhJKh",
      "262Zku6yWxOL3lp1vwFJXv",
      "5YIw9twrrUamKBu2ktYi1P",
      "3It4rn8i7lt8ARZmGyg6I1",
      "7jsyolQ2K5mjpjMa3dBYh1"
    ]
  },
  {
    "slug": "west-coast-mess",
    "profiles": ["https://music.apple.com/artist/west-coast-mess/1790834434", "https://music.youtube.com/channel/UC5smRK181tCO8BBeLeFBIDw"],
    "name": "West Coast Mess",
    "activeSince": 2013,
    "short": "WCM",
    "tagline": "Genre-blending rap collective. Play it loud, brother!",
    "genres": [
      "Hip-Hop",
      "Rap",
      "Rock",
      "Blues",
      "Reggae",
      "Electronic"
    ],
    "origin": "Long Beach / L.A., CA",
    "claim": "Beautiful melodies. Ugly sounds. Brutal truth.",
    "line": {"text": "Don’t tell me to calm down. I’ve seen too much.", "track": "07GsjiZnPDJ8p4NH0UzR37"},
    "intro": "West Coast Mess is exactly what happens when you put a roomful of musicians with very different record collections together and let them get on with it. Straight out of L.A., they mix hip-hop, blues, rock, reggae and electronics into loud, honest and often funny songs about staying human in a messy world.",
    "story": [
      "Born out of the musical and street-level melting pot of Los Angeles, WCM brings together rappers, singers, DJs, instrumentalists and producers from hip-hop, rock, blues, reggae, dub and electronic music. Rap sits at the heart of it, but as a way of talking, not a fence.",
      "At the core are two voices. Malik Reed, MC, DJ and producer, with an instinct for rhythm and a sharp eye for what's going on around him. And Maisha Ray, who started out as a regular guest and grew into the collective's most distinctive voice. Her soulful vocals can bring tenderness, defiance or a little trouble to almost any beat. Around them, an ever-changing circle of musicians keeps things unpredictable. Hard rhythms meet beautiful melodies. Confrontation meets vulnerability.",
      "It started with street stories, humour and a lot of blues. Then the collective turned to human weaknesses and everyday struggle, to war and power, to the anxiety and noise of life online, and finally to the systems quietly running all of us: algorithms, surveillance, manipulation, hypocrisy. The world around us, the world inside us, the world that controls us. Every album is its own statement, and the subject decides the sound.",
      "There's anger in the music, but also humour, compassion and a stubborn affection for the imperfect humans caught up in it all. Heavy bass. Dirty guitars. Clever beats. A few inconvenient truths. And every now and then, a damn good reason to dance."
    ],
    "backstage": [
      {
        "k": "The core",
        "v": "Malik Reed & Maisha Ray + an ever-changing crew"
      },
      {
        "k": "Start with",
        "v": "City Is Burnin’",
        "play": "1137xpbSyx6JjJqwpd3UFL"
      },
      {
        "k": "Best heard",
        "v": "Loud. Car windows down."
      },
      {
        "k": "House rule",
        "v": "Don't shoot the messenger. Hear the message."
      },
      {
        "k": "Three chapters",
        "v": "The world around us → inside us → that controls us"
      }
    ],
    "socials": {
      "instagram": "https://www.instagram.com/westcoast.mess/",
      "spotify": "https://open.spotify.com/artist/7sw7C6YjI8MXM2QzZWgn0y",
      "apple": "",
      "amazon": "",
      "youtube": "",
      "bandcamp": "",
      "facebook": "",
      "tiktok": ""
    },
    "spotify": "7sw7C6YjI8MXM2QzZWgn0y",
    "photo": "assets/artists/west-coast-mess-card.jpg?v=7",
    "header": "assets/artists/west-coast-mess-header.jpg",
    "hero": "assets/artists/west-coast-mess-hero.jpg?v=6",
    "avatar": "assets/artists/west-coast-mess-avatar.jpg?v=7",
    "popular": [
      "1137xpbSyx6JjJqwpd3UFL",
      "07GsjiZnPDJ8p4NH0UzR37",
      "5ZbZ7N1w2Z4gg8o28EJdUN",
      "1nMaD8AnnLej41vCdzPNdx",
      "4clodCAF5QovrTO824ehSE"
    ]
  },
  {
    "slug": "taylor-milles",
    "profiles": ["https://music.apple.com/artist/taylor-milles-friends/1792338803", "https://music.youtube.com/channel/UCWfHVd-V-o7FI_M35hSS6PQ"],
    "name": "Taylor Milles",
    "activeSince": 2011,
    "tagline": "Americana folk-rock with worn guitars and honest words.",
    "genres": [
      "Americana",
      "Folk",
      "Country",
      "Rock"
    ],
    "origin": "Seattle, WA",
    "claim": "American roots. Human stories.",
    "line": {"text": "Everybody loves the uniform, till the man inside comes home.", "track": "1ykoRPNF0wUPc1NRxDHOok"},
    "intro": "Taylor Milles grew up where the forests east of Seattle seem endless and the rain gives you plenty of time to think. His songs blend folk, country, blues and rock into honest stories about ordinary people carrying extraordinary things. Worn guitars, a weathered voice, and a romantic he'd never admit to being.",
    "story": [
      "Taylor Milles was born in the foothills of the Cascade Mountains, east of Seattle, Washington. You can still hear that country in his songs: rivers and back roads, North Bend and Roslyn, small towns and the long stretches of silence between them. Nature here is not a postcard. It's where you go to breathe, to think, and to find your way back to yourself.",
      "He writes about ordinary people carrying extraordinary things. Fathers who never quite learned how to say I love you. Women who held everything together. The weight of a promise, the price of pride, and the peculiar freedom of driving somewhere with half a tank, a full heart and Springsteen on the radio. Over the years his songs have travelled from the open road inward: to faith and doubt, to being a man without the poses, to family and home, and to the wounds that fathers pass on to their sons.",
      "His sound lives somewhere between American folk storytelling, the melancholy of country and the rougher edges of Seattle rock. Acoustic and electric guitars, banjo, harmonica, and a voice that's been through some stuff. Songs that respect tradition without asking its permission.",
      "Taylor rarely plays alone. On stage and in the studio he performs with his band, Taylor Milles & Friends, and singers and pickers keep dropping by, each of them leaving a mark on the record. On With My Family it was the Tumble Brothers, a crew of seasoned traditional Americana players who brought a warm acoustic sound and a handful of new ideas. There's a romantic in Taylor Milles, though he'd probably be the last to admit it. Give him a guitar and a little time. He'll tell you eventually."
    ],
    "backstage": [
      {
        "k": "Home turf",
        "v": "The Cascade Mountains, Washington"
      },
      {
        "k": "Start with",
        "v": "Where the Mountains Meet the Sky",
        "play": "6BzjWyM9NdBE2R1SV51Zax"
      },
      {
        "k": "Best heard",
        "v": "Half a tank, long road, no hurry"
      },
      {
        "k": "On the car radio",
        "v": "Springsteen"
      },
      {
        "k": "Friends on the records",
        "v": "Tumble Brothers, Buck Sawyer, Daisy Lynne, Maggie Rae, Roy Bennett, Claire D."
      }
    ],
    "socials": {
      "instagram": "https://www.instagram.com/taylormilles.music/",
      "spotify": "https://open.spotify.com/artist/6OXSKAP9W5H5B4pRuTdBLE",
      "apple": "",
      "amazon": "",
      "youtube": "",
      "bandcamp": "",
      "facebook": "",
      "tiktok": ""
    },
    "spotify": "6OXSKAP9W5H5B4pRuTdBLE",
    "photo": "assets/artists/taylor-milles-card.jpg?v=7",
    "header": "assets/artists/taylor-milles-header.jpg",
    "hero": "assets/artists/taylor-milles-hero.jpg",
    "avatar": "assets/artists/taylor-milles-avatar.jpg?v=7",
    "popular": [
      "6BzjWyM9NdBE2R1SV51Zax",
      "1ykoRPNF0wUPc1NRxDHOok",
      "1H86obTaicerkX1zopuaQq",
      "6ijBZYTmhWEJxWA5ltml3m",
      "5Tw9pS6AGQQtJ6ED8ztr93"
    ]
  },
  {
    "slug": "ludwig-smith",
    "profiles": ["https://music.apple.com/artist/ludwig-smith/1793107546", "https://music.youtube.com/channel/UCUp5uZ2sQOzZHU1wbi6-K3w"],
    "name": "Ludwig Smith",
    "activeSince": 2010,
    "tagline": "Songwriter and storyteller between folk, pop and electro.",
    "genres": [
      "Folk",
      "Pop",
      "Electro",
      "Ballads"
    ],
    "origin": "",
    "claim": "Write small. Mean big.",
    "line": {"text": "Inside your gaze, the storm can rest.", "track": "4LTMYO3jzyjKuJGmHTV0ei"},
    "intro": "Ludwig Smith has always been fascinated by how much of a life can fit into a few lines of a song. He moves between folk, pop, dreamy ballads and hypnotic electronics, writing simple-looking songs that quietly open into big questions about love, loneliness and how far we'll go just to feel close to someone.",
    "story": [
      "A missed train. An empty chair. Two people standing a little too close. In Ludwig's hands, the smallest moments have a way of opening up into questions about love, time, belonging and what remains of us in the lives of others. His lyrics seem disarmingly simple: a few familiar words, a melody you can sing almost immediately. And then, somewhere around the third listen, a line you barely noticed begins to mean something entirely different.",
      "He never starts with a genre. He starts with a feeling, a story or a question, and then goes looking for the music it needs. So one album is tender and acoustic, another is dreamy alternative pop, another is soft, dreamy indie electronica that glows like the lights just came on, and another a trip through breakbeats into strange, unseen worlds. What holds it all together is a strong melody, an emotional voice and the sense that every song has something to say.",
      "If there is one thread running through all of it, it is connection. The wish to love and be loved, to understand and be understood, to stop feeling separate from the world. His songs have travelled from big romantic vows through joy, consciousness and loneliness to quieter, more grown-up encounters between people, lately with fewer instruments and more room for the song itself. And for all the melancholy, there's plenty of play, irony and the simple pleasure of moving to a beat.",
      "At heart, he's an incurable romantic with a healthy interest in the mysteries of being human. Living among Berlin's community of musicians, he also writes and produces for other artists across a remarkably wide range of genres. He likes to leave a little room in every song for the listener's own story."
    ],
    "backstage": [
      {
        "k": "Motto",
        "v": "Write small. Mean big."
      },
      {
        "k": "Start with",
        "v": "Easy",
        "play": "6fG3qIm7rWtJWshKQ6AceJ"
      },
      {
        "k": "Best heard",
        "v": "On the third listen. That's when it gets you."
      },
      {
        "k": "The big theme",
        "v": "Connection"
      },
      {
        "k": "Pick your mood",
        "links": [
          [
            "Feel → Eternal Love",
            "#/release/eternal-love"
          ],
          [
            "Dream → Turn the Lights On",
            "#/release/turn-the-lights-on"
          ],
          [
            "Explore → Into Unseen Worlds",
            "#/release/into-unseen-worlds"
          ],
          [
            "Reflect → Afterglow Is Gone",
            "#/release/afterglow-is-gone"
          ],
          [
            "Connect → Connections",
            "#/release/connections"
          ]
        ]
      },
      {
        "k": "Lives in",
        "v": "Berlin"
      }
    ],
    "socials": {
      "spotify": "https://open.spotify.com/artist/1elmtdS6ujlS5ChfFG6z2w",
      "apple": "",
      "amazon": "",
      "youtube": "",
      "bandcamp": "",
      "facebook": "",
      "tiktok": ""
    },
    "spotify": "1elmtdS6ujlS5ChfFG6z2w",
    "photo": "assets/artists/ludwig-smith-card.jpg?v=7",
    "header": "assets/artists/ludwig-smith-header.jpg",
    "hero": "assets/artists/ludwig-smith-hero.jpg?v=6",
    "avatar": "assets/artists/ludwig-smith-avatar.jpg?v=7",
    "popular": [
      "6fG3qIm7rWtJWshKQ6AceJ",
      "4LTMYO3jzyjKuJGmHTV0ei",
      "44Mm2hcC7Yq2pmq2Gmuakj",
      "4bWyO5LE4ZBE7RZuSIziR7",
      "6n2ootCU8Bs9qoaUSW6oxb"
    ]
  },
  {
    "slug": "red-box-music",
    "profiles": ["https://music.apple.com/artist/red-box-music/1795464008", "https://music.youtube.com/channel/UCseP8WkU1XFC9CpogQCin9w"],
    "name": "Red Box Music",
    "activeSince": 2014,
    "tagline": "A creative music project: children's songs, meditation, electronic and world music.",
    "genres": [
      "Children's",
      "Meditation",
      "Electronic",
      "World",
      "Christmas"
    ],
    "origin": "",
    "claim": "What if we tried something completely different?",
    "line": {"text": "Go beyond. Cross over. Release the old.", "track": "4M4eJlvCK1ge1M71gUDCQO"},
    "intro": "Red Box Music is what we call it when we make music together. And together can mean quite a few people: friends, guest singers, composers and young talents. From lullabies and children's songs to meditation, world music and electronica, every record starts with the same wonderfully dangerous question: what if we tried something completely different?",
    "story": [
      "Red Box Music is the name we use at Red Box Records when we make music together. Alongside our regular team, that means friends, independent musicians, guest vocalists, composers, producers and artistic collectives. It also means young performers and newcomers, who get the space to join in, try things out and discover what they're capable of.",
      "An album can start almost anywhere. A collection of ancient poems. A childhood memory. A forgotten toy in the corner of a bedroom. A melody that has been waiting patiently in a drawer for ten years. Some projects take shape in a matter of weeks. Others have been growing for more than a decade, gathering new voices and unexpected ideas along the way.",
      "So the music goes wherever the song needs to go: Czech children's songs and lullabies from around the world, Christmas music and contemporary sacred songs, meditation and mantras, songs of ancient China, witty Czech songs full of irony and absurdity, alternative songwriting and electronic dance music.",
      "What ties it all together is curiosity and a genuine pleasure in making music with other people. Every so often, someone in the studio asks a wonderfully dangerous question. What if we tried something completely different? That's usually how the next record begins."
    ],
    "backstage": [
      {
        "k": "Who's in",
        "v": "The Red Box team, friends and new talents"
      },
      {
        "k": "Start with",
        "v": "Sabbe Satta Sukhi Hontu",
        "play": "79el19GwpQz8ZNm3D0yUJO"
      },
      {
        "k": "Best heard",
        "v": "Anywhere between bedtime and a dance floor"
      },
      {
        "k": "Longest wait",
        "v": "A melody that sat in a drawer for ten years"
      },
      {
        "k": "Sung in",
        "v": "Czech, English and a few ancient languages"
      }
    ],
    "socials": {
      "instagram": "",
      "spotify": "https://open.spotify.com/artist/3MdnwwIZ0cVPZhM33rJdZl",
      "apple": "",
      "amazon": "",
      "youtube": "",
      "bandcamp": "",
      "facebook": "",
      "tiktok": ""
    },
    "spotify": "3MdnwwIZ0cVPZhM33rJdZl",
    "photo": "assets/artists/red-box-music-card.jpg?v=7",
    "header": "assets/artists/red-box-music-header.jpg",
    "hero": "assets/artists/red-box-music-hero.jpg?v=6",
    "avatar": "assets/artists/red-box-music-avatar.jpg?v=7",
    "popular": [
      "79el19GwpQz8ZNm3D0yUJO",
      "4M4eJlvCK1ge1M71gUDCQO",
      "1MtznEC728thv1wtO0UNHO",
      "3Y2C3VaGYRuztGyPuF7qYa",
      "5TGOFtDJNk5NShoixHMDt3"
    ]
  }
];

// Autoři skladeb. Jen pro vyhledávače a AI (JSON-LD a llms.txt z worker/seo.js), na stránkách se nevypisují.
// Hudba i text = music / lyrics, výjimky podle desky a názvu skladby (víc autorů = pole).
window.CREDITS = {
  "music": "Ludwig Smith",
  "lyrics": "Ludwig Smith",
  "lyricsByTrack": {
    "ta-jarni-obloha": { "Kaluže": "Jiří Žáček", "Vrtulníky na výletě": "Jiří Žáček", "Tulákovy Vánoce": "Jiří Žáček", "Doma": "Jiří Žáček" },
    "grandpa-s-songs-for-kids": { "Mud and Puddles": ["Ludwig Smith", "Jiří Žáček"] }
  }
};

window.RELEASES = [
  {
    "slug": "ted-uz-bude-lepe",
    "lang": "cs",
    "title": "Teď už bude lépe",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2026-12-29",
    "originalYear": 2026,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/ted-uz-bude-lepe.jpg",
    "spotify": "",
    "links": {
      "apple": "",
      "amazon": "",
      "youtube": "",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "Eleven melodic songs in Czech between alternative folk-rock, indie and acoustic pop. A small live band, a deep male voice and a quiet kind of trust.",
    "aboutLong": "Teď už bude lépe (It Will Be Better Now) is a 2026 album by Red Box Music, sung in Czech. Its eleven melodic songs move between alternative folk-rock, indie and acoustic pop, carried by the sound of a small live band and a deep, distinctive male voice. Each song stands on its own; together they tell a story about love, making peace with life and no longer being so afraid. It is not a promise of an easier life, more a quiet trust that you don't need to know everything.",
    "metaDesc": "Teď už bude lépe by Red Box Music: eleven melodic songs in Czech between folk-rock, indie and acoustic pop, with a small live band and a deep male voice.",
    "genres": [
      "Folk-Rock",
      "Indie",
      "Acoustic Pop"
    ],
    "cs": {
      "about": "Jedenáct melodických písní na pomezí folk-rocku, indie a akustického popu. Malá živá kapela, hluboký mužský hlas a tichá důvěra.",
      "aboutLong": "Teď už bude lépe je autorské české album Red Box Music z roku 2026. Jedenáct melodických písní na pomezí alternativního folk-rocku, indie a akustického popu stojí na zvuku malé živé kapely a výrazném, hlubokém mužském hlasu. Skladby fungují samostatně, ale společně vytvářejí příběh, který při opakovaném poslechu odhaluje další významy. Není to příslib snadnějšího života. Je to poznání, že po smíření se životem a se sebou už není třeba se tolik bát.",
      "metaDesc": "Teď už bude lépe od Red Box Music: jedenáct českých písní na pomezí folk-rocku, indie a akustického popu. Malá živá kapela a hluboký mužský hlas.",
      "tag": "české písně o lásce a smíření"
    },
    "tracks": [
      {
        "title": "Teď už bude lépe",
        "spotify": "ted-uz-bude-lepe-01",
        "duration": 270,
        "feat": [],
        "lyrics": "Teď už bude lépe\nTeď všechny věci dostanou svůj řád\nVšechno se změní napořád\n\nTeď už bude lépe\nVšechno půjde jako v pohádkách\nVšechno se zklidní po hádkách\n\nA nad hlavou mám světlo z tvé záře, jež vydáváš\nA když přijdu blíž, světlo té záře ozáří mou tvář\nTak šťastně a rád do té záře se nořím\nTak šťastně a ochotně v té záři jsem\n\nTeď už bude lépe\nTeď všechny věci dostanou svůj spád\nUž jsem tě potkal, mám tě rád\n\nTeď už bude lépe\nŽivot zase dostane svůj řád\nUž jsem tě potkal, už mám rád\n\nA nad hlavou mám světlo z tvé záře, jež vydáváš\nA když přijdu blíž, světlo té záře ozáří mou tvář\nTak šťastně a rád do té záře se nořím\nTak šťastně a ochotně v té záři jsem\n\nTeď už vím, proč jsem tu byl, teď už vím, že život marný\nNení, když jsem pochopil, jak lze ho prožívat den za dnem\n\nA pak se ti pokloním a ty mě přivítáš jako vždy krásná\nA tak se ti pokloním a ty mě přivítáš\nJá se ti pokloním a ty mě přivítáš - krásná!\n\nA nad hlavou mám světlo z tvé záře, jež vydáváš\nA když přijdu blíž, světlo té záře ozáří mou tvář\nTak šťastně a rád do té záře se nořím\nTak šťastně a ochotně v té záři jsem",
        "preview": ""
      },
      {
        "title": "Chrám lásky",
        "spotify": "ted-uz-bude-lepe-02",
        "duration": 216,
        "feat": [],
        "lyrics": "Jak dny neúnavně jdou\nNebyl čas se rozhlédnout\nJakou cestou jsem se dal\nAž na horizonty cest\nNechávám se tebou vést\nSvoje ruce do tvých dal\n\nVlastně nevím, jestli jsi byla ráda\nJako já jsem s tebou byl\n\nLásko, dej mi ještě moc\nVyrazit ti na pomoc\nStavět naší lásky chrám\nVíc po tobě nežádám\n\nLásko, dej mi jen dost sil\nAbych chrám ti pro tvou\nVěčnou slávu, lásky chrám\nNaposledy postavil\n\nJak dny neúnavně jdou\nPřišel čas se ohlédnout\nJak jsem vlastně žil\nZrozen s tíhou na bedrech\nZískal s tebou nový dech\nOd země se odrazil\n\nAni nevím, jestli jsi byla ráda\nJako já jsem s tebou byl\n\nBože, dej mi ještě čest\nVystavit ti na počest\nSlavný naší lásky chrám\nVíc po tobě nežádám\n\nBože, dej mi jen dost sil\nAbych chrám ti pro tvou\nVěčnou slávu lásky\nVěčnou slávu, lásky chrám\nNaposledy postavil",
        "preview": ""
      },
      {
        "title": "Před branou",
        "spotify": "ted-uz-bude-lepe-03",
        "duration": 215,
        "feat": [],
        "lyrics": "Já už nespěchám, teď už není kam\nDošel jsem až sem před tvůj práh\nCestu děravou nechám za hlavou\nSetřu jenom prach na řasách\n\nLáska kouzelná je na dosah\nJsi ta jediná, pro co jsem žil\nLáska tajemná není jen v snách\nJsi tím důvodem, proč jsem tu byl!\n\nBrány k výšinám se otevřou\nDřív než se rozední pustíš mě dál\nVstoupím jako král s pokorou\n\nJá už nehledám, vedle mě tě mám\nDošel jsem až sem před tvůj chrám\nVšechno, co jsem chtěl, všechno, kam jsem šel\nTo jsem dostal dnes u tvých bran\n\nLáska kouzelná je na dosah\nJsi ta jediná, pro co jsem žil\nLáska tajemná není jen v snách\nJsi tím důvodem, proč jsem tu byl!\n\nDřív než se rozední pustíš mě dál\nJsi ta jediná, s kterou jsem byl\nVstoupím do tvých bran jako král\n\nJá už nefňukám, teď už všechno mám\nDošel jsem až sem před tvůj práh\nCítím se jak král, když mě pozveš dál\nTo jsem vždycky chtěl – tak teď to mám\n\nLáska kouzelná je na dosah\nJsi ta jediná, pro co jsem žil\nLáska tajemná není jen v snách\nJsi tím důvodem, proč jsem tu byl!\n\nDřív než se rozední pustíš mě dál\nJsi ta jediná, s kterou jsem byl\nVstoupím do tvých bran jako král\nJako král",
        "preview": ""
      },
      {
        "title": "Jsi můj lék",
        "spotify": "ted-uz-bude-lepe-04",
        "duration": 191,
        "feat": [],
        "lyrics": "Na srdci mám nejeden šrám, podívej na mě, jak zle vypadám\nPřesto jsem s tebou živ a zdráv\nVe tváři prach a jizvy jak vrah a na duši bolesti šedivej mrak\nS tebou jsem jinej, živ a zdráv\n\nŠílená lásko, jsi kouzelný lék\nJak rád bych tě líbal, pil jak živou vodu, dýchal tvůj dech!\nŠílená lásko, jsi kouzelný šém\nZa tvojí krásou šel bych na kraj světa, jo s tebou bych šel,\nS tebou bych šel, s tebou bych šel\n\nNa srdci mám nejeden šrám, podívej na mě, jak zle vypadám\nPřesto se s tebou cítím fajn\nSto let jsem sám a piju jak Dán a břicho mám jak starej kamennej džbán\nStejně se s tebou cítím fajn\n\nMá šílená lásko, jsi kouzelný lék\nJak rád bych tě líbal, pil jak živou vodu, dýchal tvůj dech\nMá šílená lásko, jsi kouzelný šém\nZa tvojí krásou šel bych na kraj světa, jo s tebou bych šel,\nS tebou bych šel, s tebou bych šel\n\nNa srdci mám nejeden šrám, podívej na mě, jak zle vypadám\nPřesto se s tebou cítím fajn\nMám bolavej hřbet a v žaludku vřed a příhod jak za tisíc prašivejch let\nTeprve teď se cítím fajn\n\nMá šílená lásko, jsi kouzelný lék\nJá rád bych tě líbal, pil jak živou vodu, dýchal tvůj dech\nMá šílená lásko, jsi kouzelný šém\nZa tvojí krásou šel bych na kraj světa, s tebou bych šel\nS tebou bych šel, s tebou bych šel\nTak s tebou - bych šel!",
        "preview": ""
      },
      {
        "title": "Tisíc slov",
        "spotify": "ted-uz-bude-lepe-05",
        "duration": 274,
        "feat": [],
        "lyrics": "Ani tisíc slov neřekne, jak jsi krásná\nAni tisíc hvězd nesvítí, jak ty jasná\nTy v očích jiskru máš, jiskru, co vše křísí\nAni tisíc slov neřekne všechno, čím jsi\n\nAni tisíc slov neřekne, jak jsi milá\nAni tisíc hvězd nezáří, jak ty bílá\nTy v očích jiskru máš, jiskru, co vše křísí\nAni tisíc slov neřekne všechno, čím jsi\n\nNad tisíce hvězd nechám se vést a poletím s tebou\nA na planetách jak vesmírný prach stanu se tebou\nNáš vesmírný let nás na tisíc let zas v jedno spojí\nTak vroucně a opravdu chci s tebou být\nTak vroucně a opravdu zas jedním být\n\nAni tisíc slov neřekne, jak se směješ\nAni tisíc hvězd nehřeje, jak ty hřeješ\nTy v očích jiskru máš, jiskru, co vše křísí\nAni tisíc slov neřekne všechno, čím jsi\n\nNad tisíce hvězd nechám se vést a poletím s tebou\nA na planetách opustím strach a stanu se tebou\nNáš vesmírný let nás na tisíc let zas v jedno spojí\nTak vroucně a opravdu chci s tebou být\nTak vroucně a opravdu zas jedním být",
        "preview": ""
      },
      {
        "title": "Teď hned",
        "spotify": "ted-uz-bude-lepe-06",
        "duration": 170,
        "feat": [],
        "lyrics": "Nemůžu říct\nProč jsem tak dlouho čekal\nJen strach a nic víc\nČíhá tu na člověka\nA když tě mám už na dotek\nPřece bych jen tak neutek!\n\nTeď, jdem do toho teď\nAť zažijem svět\nAť zažijem, co nás čeká\nTeď, vždyť miluju tě, miluju tě\n\nTeď, jdem do toho hned\nAť zažijem svět\nAť vžijem se do člověka\nTeď, vždyť miluju tě, miluju tě\n\nTeď už to vím\nNa co jsem vlastně čekal\nStačil jeden mžik\nHned vím, co jsi za člověka\nA teď, když tě mám už vedle mě\nNení nic lepší na světě\n\nTeď, jdem do toho teď\nAť zažijem svět\nAť zažijem, co nás čeká\nTeď, vždyť miluju tě, miluju tě\n\nTeď, jdem do toho hned\nAť zažijem svět\nAť vžijem se do člověka\nTeď, vždyť miluju tě, miluju tě\n\nTeď, jdem do toho teď\nAť zažijem svět\nAť zažijem, co nás čeká\nTeď, vždyť miluju tě, miluju tě\n\nTeď, jdem do toho hned\nAť zažijem svět\nAť vžijem se do člověka\nTeď, vždyť miluju tě, miluju tě\nMiluju tě!",
        "preview": ""
      },
      {
        "title": "Nahoře",
        "spotify": "ted-uz-bude-lepe-07",
        "duration": 226,
        "feat": [],
        "lyrics": "Potkal jsem jí, nad vším stála\nZe všeho se radovala\nZdálo se s ní všechno lehký být\nVlasy dlouhý za ní vlály\nSvětlý oči jen se smály\nZdálo se s ní všechno lehký být\n\nHorní holky, ty se maj\nHorní holky, ty jsou high, high, high\nJen se usmívaj\n\nPotkal jsem jí, nad vším stála\nZe všeho se radovala\nZdálo se s ní všechno lehký být\nVlasy dlouhý za ní vlály\nSvětlý oči jen se smály\nZdálo se s ní všechno lehký být\n\nHorní holky, ty se maj\nHorní holky, ty jsou high, high, high\nJen se usmívaj\n\nLíbej, lásko, líbej mě a sviť\nNemůžu se slunce nabažit!\nLíbej, lásko, dej mi důvod žít\nNemůžu se lásky nabažit\n\nPoznal jsem jí rozevlátou\nTyhle holky tělem matou\nVelkej úsměv mají jako štít\nPozval jsem jí na drink s mátou\nOdvedl ji před devátou\nChápu, každej z vás by ji chtěl mít\n\nHorní holky, ty se maj\nHorní holky, ty jsou high, high, high\nJen se usmívaj\n\nLíbej, lásko, líbej mě a sviť\nNemůžu se slunce nabažit!\nLíbej, lásko, dej mi důvod žít\nNemůžu se lásky, věř mi\nNemůžu se lásky nabažit\n\nLíbej, lásko, líbej mě a sviť\nNemůžu se slunce nabažit!\nLíbej, lásko, dej mi důvod žít\nNemůžu se lásky, zlato\nNemůžu se lásky nabažit!\n\nLíbej, lásko, líbej mě a sviť\nNemůžu se slunce nabažit!\nLíbej, lásko, dej mi důvod žít\nNemůžu se lásky, zlato\nNemůžu se lásky nabažit!",
        "preview": ""
      },
      {
        "title": "Proč nás to nenapadlo",
        "spotify": "ted-uz-bude-lepe-08",
        "duration": 163,
        "feat": [],
        "lyrics": "Víš, lásko, to jsme asi na hlavu\nJestli se chceme vážně o všem hádat\nPřitom jsme ze stejného přístavu\nSpolečně mohli bysme skály lámat\n\nVíš, na světě je tolik bolesti\nNež aby my dva ještě přitápěli\nProč si tak hloupě šlapat po štěstí\nVždyť jsme se přece nejvíc\nVždyť jsme se přece nejvíc oba chtěli\n\nProč nás to nenapadlo dřív?\nProč nás to nenapadlo dřív\nProč nás to nenapadlo Proč nás to nenapadlo\nProč nás to nenapadlo Proč nás to nenapadlo dřív\n\nTak my jsme asi pěkně na hlavu\nKdyž chcem se dobrovolně v tomhle máchat\nNikdo z nás nemá asi představu\nCo všechno zlého může zloba páchat\n\nUsměj se na mě, to se uklidní\nJsi moje láska uprostřed ničeho\nAni nevíš, jak jsme si podobní\nJsme tady spolu jeden\nJsme tady spolu jeden pro druhého\n\nProč nás to nenapadlo dřív\nProč nás to nenapadlo dřív\nProč nás to nenapadlo dřív\nProč nás to nenapadlo Proč nás to nenapadlo\nProč nás to nenapadlo dřív\nProč nás to nenapadlo dřív\nProč nás to nenapadlo Proč nás to nenapadlo\nProč nás to nenapadlo Proč nás to nenapadlo dřív\n\nProč nás to nenapadlo dřív?\nProč nás to nenapadlo dřív\nProč nás to nenapadlo Proč nás to nenapadlo\nProč nás to nenapadlo Proč nás to nenapadlo dřív",
        "preview": ""
      },
      {
        "title": "Prší",
        "spotify": "ted-uz-bude-lepe-09",
        "duration": 271,
        "feat": [],
        "lyrics": "Velký kapky, vypadá, že prší\nJak ty kapky taky letím sám\nMoje slova už nikdo neuslyší\nJeště ti zazpívám a už se rozplývám\nDomů se dám\n\nVelký kapky, vypadá, že prší\nTo k zemi padá život. A co dál?\nTen koloběh se nikdy nepřeruší\nJeště ti zazpívám a už se rozplývám\nVšechno ti dám\n\nTeď tu stojíš, do očí mi hledíš\nPtáš se, kam se světlo vytrácí\nJá že nemám slov? Tolik jich je na srdci\nO tom, jak měl jsem hodně rád…\nA prším\n\nZahleděl jsem se do krásných očí\nNejhlubší, jaké kdy vesmír zřel\nKéž je žádné slzy nevysuší\nJeště se na mě směj, dnes nic nekončí\nJen tebe jsem měl!\n\nTeď tu stojíš, do očí mi hledíš\nPtáš se, kam se světlo vytrácí\nJá že nemám slov? Tolik jich je na srdci\nO tom, jak měl jsem hodně rád…\nA prším\n\nMokrý vlasy, vypadá, že prší\nJak ty kapky taky letím snem\nMoje slova už tě neutěší\nJeště ti zazpívám a už se rozplývám…\nLásko, děkuji všem!\n\nTeď tu stojíš, do očí mi hledíš\nPtáš se, kam se světlo vytrácí\nJá že nemám slov? Tolik jich je na srdci\nO tom, jak měl jsem hodně rád…\nA prším. A prším!",
        "preview": ""
      },
      {
        "title": "Stovky mil",
        "spotify": "ted-uz-bude-lepe-10",
        "duration": 235,
        "feat": [],
        "lyrics": "Já ušel stovky mil a prošel stovky cest\nJá padal do propastí i dotýkal se hvězd\n\nA teď tu stojím u tvých bran\nA teď tu stojím se srdcem dokořán!\n\nJá viděl spousty tváří, poznal spousty měst\nJá mířil k cíli, často jinam nechal jsem se svést\n\nA teď tu stojím u tvých bran\nA teď tu stojím se srdcem dokořán!\n\nSvět jsem prošel sem a tam\nZtrácel čas i sebe sám\nTeď už jasně vidím směr\nTo láska přivedla mě sem\n\nSvět jsem prošel sem a tam\nZtrácel čas i sebe sám\nTeď už jasně vidím směr\nTo láska přivedla mě sem!\n\nJá vedl jiné, jindy nechával se vést\nJá viděl moudro, taky spoustu prázdných gest\nJá cítil život, viděl stromy, kytky kvést\nJá zažil lásku, někdy víc, než mohl snést\n\nSvět jsem prošel sem a tam\nZtrácel čas i sebe sám\nTeď už jasně vidím směr\nTo láska přivedla mě sem\n\nSvět jsem prošel sem a tam\nZtrácel čas i sebe sám\nTeď už jasně vidím směr\nTo láska přivedla mě sem!\nTo láska přivedla mě sem!\nTo láska přivedla mě sem\n\nA teď stojím u tvých bran\nA teď tu stojím, srdce dokořán",
        "preview": ""
      },
      {
        "title": "Jediný",
        "spotify": "ted-uz-bude-lepe-11",
        "duration": 289,
        "feat": [],
        "lyrics": "Když hejna vran v mlze se ztrácí\nSluneční žár přestává hřát\nZ dalekých stran domů se vracíš\nVracíš se tam, kde to máš rád\n\nVesmírný vodopád ti nad hlavou krouží\nBrány ti odmyká dvouhlavý had\nJestli jsi miloval a po lásce toužíš\nTiše a v pokoře můžeš jít dál\n\nKdyž na křídlech vran domů se vracíš\nPaprsků rej se promění v prach\nPtáci jak andělé tě vyzvednou vzhůru\nZbývá jen děkovat a nemít strach\n\nVesmírný vodopád ti nad hlavou krouží\nBrány ti odmyká dvouhlavý had\nJestli jsi miloval a po lásce toužíš\nTiše a v pokoře můžeš jít dál\n\nKdyž hejna vran v mlze se ztrácí\nV puklinách skal se zastavil čas\nZ dalekých stran domů se vracíš\nNa rtech té hodiny jen slovo: Jediný\n\nVesmírný vodopád ti nad hlavou krouží\nBrány ti odmyká dvouhlavý had\nJestli jsi miloval a po lásce toužíš\nTiše a v pokoře můžeš jít dál",
        "preview": ""
      }
    ]
  },
  {
    "slug": "love-in-loops",
    "title": "Love in Loops",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2026-12-17",
    "originalYear": 2026,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/love-in-loops.jpg",
    "spotify": "",
    "links": {
      "apple": "",
      "amazon": "",
      "youtube": "",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "Twelve tracks. One continuous pulse. Alternative dance, UK house and melodic techno exploring love and desire, with Malik Reed of West Coast Mess.",
    "aboutLong": "Love in Loops is a 2026 electronic dance album by Red Box Music, created with Malik Reed of the Los Angeles collective West Coast Mess. Its twelve interconnected tracks blend alternative dance, UK house, indie electronic and melodic techno. Deep basslines, minimalist arrangements and contrasting male and female voices explore attraction, intimacy, vulnerability and human connection. The album unfolds like a continuous DJ mix and ends with its hypnotic title track.",
    "metaDesc": "Love in Loops by Red Box Music: a 12-track alternative dance album blending UK house and melodic techno, made with Malik Reed of West Coast Mess.",
    "genres": [
      "Alternative Dance",
      "UK House",
      "Melodic Techno",
      "Electronic"
    ],
    "tracks": [
      {
        "title": "Shake Shake",
        "spotify": "love-in-loops-01",
        "duration": 240,
        "feat": [],
        "lyrics": "Clap your hands!\nShake, shake, baby!\n\nClap clap clap clap clap\nClap your hands!\n\nShake, shake, baby, shake, shake\nShake, shake, baby, shake, shake\n\nYeah, give me love, yeah\nGive me love, yeah!\n\nClap your hands!\nShake, shake, baby, shake, shake",
        "preview": ""
      },
      {
        "title": "Dance with Me",
        "spotify": "love-in-loops-02",
        "duration": 253,
        "feat": [],
        "lyrics": "Dance with me\nGo wild with me\nAll night with me\nJump up with me!\n\nDance in my arms\nLike kids at play\nDance all night\nJump a little higher!\n\nDance with me\nGo wild with me\nAll night with me\nJump up with me!\n\nDance!",
        "preview": ""
      },
      {
        "title": "Love Your Touch",
        "spotify": "love-in-loops-03",
        "duration": 231,
        "feat": [],
        "lyrics": "Touch me, baby, I need your touch\nI love you, baby, love you so much\nMove your body, love your touch\nLove your body, I love it so much",
        "preview": ""
      },
      {
        "title": "I Can Speak Arabic",
        "spotify": "love-in-loops-04",
        "duration": 221,
        "feat": [],
        "lyrics": "I can speak Arabic\n\nI'm here because I wanna be\nI'm here because I wanna be\nI'm gonna give myself to you\nMyself to you, myself to you\n\nYou smell wonderful\nI'll taste better\n\nI can speak Arabic\n\nI'm here because I wanna be\nI'm here because I wanna be\nI'm gonna give myself to you\nMyself to you, myself to you\n\nI can speak Arabic\nI can can can can\nI can speak Arabic\n\nI'll taste better\n\nI can can can can\nI can speak Arabic",
        "preview": ""
      },
      {
        "title": "Butterfly",
        "spotify": "love-in-loops-05",
        "duration": 283,
        "feat": [],
        "lyrics": "The night is getting dark\nThe night is getting long\nDo you hear me, butterfly?\n\nMiles away from you\nAnd I just wanna be with you\nDo you hear me, butterfly?\n\nMiles through the cold of the night\nMiles and miles to feel your love\nDo you hear me, butterfly?\n\nMiles away from you\nAnd I just wanna be with you\nDo you hear me, butterfly?",
        "preview": ""
      },
      {
        "title": "Only Here a While",
        "spotify": "love-in-loops-06",
        "duration": 230,
        "feat": [],
        "lyrics": "And life keeps slipping by\nLike clouds across the sky\nWe're only here a while\nLove keeps on passing us by, oh-oh\n\nAnd life keeps slipping by\nNo matter how we try\nWe're only here a while\nLove keeps on flowing through us, oh-oh",
        "preview": ""
      },
      {
        "title": "Not Dead Yet",
        "spotify": "love-in-loops-07",
        "duration": 198,
        "feat": [],
        "lyrics": "Still alive\nStill around\nFeet keep moving\nFeel that sound\n\nNot dead yet\nNot dead yet\nLucky me\nLucky me\n\nStill got time\nStill got moves\nNothing left\nNothing to prove\n\nNot dead yet\nLucky me\n\nStill alive\nLucky me\n\nNot dead yet\nNot dead yet",
        "preview": ""
      },
      {
        "title": "I’m Real",
        "spotify": "love-in-loops-08",
        "duration": 213,
        "feat": [],
        "lyrics": "Are you real?\nI'm real\n\nI think\nI feel\nI'm real\n\nAm I real?\nI'm real\n\nTouch my skin\nTell me now\nAm I real?\n\nI'm real\nI'm real\n\nYou can't measure\nWhat I feel\nI'm not a number\n\nI'm real\nI'm real\nI'm real",
        "preview": ""
      },
      {
        "title": "Too Much",
        "spotify": "love-in-loops-09",
        "duration": 254,
        "feat": [],
        "lyrics": "Too much noise\nToo much stimulation\nToo many people\nToo many expectations\n\nToo much\nToo much\n\nGive me less\nGive me love\nGive me love!\n\nToo much talking\nToo much running\nToo much wanting\nAlways something\n\nToo much\n\nGive me less\nGive me love\n\nToo much love?\nNever too much\nNever too much\n\nGive me less\nGive me love\nGive me love!",
        "preview": ""
      },
      {
        "title": "Beautiful Mess",
        "spotify": "love-in-loops-10",
        "duration": 233,
        "feat": [],
        "lyrics": "I'm a beautiful mess\nYou're a beautiful mess\nWe're a beautiful mess\n\nA little crazy\nA little strange\nI don't need fixing\nI don't wanna change\n\nWho needs perfect?\n\nNot me\nNot you\nNot us",
        "preview": ""
      },
      {
        "title": "Wings",
        "spotify": "love-in-loops-11",
        "duration": 192,
        "feat": [],
        "lyrics": "I wish you wings to fly\nTo take you to the sky\nTo take you where you wanna be\n\nI wish you dreams so deep\nThe kind you wanna keep\nThe kind that set your spirit free\n\nI'm waiting for you\nI'm waiting for you\n\nAnd if you still believe\nIn everything you dream\nDon't ever let that feeling go\n\nI'm waiting for you\nI'm waiting for you\n\nSpread your wings\nSpread your wings\nNever stop dreaming\nNever stop dreaming",
        "preview": ""
      },
      {
        "title": "Love in Loops",
        "spotify": "love-in-loops-12",
        "duration": 372,
        "feat": [],
        "lyrics": "From me to you\nFrom you to me\n\nLove in loops\nLove in loops\n\nLove goes round\nLove goes round\n\nNo beginning\nNo end\n\nLove in loops\n\nAgain\nAgain\nAgain\n\nFrom me to you\nFrom you to me\n\nLove in loops\nLove in loops",
        "preview": ""
      }
    ]
  },
  {
    "slug": "jak-se-mi-to-mohlo-stat",
    "lang": "cs",
    "title": "Jak se mi to mohlo stát?!",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2026-12-07",
    "originalYear": 2026,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/6Df1ft6FIVFSl2yOWnTbrl.jpg",
    "spotify": "6Df1ft6FIVFSl2yOWnTbrl",
    "links": {
      "apple": "https://music.apple.com/album/6843716248",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mgQu78ZuEit-M5_rsLNBE-XuSW20NOzbg",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "Czech alternative songs for grown-ups. Absurd humour, uncomfortable truths and the little tragedies of everyday life, played by a small, spirited band.",
    "aboutLong": "Jak se mi to mohlo stát?! (How Could This Happen to Me?!) is a 2026 album by Red Box Music, sung in Czech. Its twelve songs look at adult life from its most absurd side. A rider can't believe his horse won't get up. A Wild West train ambush turns out to be a dream on a slow local train. The jokes are dry, the truths underneath are less comfortable, and the music is played by a small, real band with big musical ideas.",
    "metaDesc": "Jak se mi to mohlo stát?! by Red Box Music: twelve alternative songs in Czech for grown-ups, full of absurd humour and the small tragedies of everyday life.",
    "genres": [
      "Alternative"
    ],
    "cs": {
      "about": "Písně pro starší a pokročilé. Absurdní humor, nepohodlné pravdy a malé životní tragédie. Velké hudební nápady, malá skutečná kapela.",
      "aboutLong": "Album Jak se mi to mohlo stát?! vydala Red Box Music v roce 2026. Dvanáct českých písní se dívá na dospělý život z té absurdnější strany. Jezdec nechce uvěřit, že jeho kůň už nevstane. Přepadení vlaku na Divokém západě se rozplyne v obyčejném českém couráku. Humor je suchý, pravdy pod ním občas nepohodlné a hraje malá skutečná kapela, která se nebojí velkých hudebních nápadů.",
      "metaDesc": "Jak se mi to mohlo stát?! od Red Box Music: dvanáct českých písní pro starší a pokročilé. Absurdní humor, nepohodlné pravdy a malé životní tragédie.",
      "tag": "české písně pro dospělé"
    },
    "tracks": [
      {
        "title": "Jak se mi to mohlo stát?",
        "spotify": "0yYg8xwEhhldoiiuOnY2Xu",
        "duration": 235,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Alimenty",
        "spotify": "0GZmBZy2CZ9pDdC59iUhVd",
        "duration": 195,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Klíště",
        "spotify": "0um3VBDQ0XHOlqUnwOOvjx",
        "duration": 200,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Slůně",
        "spotify": "5NbiqK2IgHlgHsXRnEkb9o",
        "duration": 131,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Jířa",
        "spotify": "29b32pj6wCisdWNi6FS7Cc",
        "duration": 175,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ryby",
        "spotify": "3FFfGz0Y2EcqhFtCrk06UW",
        "duration": 169,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Čardáš",
        "spotify": "19bNO3NSsKbxR8wH6lduaZ",
        "duration": 231,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Černá díra",
        "spotify": "2SZibusZNhGdFSydOU0uRt",
        "duration": 202,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Zjevení",
        "spotify": "3Y2C3VaGYRuztGyPuF7qYa",
        "duration": 236,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ta síla",
        "spotify": "498fKTHTIyBdzea41pEeU0",
        "duration": 225,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Doprava",
        "spotify": "600wNcwQf7l2oba7EdXMPC",
        "duration": 289,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Modrý žáby",
        "spotify": "43VK0ddYOfQtAHwx2O32Vk",
        "duration": 255,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "sex-with-the-machine",
    "title": "Sex with the Machine",
    "artist": "red-box-music",
    "instrumental": true,
    "type": "Album",
    "date": "2026-11-17",
    "originalYear": 2026,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/3sxDburh8KSwZkiWp1XiBM.jpg",
    "spotify": "3sxDburh8KSwZkiWp1XiBM",
    "links": {
      "apple": "https://music.apple.com/album/6835485959",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_nfMH6QeEhh80QkR5zzJ5ynie2wnGbCN4s",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "An instrumental playground of electronic beats, eccentric melodies and mischievous machines. A little Berlin, a little madness, a lot of fun.",
    "aboutLong": "Sex with the Machine is a 2026 instrumental electronic album by Red Box Music. Across thirteen tracks, humans and machines flirt, argue and play together. Titles such as Technik, Junge, komm and Ich liebe dich nod to Berlin, while Electric Habibi and Lazy Monster wander off in directions of their own. There are no lyrics to explain the joke. The beats, the eccentric melodies and the machines tell the story themselves.",
    "metaDesc": "Sex with the Machine by Red Box Music: thirteen instrumental electronic tracks full of playful beats, eccentric melodies and a little Berlin madness.",
    "genres": [
      "Electronic",
      "Instrumental"
    ],
    "tracks": [
      {
        "title": "Let's Have Some",
        "spotify": "0kmVQWOsPfeitz501hzg7j",
        "duration": 173,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Technik",
        "spotify": "0mSNfeafDbBAnvQOVakxcL",
        "duration": 180,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Happy Funktion",
        "spotify": "0zRthgbxn93WUTcVvcKNEK",
        "duration": 173,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Junge, komm",
        "spotify": "48mkbKmN0U9Wjv6n5rL9VQ",
        "duration": 147,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Corina 2030",
        "spotify": "0Bp6oYU8NSkcKvXgo5wsgO",
        "duration": 124,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dark Explorer",
        "spotify": "3DfFfBlIiIQ6jQBn16uwNR",
        "duration": 191,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Touch Me, Baby",
        "spotify": "4zQg2aSsoVgRuQH7sw7yzR",
        "duration": 177,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Electric Habibi",
        "spotify": "5hFu73AW7XUmC8lzBGKW4I",
        "duration": 157,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Lazy Monster",
        "spotify": "48QSDAlRffVrm8lRKqA7m9",
        "duration": 153,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "So High",
        "spotify": "6ocJCg1fIEGRmoEWZJArZz",
        "duration": 182,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Miles to Go",
        "spotify": "1PSCZHaQNjdwzKP4ucDxEO",
        "duration": 187,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Peace of Mind",
        "spotify": "6Wfcqmd6xKbCbAX56PB2G3",
        "duration": 193,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ich liebe dich",
        "spotify": "37GHN64yc24iEHhY7rTWcT",
        "duration": 192,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "ta-jarni-obloha",
    "lang": "cs",
    "title": "Ta jarní obloha",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2026-11-13",
    "originalYear": 2017,
    "writtenYear": null,
    "remasteredYear": 2026,
    "edition": "Remastered",
    "cover": "assets/covers/3eKKibeMCgW83SqXKKbrgS.jpg",
    "spotify": "3eKKibeMCgW83SqXKKbrgS",
    "links": {
      "apple": "https://music.apple.com/album/6835313450",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_nL0BY7EzR9dU8569ePtFUx8aH1wDOjaBI",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "A Czech children's album celebrating the changing seasons, curious animals and the extraordinary adventures hiding in ordinary things.",
    "aboutLong": "Ta jarní obloha (That Spring Sky) is an album of Czech children's songs by Red Box Music, first released in 2017 and remastered in 2026. Sixteen songs and one instrumental lead from the spring sky all the way to the winter one. On the way, children meet a sparrow, a fox and a greedy frog, watch tractors, combine harvesters and firefighters at work, jump in puddles and look for a little star called Nanao.",
    "metaDesc": "Ta jarní obloha by Red Box Music: Czech children's songs about the seasons, animals and big machines. First released in 2017, remastered in 2026.",
    "genres": [
      "Children's Music"
    ],
    "cs": {
      "about": "Od jarní oblohy až k té zimní. Písničky o zvířatech, lidech, strojích a malých dobrodružstvích, která se vejdou do jednoho roku.",
      "aboutLong": "Ta jarní obloha je album českých písniček pro děti od Red Box Music. Poprvé vyšlo v roce 2017, v roce 2026 dostalo nový remaster. Šestnáct písniček a jedna instrumentální skladba vedou od jarní oblohy až k té zimní. Děti cestou potkají vrabčáka, lišku i chamtivou žábu, uvidí při práci traktor, kombajny a hasiče, vyzkoušejí kaluže a najdou hvězdičku Nanao.",
      "metaDesc": "Ta jarní obloha od Red Box Music: české písničky pro děti o ročních obdobích, zvířatech, traktoru, kombajnech a hasičích. Album z roku 2017, remaster 2026.",
      "tag": "české písničky pro děti"
    },
    "tracks": [
      {
        "title": "Ta jarní obloha",
        "spotify": "1MtznEC728thv1wtO0UNHO",
        "duration": 275,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Koleda",
        "spotify": "2kF3iyDViGOH8lYu9zO2Tr",
        "duration": 243,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Vrabčák",
        "spotify": "36NRZeEpZx1VBwRolhtbgY",
        "duration": 112,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Domek brouka",
        "spotify": "77R3EOVFNICI5ifd08hcwu",
        "duration": 79,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Liška",
        "spotify": "1e7jPf3ol69mVvbY6vwRVt",
        "duration": 145,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hadi a hadice",
        "spotify": "1Rrr9YXzeuNdoLjnRunKJF",
        "duration": 131,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Chamtivá žába",
        "spotify": "1zv9hQY2riy9PSHQfPg4Ry",
        "duration": 223,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Traktor",
        "spotify": "2rkVkRjY1WznePFGqBqzev",
        "duration": 156,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Kaluže",
        "spotify": "185HDT1ryTXio5mRUmbOKj",
        "duration": 112,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Kombajny",
        "spotify": "4o2OIkb3zavOeCGUU61uCu",
        "duration": 137,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hasiči",
        "spotify": "4Q7fDqIyTfTWwKTaVngDDv",
        "duration": 144,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Vrtulníky na výletě",
        "spotify": "5PlF4Xx5g9842WRz831VPI",
        "duration": 208,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Tulákovy Vánoce",
        "spotify": "5TzzPfY021MmYzEdTFHlMA",
        "duration": 208,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Doma",
        "spotify": "15UGS6hdhb9pJLeYk8jBVh",
        "duration": 247,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hvězdička Nanao",
        "spotify": "3AmmicRFMPVNA71HER3LL6",
        "duration": 229,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Balóny",
        "spotify": "5TGOFtDJNk5NShoixHMDt3",
        "duration": 255,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ta zimní obloha - Instrumental",
        "spotify": "00eWk21VNH5WDu5NiBaqUa",
        "duration": 238,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "zatoulal-se-chlapecek",
    "lang": "cs",
    "title": "Zatoulal se chlapeček",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2026-11-01",
    "originalYear": 2014,
    "writtenYear": null,
    "remasteredYear": 2026,
    "edition": "Remastered",
    "cover": "assets/covers/5FIWuq1SedZ9O7XS5YmEPo.jpg",
    "spotify": "5FIWuq1SedZ9O7XS5YmEPo",
    "links": {
      "apple": "https://music.apple.com/album/6830412764",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_lXMxCwrJo_pPyWpRaCxM3Ki3UN47MEjNg",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "A little boy, a big world and twelve Czech songs filled with imagination, gentle humour and the unexpected logic of childhood.",
    "aboutLong": "Zatoulal se chlapeček (A Little Boy Wandered Off) is an album of Czech children's songs by Red Box Music, first released in 2014 and remastered in 2026. Its twelve songs and one instrumental see the world the way a small child does. There is a little drummer, a bear, a cockatoo and a whale, bread and butter, popcorn, a Lotus Seven and a tablet that is very hard to put down. Parents get a song of their own too.",
    "metaDesc": "Zatoulal se chlapeček by Red Box Music: twelve Czech children's songs full of imagination and gentle humour. First released in 2014, remastered in 2026.",
    "genres": [
      "Children's Music"
    ],
    "cs": {
      "about": "Jeden malý kluk, jeden velký svět a dvanáct písniček plných fantazie, laskavého humoru a překvapivé dětské logiky.",
      "aboutLong": "Zatoulal se chlapeček je album českých písniček pro děti od Red Box Music. Poprvé vyšlo v roce 2014, v roce 2026 dostalo nový remaster. Dvanáct písniček a jedna instrumentální skladba se dívají na svět očima malého kluka. Potkáte bubeníčka, medvěda, kakadu i velrybu, dojde na chleba s máslem, popcorn, Lotus Seven a tablet, který se tak těžko odkládá. Vlastní písničku mají i rodiče.",
      "metaDesc": "Zatoulal se chlapeček od Red Box Music: dvanáct českých písniček pro děti plných fantazie a laskavého humoru. Album z roku 2014, remaster 2026.",
      "tag": "české písničky pro děti"
    },
    "tracks": [
      {
        "title": "Zatoulal se chlapeček",
        "spotify": "18ua9geFf0YQRr7PKUkpmA",
        "duration": 263,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Bubeníček",
        "spotify": "6BYHS22oorhPbGcCBUQO0x",
        "duration": 170,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Medvěd",
        "spotify": "2yBNgNbN1HvFoHeWU3MV2g",
        "duration": 255,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Chleba s máslem",
        "spotify": "1WBdy97MxtcqS1PIZeMYXU",
        "duration": 248,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Kakadu",
        "spotify": "4IBrLpfI2v1jLdUlOEQb9H",
        "duration": 207,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Popcorn",
        "spotify": "1aUy2zzbUgXn1Oza94ONSV",
        "duration": 213,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Počítání",
        "spotify": "4vVlAI2J4JWJwuken6LhN0",
        "duration": 189,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Lotus Seven",
        "spotify": "0TsxvprWy7e5vSsqL44ubU",
        "duration": 199,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Tablet",
        "spotify": "4yfyusOPiZln9vmhf4pEAk",
        "duration": 253,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Rodič tvrdej chleba má",
        "spotify": "7npCJm6HuwbmJdKcUsjpgF",
        "duration": 238,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Velryba",
        "spotify": "4bWgN0kPHZky1TpGsUcxEZ",
        "duration": 229,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Na písku",
        "spotify": "22sEaB6MipwML9w4o45hl7",
        "duration": 241,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Na písku - Instrumental",
        "spotify": "4ulN4sQOackmVNffDZ6LL8",
        "duration": 203,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "hudba-hracek",
    "lang": "cs",
    "title": "Hudba hraček",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2026-10-23",
    "originalYear": 2015,
    "writtenYear": null,
    "remasteredYear": 2026,
    "edition": "Remastered",
    "cover": "assets/covers/7gbS0CxZmrqRDWTokwJDRI.jpg",
    "spotify": "7gbS0CxZmrqRDWTokwJDRI",
    "links": {
      "apple": "https://music.apple.com/album/6827528753",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_kP9FYq1DWCql6b-l1SCgLPoD_yzMYS_to",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "A wind-up toy, a little blue hippo and a music box. Real toys from a child's bedroom come to life in sixteen original Czech tracks.",
    "aboutLong": "Hudba hraček (The Music of Toys) is a collection of Czech children's songs by Red Box Music, inspired by real toys from one child's bedroom. A wind-up toy waits for somebody to turn its key, a little blue hippo rattles for the youngest listeners and a music box thinks very highly of itself. A hedgehog, an earthworm, building blocks and a lullaby join them. First released in 2015, the album has sixteen tracks and was remastered in 2026.",
    "metaDesc": "Hudba hraček (The Music of Toys) by Red Box Music: Czech children's songs inspired by real toys, from a wind-up toy to a little blue hippo rattle.",
    "genres": [
      "Children's Music"
    ],
    "cs": {
      "about": "Hračka na klíček, modrý hrošík nebo hrací skříňka. Šestnáct skladeb inspirovaných skutečnými hračkami z jednoho dětského pokoje.",
      "aboutLong": "Všechno začalo u skutečných hraček z jednoho dětského pokoje. Hračka na klíček čeká, až ji někdo natáhne, modrý hrošík chrastí nejmenším pro radost a hrací skříňka si o sobě myslí, že je ze všech nejchytřejší. Přidá se ježek se žížalou, kostičky i uspávanka. Hudba hraček je album českých písniček pro děti od Red Box Music. Poprvé vyšlo v roce 2015, má šestnáct skladeb a v roce 2026 dostalo nový remaster.",
      "metaDesc": "Hudba hraček od Red Box Music: české písničky o hračkách pro děti. Hračka na klíček, modrý hrošík i hrací skříňka. Album z roku 2015, remaster 2026.",
      "tag": "české písničky o hračkách"
    },
    "tracks": [
      {
        "title": "Klíček",
        "spotify": "1hfndtCIIfM2zbJrXgyO0M",
        "duration": 255,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hrošík",
        "spotify": "7JBIvhT0kFhGZgprmgpz36",
        "duration": 207,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sýkorka",
        "spotify": "2jtj0UgdeDhAdyIeb63ZxW",
        "duration": 119,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "O houbách",
        "spotify": "6X7lwvuAXcLLD1gQAhPERu",
        "duration": 141,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ježek a žížala",
        "spotify": "00chlv6xXu41VRdR1Q8sq6",
        "duration": 163,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Táto, pojď sem",
        "spotify": "2fHPr5rysaI3UAoyMLuNTw",
        "duration": 152,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Bubák",
        "spotify": "24DBPsoeWJG1fvK1r0zheM",
        "duration": 67,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dobrá nálada",
        "spotify": "6PpSSfQL0Mww7yKYtXg4UI",
        "duration": 79,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Zeleninka",
        "spotify": "3irlMtcaOnrwEhnz6RwY39",
        "duration": 78,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Slunce blunce",
        "spotify": "5Yl7yogcTQRqXmBu1QvIMW",
        "duration": 215,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Koník",
        "spotify": "3m4HSz6HXF2jSuBKswUYGj",
        "duration": 229,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hrací skříňka",
        "spotify": "5M22KSGqWaMCTyeqlVZf3S",
        "duration": 189,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Kostičky",
        "spotify": "6XeGHjoY3hWpT2xrLqXI5J",
        "duration": 259,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Uspávanka",
        "spotify": "0fpB0FrKaPSQbpQES49AZf",
        "duration": 265,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dýmka míru",
        "spotify": "22ltGZGyW9ztKd4x91ksrM",
        "duration": 264,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "instrumental": true,
        "title": "Mírová dohra",
        "spotify": "6PAzKIX8jjrLSaOxKx4vEh",
        "duration": 242,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "connections",
    "title": "Connections",
    "artist": "ludwig-smith",
    "type": "Album",
    "date": "2026-10-07",
    "originalYear": 2026,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/58ccbOzEFzk7bK4eb9AODz.jpg",
    "spotify": "58ccbOzEFzk7bK4eb9AODz",
    "links": {
      "apple": "https://music.apple.com/album/6821008997",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mNnLa5YNFIDrXJeOTydP524DVqIKBeMbA",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "Melodic alternative indie rock with an intimate acoustic sound. Twelve stories of love and intimacy exploring the universal human desire for connection.",
    "aboutLong": "Connections is a 2026 alternative indie rock album by Ludwig Smith. On the surface, its twelve songs are simple love stories: two people on the last train, a call to make when you get home, windows lighting up across the city. Underneath runs one of the most basic human needs, the longing to connect. The album moves from chance meetings, attraction and intimacy towards a deeper connection with ourselves, with others, with the world and with something larger than us.",
    "genres": ["Alternative", "Indie Rock"],
    "tracks": [
      {
        "title": "Same Time",
        "spotify": "4bWyO5LE4ZBE7RZuSIziR7",
        "duration": 239,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Into the Beat",
        "spotify": "58tdKqZ3hGy60GLx9uJR8h",
        "duration": 213,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Your Side of Town",
        "spotify": "1XrY4rtgDoSQ2gXbZi5Upu",
        "duration": 210,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Big Bang",
        "spotify": "60OzCTspOpcWkkC1qJUBfb",
        "duration": 196,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "One Stop Later",
        "spotify": "1u99HD7uQhfrN7nSCfXsmb",
        "duration": 234,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Me Too",
        "spotify": "4DCaG8eQL2WKhF73cXfJM9",
        "duration": 238,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Easy",
        "spotify": "6fG3qIm7rWtJWshKQ6AceJ",
        "duration": 248,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Call Me When You Get Home",
        "spotify": "6QtKnZJzATLMCidftlZ063",
        "duration": 200,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Things We're Good At",
        "spotify": "6vHyvKc716b0UjH8nHNB3A",
        "duration": 185,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Lights On",
        "spotify": "1LgfwpvW1Zi9IXT7pHFcW5",
        "duration": 202,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Before You Say It",
        "spotify": "7GoLDZwxF6JJcjbiG3ZL8H",
        "duration": 231,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "All This Time",
        "spotify": "0CFwjCFxxbU3s8CJFmTSxQ",
        "duration": 268,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "im-angry",
    "title": "I'm Angry",
    "artist": "west-coast-mess",
    "type": "Album",
    "date": "2026-07-21",
    "originalYear": 2026,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/4RBIUsCfqgvp01M4rrNr1I.jpg",
    "spotify": "4RBIUsCfqgvp01M4rrNr1I",
    "links": {
      "apple": "https://music.apple.com/album/6792739307",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_lei8mBB_tLQjqGQVj63sYUEB9Z0bMgyeE",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "A collage of live DJ sessions with Malik Reed and Maisha Ray, blending experimental hip-hop, dub and industrial electronics. Minimal, punchy lyrics confront greed, digital manipulation, hypocrisy and collective responsibility.",
    "metaDesc": "Live DJ sessions with Malik Reed and Maisha Ray: experimental hip-hop, dub and industrial electronics confronting greed, manipulation and hypocrisy.",
    "aboutLong": "I'm Angry is a raw DJ set by Malik Reed and Maisha Ray of West Coast Mess, built as a collage of live performances, heavy beats and short, hard-hitting lyrics. Its twelve tracks push back against hypocrisy, manipulation, double standards, consumerism and human indifference. The anger is never there for its own sake. It comes from frustration with today's world, and from knowing that we all share the responsibility for how it looks.",
    "genres": ["Experimental Hip-Hop", "Dub", "Industrial"],
    "tracks": [
      {
        "title": "I'm Angry",
        "spotify": "0RPQ4ab8AP7AsNVZhOyjcU",
        "duration": 214,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Price of Attention",
        "spotify": "01dyCG6VRyigj1FCbT5tDR",
        "duration": 236,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ghosts in the Machine",
        "spotify": "3jcZwdJbcvmZ0RgoJXC3yl",
        "duration": 228,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "False Prophets",
        "spotify": "0sUqDkgHN3iVI3Q78GIOYG",
        "duration": 207,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Double Standards",
        "spotify": "2yOVYbdQvLkhAdEU4VSGD9",
        "duration": 197,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Human Trash",
        "spotify": "1rcuil1Km7PytDytzToLmb",
        "duration": 221,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "New Commandments",
        "spotify": "6aFIUbu8nTigCq7feumOIX",
        "duration": 175,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Human Error",
        "spotify": "6HgZbw5bsm772OtX59ZnnQ",
        "duration": 183,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "We Chose This",
        "spotify": "1UL0YC8HIksZzjs6ixmokI",
        "duration": 209,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "No Excuses",
        "spotify": "69wubEwxUoEOCU0J6fOUGg",
        "duration": 221,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Borders",
        "spotify": "1Fmx9plOlxo6iOp9f8FkO7",
        "duration": 225,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Price of Everything",
        "spotify": "6sPUhSD9ummmNvLFWEkjkJ",
        "duration": 276,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "magic-fragments",
    "title": "Magic Fragments",
    "artist": "maisha-ray",
    "type": "Album",
    "date": "2026-07-01",
    "originalYear": 2026,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/21325wEggfDNl0aLIizqNt.jpg",
    "spotify": "21325wEggfDNl0aLIizqNt",
    "links": {
      "apple": "https://music.apple.com/album/6786287134",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_nXFZQ2TRnEkNracWlsFXOd-2U0ZZsWJQo",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "A delicate meeting of soul and electronica. Maisha Ray captures fleeting moments, quiet emotions and the elusive magic of everyday life.",
    "aboutLong": "Magic Fragments is a 2026 album by Maisha Ray: twelve musical snapshots inspired by her time in Paris. Chance meetings, scents, light and small city details stay with you long after they are gone, from a coffee ring on the table to the last metro and five minutes of rain. Intimate, feminine songwriting meets French musical elegance and contemporary alternative electronica. Maisha calls this new style Soft Electric Poetry.",
    "metaDesc": "Magic Fragments by Maisha Ray: twelve soul and electronica snapshots inspired by Paris, chance encounters and the quiet magic of everyday life.",
    "genres": [
      "Soul",
      "Electronica"
    ],
    "tracks": [
      {
        "title": "Morning Sign",
        "spotify": "1SpT9OpRz8w0onKvjrNwes",
        "duration": 213,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Coffee Ring",
        "spotify": "2XuZ09LtkVbmRdqjaCUUjI",
        "duration": 204,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Little Spells",
        "spotify": "0dnLK6gx9ktFF01QklBFoX",
        "duration": 253,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Open Window",
        "spotify": "2rQe9Kd2tFneS6kCJbKfmf",
        "duration": 227,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Last Metro",
        "spotify": "77QP1DEwTxF9QLZqZooFME",
        "duration": 217,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "White Curtains",
        "spotify": "5yAwvBPFRXbDwxYXOZt1rb",
        "duration": 213,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Golden Sparks",
        "spotify": "2BDja3fMmTGg7ybdSYGuWk",
        "duration": 201,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Voice Note",
        "spotify": "72u2tuTjItcAVerojIAcoN",
        "duration": 213,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Lavender Water",
        "spotify": "5IcyA05OczG6YN3tk9r498",
        "duration": 253,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Borrowed Light",
        "spotify": "6cXMsjlUxTjoPsHYlYBZmt",
        "duration": 243,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Five Minute Rain",
        "spotify": "56iQOffsgBEZAh8ynvBudK",
        "duration": 206,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Magic Fragments",
        "spotify": "4glrusjnm8cJbfPI3Q1A4T",
        "duration": 228,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "friendly-fire",
    "title": "Friendly Fire",
    "artist": "taylor-milles",
    "type": "Album",
    "date": "2026-06-01",
    "originalYear": 2026,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/52x9YXg7rgFzimiafE9U40.jpg",
    "spotify": "52x9YXg7rgFzimiafE9U40",
    "links": {
      "apple": "https://music.apple.com/album/6775955279",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_nkFrMV4TUMgm23y1TLtxGlQX74rpY4Yqg",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "Raw, emotionally charged Americana exploring the human cost of war, the wounds soldiers bring home and the pain passed from fathers to sons. A reflection on loyalty, conscience and the true meaning of courage.",
    "aboutLong": "Friendly fire is a military term for being hit by your own side. Taylor Milles takes it home, to the pain we cause each other in the name of love, duty or higher ideals. The thirteen songs on this 2026 album deal with war and coming home, fathers and sons, trauma handed down through generations and what courage really means. The sound is raw Americana between country, folk and rock. The focus stays on people, not on politics.",
    "metaDesc": "Friendly Fire by Taylor Milles: thirteen raw Americana songs about war, coming home, fathers and sons, and the wounds we cause the people we love.",
    "genres": [
      "Americana",
      "Folk",
      "Country",
      "Rock"
    ],
    "tracks": [
      {
        "title": "Raised on a Flag",
        "spotify": "1fydlHiqvHHs3PAlFTi5vm",
        "duration": 261,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sunday Before the Storm",
        "spotify": "5nB3XwBtPpPkYrP3PSIU7q",
        "duration": 270,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "They Said It's Right",
        "spotify": "4pPwy9jWLoPJTVf6ngsSmC",
        "duration": 241,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "First Time I Didn't Ask",
        "spotify": "6GbzCRXWJgyPwWPzLwC9Mt",
        "duration": 278,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dust Doesn't Talk Back",
        "spotify": "4FQwE0wUY0faDZfU0se93L",
        "duration": 266,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "A Man I Don't Call",
        "spotify": "6f3wkCXOi6Ilndw5Jlb7H9",
        "duration": 293,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Two Versions of Me",
        "spotify": "0GidbF5v8Ola8wD53QQvNu",
        "duration": 300,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "She Sleeps Next to a Ghost",
        "spotify": "2fGKBdQJ4FFKqu58EwTw8N",
        "duration": 320,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "No Parade for This",
        "spotify": "1ykoRPNF0wUPc1NRxDHOok",
        "duration": 281,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I Don't Hate Them",
        "spotify": "3BFTB0d3qZXK9ml58Pdxt5",
        "duration": 245,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "What Strength Really Is",
        "spotify": "07QEo08ChNmZuAktABzXhZ",
        "duration": 199,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Still Wearing It",
        "spotify": "0H9obknXhIpzgaa8aG4r4a",
        "duration": 202,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Friendly Fire",
        "spotify": "5adSCgsM8DeyAhPDtDNXD5",
        "duration": 329,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "afterglow-is-gone",
    "title": "Afterglow Is Gone",
    "artist": "ludwig-smith",
    "type": "Album",
    "date": "2026-05-11",
    "originalYear": 2025,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/0vf39gL6oLGjqSms5Es1SO.jpg",
    "spotify": "0vf39gL6oLGjqSms5Es1SO",
    "links": {
      "apple": "https://music.apple.com/album/6770070095",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_kCoGn8bo5syO7XVtfOdMhEB90cVY1M5JI",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Alternative Rock", "Indie Rock"],
    "about": "Guitar-driven alternative rock with retro indie and punk influences. A raw, melancholic exploration of disillusionment, burnout, depression and the search for human connection.",
    "metaDesc": "Guitar-driven alternative rock with retro indie and punk influences. Raw, melancholic songs about burnout, depression and the search for human connection.",
    "tracks": [
      {
        "title": "Signal Lost",
        "spotify": "4QnU2kYMxeqLUMUKGqaIfc",
        "duration": 264,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Afterglow Is Gone",
        "spotify": "3hKRQV357sbpzfuNpI3YAX",
        "duration": 264,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Everyone's Fine",
        "spotify": "5A7ognyRwEct2zlLpZXuXc",
        "duration": 228,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Just Another Day",
        "spotify": "5a5tZi2Zz5RPeVtkwFI2oe",
        "duration": 218,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Small Talk Kills Me",
        "spotify": "0l64nVhyaINge8uJdvEUQN",
        "duration": 228,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Stay / Leave",
        "spotify": "1jrUcMzC1SNy44xYLjwkIl",
        "duration": 242,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Say It Out Loud",
        "spotify": "6js1fQv2qr1uBfHxnWoYxO",
        "duration": 221,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Too Clear",
        "spotify": "2RAVQYSK71ac0NrldwiSFN",
        "duration": 219,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Back Again",
        "spotify": "4qoytYuv9Ol9nn1Yi7cX6u",
        "duration": 216,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I Guess I Am Okay",
        "spotify": "5Z2r9g3Xb8vAkN4KXswrt6",
        "duration": 204,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Perfectly Empty",
        "spotify": "34Dcy9qsfKs5Wh9ffVXKwn",
        "duration": 268,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Nothing To Say",
        "spotify": "2xahYHuaWNqhwhGPy5wOJR",
        "duration": 295,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "v-kvetine",
    "lang": "cs",
    "title": "V květině",
    "artist": "red-box-music",
    "type": "Single",
    "date": "2026-04-23",
    "originalYear": 2026,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/0ImO6FmDWlVZEMGV3aR0Ob.jpg",
    "spotify": "0ImO6FmDWlVZEMGV3aR0Ob",
    "links": {
      "apple": "https://music.apple.com/album/1895290062",
      "amazon": "",
      "youtube": "https://music.youtube.com/watch?v=t2PZKWV9wzs",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "",
    "tracks": [
      {
        "title": "V květině",
        "spotify": "2TH1kplO5UWNCTPGwz4Yzs",
        "duration": 196,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "system-songs",
    "title": "System Songs",
    "artist": "west-coast-mess",
    "type": "Album",
    "date": "2026-03-27",
    "originalYear": 2025,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/7rJfBBHY30AaTwwep26hrw.jpg",
    "spotify": "7rJfBBHY30AaTwwep26hrw",
    "links": {
      "apple": "https://music.apple.com/album/1888816752",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_nASbVfYdopeimGWTcG6Tp_MFgW-Mt2SO0",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Hip-Hop", "Rap"],
    "about": "Dark, dystopian hip-hop inspired by George Orwell's 1984. Fourteen tracks exploring surveillance, propaganda, manufactured truth, obedience and the erosion of individual freedom.",
    "metaDesc": "Dark, dystopian hip-hop inspired by George Orwell's 1984. Fourteen tracks about surveillance, propaganda, obedience and the loss of individual freedom.",
    "tracks": [
      {
        "title": "1984 Again",
        "spotify": "7CAQ4RGjxDNHImDiOAWOHZ",
        "duration": 257,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Telescreen",
        "spotify": "2QNas8npXS3Ff52rz0jEec",
        "duration": 247,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Newspeak",
        "spotify": "6xWoqrxaKGmOQFzkrybg5F",
        "duration": 218,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "More Noise More Truth",
        "spotify": "620Wgw3KHaA8tcujIsE0Ca",
        "duration": 186,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Two Minutes Hate",
        "spotify": "1ju7M6lSa6GSitCRCE9RfQ",
        "duration": 164,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "War is Peace",
        "spotify": "2tABNcDGTIHENmPj3ZEPHU",
        "duration": 206,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ministries",
        "spotify": "3h6eo6WwAPzrdEUb1KK1p0",
        "duration": 208,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Freedom Is Slavery",
        "spotify": "2GFOdkQTvt21H07IRczNmS",
        "duration": 362,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Room 101",
        "spotify": "4K2iIB3mZ6Uz3BHBhJa6dj",
        "duration": 215,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Under The Chestnut Tree",
        "spotify": "0FQpHXchtxFIYTt1yRuppn",
        "duration": 188,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Song Of The System",
        "spotify": "5rxc1IcxINlGyO8DoHuW70",
        "duration": 232,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Everything Good For You",
        "spotify": "1cmJq87S0s7lgVM3JY6B9H",
        "duration": 200,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Pig Rule",
        "spotify": "76ZpRr7H0hQzMWrE1FNBNB",
        "duration": 142,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hello Mr President",
        "spotify": "5ZbZ7N1w2Z4gg8o28EJdUN",
        "duration": 168,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "power-of-gravity",
    "title": "Power of Gravity",
    "artist": "maisha-ray",
    "type": "Album",
    "date": "2026-02-02",
    "originalYear": 2025,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/4iLG3LN2eCclVPA3txOmh5.jpg",
    "spotify": "4iLG3LN2eCclVPA3txOmh5",
    "links": {
      "apple": "https://music.apple.com/album/1874292762",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_nBHZfUN73E9IvqetMNyfuX6MADOom0fGw",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Electronica", "Soul"],
    "about": "Sensual electronica and soul for slow evenings. Twelve songs about attraction, closeness and the quiet force that pulls two people together.",
    "tracks": [
      {
        "title": "Power of Gravity",
        "spotify": "3r2TdTdtO1KZfFp0ShWEgA",
        "duration": 203,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "It’s the Pull",
        "spotify": "7ETvhoigx5LM0ihnbPJVuy",
        "duration": 230,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Without Touch",
        "spotify": "3It4rn8i7lt8ARZmGyg6I1",
        "duration": 260,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Something in the Room",
        "spotify": "6RYIQc5V7ZS6TQb4TGiBHr",
        "duration": 208,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I Don’t Know Why",
        "spotify": "1yg1fVnM0Ld7lxClPjhJKh",
        "duration": 208,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Held",
        "spotify": "1VUiLuXo1Q7ZDoJyaJ1o4h",
        "duration": 235,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Low Frequency Love",
        "spotify": "3GyNJ1EgyvcPzdQNMcFROi",
        "duration": 203,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "When You Stay",
        "spotify": "7jsyolQ2K5mjpjMa3dBYh1",
        "duration": 199,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Something Dangerous",
        "spotify": "3wX7uGDNDoNLC7XV7Toskh",
        "duration": 248,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Still Pulling Me Back",
        "spotify": "2kfnJTA8JEqb0SVV9dAZwV",
        "duration": 280,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Letting Go Has Weight",
        "spotify": "1E8j647bbqZWPlZMzCsuFU",
        "duration": 224,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I Choose My Gravity",
        "spotify": "262Zku6yWxOL3lp1vwFJXv",
        "duration": 217,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "into-unseen-worlds",
    "title": "Into Unseen Worlds",
    "artist": "ludwig-smith",
    "type": "Album",
    "date": "2026-01-27",
    "originalYear": 2022,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/3Mpm1vdEBpGJXq2VS1p92u.jpg",
    "spotify": "3Mpm1vdEBpGJXq2VS1p92u",
    "links": {
      "apple": "https://music.apple.com/album/1872576761",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_m5LiwydJ0UccE9RL-DzSGZLo9UpzLqdnk",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Electronica", "Breakbeat", "Trip-Hop"],
    "about": "Atmospheric electronica blending breakbeat, trip-hop and hypnotic textures. A journey beyond the visible world, exploring consciousness, dreams and the unknown.",
    "metaDesc": "Atmospheric electronica blending breakbeat, trip-hop and hypnotic textures. A journey beyond the visible world, into consciousness, dreams and the unknown.",
    "tracks": [
      {
        "title": "Unseen Worlds",
        "spotify": "1NavVpSRzTqqy3PX7iD8se",
        "duration": 254,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dream Logic",
        "spotify": "1iDTGEJVqdQaZitC8oMtxS",
        "duration": 262,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Before Words",
        "spotify": "4tfiRHs0pvD9HxPctV1ehU",
        "duration": 313,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Into Hidden Layers",
        "spotify": "1RT7se2Z8Tl6BH1SMA58Ig",
        "duration": 297,
        "feat": [
          "Nadia Solen"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Light Around Me",
        "spotify": "5emGuLtHkGboZkgCUzpzbX",
        "duration": 259,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Infinite Skies",
        "spotify": "65UAGW8keHR1SByBsMQxVM",
        "duration": 296,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Nothing Missing",
        "spotify": "6n2ootCU8Bs9qoaUSW6oxb",
        "duration": 252,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "World Behind the Mirror",
        "spotify": "2los43VEcpcBMH9AHaBGKh",
        "duration": 290,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Everything Opens",
        "spotify": "4ah5UMZo1GKKxGTm3pfmkS",
        "duration": 314,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "House of Light",
        "spotify": "5t8rT85IUu5KDn0v8joSSa",
        "duration": 277,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Let Me Burn",
        "spotify": "18ZleWsvMHhIeaVEUiVxUL",
        "duration": 422,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Soft Happiness",
        "spotify": "5lVIOBUQEAov9cReK8euB6",
        "duration": 296,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "open-land-wide-sky",
    "title": "Open Land Wide Sky",
    "artist": "taylor-milles",
    "type": "Album",
    "date": "2026-01-11",
    "originalYear": 2025,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/7uDhKJ160Bwvro8Er7PAdy.jpg",
    "spotify": "7uDhKJ160Bwvro8Er7PAdy",
    "links": {
      "apple": "https://music.apple.com/album/1868645361",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mu4nf1UCXFVo6hCGgTc47CaAhuOb6g-bY",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Americana", "Country"],
    "about": "Expansive Americana celebrating the American landscape, freedom and belonging. Songs about the land that shapes us, the places we call home and the quiet dignity of everyday life.",
    "metaDesc": "Expansive Americana celebrating the American landscape, freedom and belonging. Songs about the land that shapes us and the places we call home.",
    "tracks": [
      {
        "title": "Open Land Wide Sky",
        "spotify": "02aBfE28L2HFyDP60IyI8f",
        "duration": 231,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "This Ground Knows Me",
        "spotify": "6f4z1qDV7p5tbdC4S3s9Jx",
        "duration": 180,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Raised by Open Land",
        "spotify": "2cIt5DC8iNIHSNDKHARXvo",
        "duration": 228,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Miles of America",
        "spotify": "2S6FDOfHagCc4gBefj8X3Y",
        "duration": 181,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Gravel Road Freedom",
        "spotify": "2dhhXlJguYpim9cmmUulqJ",
        "duration": 182,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Where Words Don’t Matter",
        "spotify": "7zjM4pWDhYII5kUYD8E58T",
        "duration": 199,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Fields My Father Walked",
        "spotify": "134YoafblbWqQAjgvgs28H",
        "duration": 246,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sunday in a Small Town",
        "spotify": "4iSZyILvazFqZyWzdQf9xP",
        "duration": 185,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Home Is Bigger Than Walls",
        "spotify": "5WEe8UEpRcDRWyLpbj791p",
        "duration": 207,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Quiet Pride",
        "spotify": "4xMAsjtEw0qdW3Gwcy5Yeh",
        "duration": 231,
        "feat": [
          "Maggie Rae"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Same Sky Same Stars",
        "spotify": "3gtzGCYom5GxL4ekuCnhcO",
        "duration": 210,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Light Over the Heartland",
        "spotify": "6bD2vziFetmeTSZM6PTdGJ",
        "duration": 200,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "dont-shoot-the-messenger",
    "title": "Don't Shoot the Messenger",
    "artist": "west-coast-mess",
    "type": "Album",
    "date": "2026-01-03",
    "originalYear": 2023,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/5oVtlGmhtyxY95b3tWPiE3.jpg",
    "spotify": "5oVtlGmhtyxY95b3tWPiE3",
    "links": {
      "apple": "https://music.apple.com/album/1866174585",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mAlMr6zWloSEMSW4atUYhzOuNiBpf-gow",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Alternative Hip-Hop", "Electronic"],
    "about": "Alternative hip-hop and experimental electronics exploring anxiety, information overload, fragmented attention and human disconnection. Heavy beats, dark humour and moments of unexpected tenderness.",
    "metaDesc": "Alternative hip-hop and experimental electronics about anxiety, information overload and disconnection. Heavy beats, dark humour and unexpected tenderness.",
    "tracks": [
      {
        "title": "Don't Shoot the Messenger",
        "spotify": "1AsWbIrM7CwvC01TzrtEs6",
        "duration": 179,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Algorithm Owns Me",
        "spotify": "1rdZrzjEpDqbgrYpw0UhAb",
        "duration": 190,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Death's My Coach",
        "spotify": "2GGa4sRnm8OvZW5dAwQuPK",
        "duration": 206,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Empty Notifications",
        "spotify": "2bPPJBJEUrJyA9TZrzNrXL",
        "duration": 178,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Welcome to Survival Mode",
        "spotify": "5jVvylBJqt1xcFthV738in",
        "duration": 191,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Too Many Voices",
        "spotify": "7LOSGSKKz5J82INTFMthqW",
        "duration": 208,
        "feat": [
          "Ludwig Smith"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Masked Up Everyday",
        "spotify": "0YszHozqhKWOZ64kJerDbP",
        "duration": 183,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Panic on Pause",
        "spotify": "6VcBe4Q4czhjSbG7qYr4xo",
        "duration": 174,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Please Hold",
        "spotify": "6JS6JJIANPEbWrGnCUZ9fv",
        "duration": 218,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "People Who Never Show Up",
        "spotify": "6N4ZURE3ieq7QqTfINDPRp",
        "duration": 191,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "We're Still Dancing",
        "spotify": "00d2DIkVx7aY3mJA2DsKhE",
        "duration": 195,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Last Warning",
        "spotify": "08BvOujRaNZd5MimQZRySy",
        "duration": 242,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I'm Still Here",
        "spotify": "1i6v1MtT1EO25tY7Gl9059",
        "duration": 123,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "steps-to-peace",
    "title": "Steps To Peace",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2025-12-12",
    "originalYear": 2021,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/3IwiwD5ECuGuGLrbmutyeD.jpg",
    "spotify": "3IwiwD5ECuGuGLrbmutyeD",
    "links": {
      "apple": "https://music.apple.com/album/1861281652",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mrfum8iboWUJ-vYP-LkcYUs5nA86CPnHU",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Meditation", "New Age"],
    "about": "Calm music for meditation, yoga and quiet moments. Twelve mantras and sacred chants from around the world, from Om Shanti to Ho'oponopono.",
    "tracks": [
      {
        "title": "So Ham",
        "spotify": "1MxiDMm0oIR7880X5ykHCX",
        "duration": 161,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Om Shanti Shanti Shanti",
        "spotify": "4SJKPwjbAafj4AlJaFVOnf",
        "duration": 303,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Harae Tamae Kiyome Tamae",
        "spotify": "0DB5MxRQJWO9ugxSnO0i95",
        "duration": 303,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Gate Gate Paragate",
        "spotify": "4M4eJlvCK1ge1M71gUDCQO",
        "duration": 236,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sabbe Satta Sukhi Hontu",
        "spotify": "79el19GwpQz8ZNm3D0yUJO",
        "duration": 260,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Lokah Samastah Sukhino",
        "spotify": "3gr7cRcgls4JIsawQe0cIy",
        "duration": 209,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ra Ma Da Sa",
        "spotify": "046terGbPRFmY7P2sohkNb",
        "duration": 329,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ubi Caritas",
        "spotify": "7gXn0FgXnrFxnAuOmntDoX",
        "duration": 260,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ishq Allah Ma'bud Allah",
        "spotify": "1GiqX4usQ8XkDNmNCy5CkE",
        "duration": 226,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Nam Myoho Renge Kyo",
        "spotify": "4Ha18CidP5jRSw14AopSZa",
        "duration": 215,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Om Mani Padme Hum",
        "spotify": "6TZNSo9anN7W1lRQ1WXdSr",
        "duration": 319,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ho'oponopono",
        "spotify": "0LToPAI5qsPFb9P7CoemM1",
        "duration": 230,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "the-light-of-christmas",
    "title": "The Light of Christmas",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2025-12-03",
    "originalYear": 2020,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/456BNT3lUG48wpCb5JIKMK.jpg",
    "spotify": "456BNT3lUG48wpCb5JIKMK",
    "links": {
      "apple": "https://music.apple.com/album/1858235044",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_l5YKZasvuAaKULA84VehgYlY18l13i9vI",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Christmas", "Holiday"],
    "about": "Quiet Christmas songs in English and Latin. Snow, candlelight and a silent star for calm winter evenings and peaceful holidays.",
    "tracks": [
      {
        "title": "He Came in Quiet Snow",
        "spotify": "4km8U1F1MRlp2HOxU1l4n3",
        "duration": 208,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Winter’s Hearts",
        "spotify": "6pmPx6CjncRlAkq2eiZ2rb",
        "duration": 168,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Snowfall Alleluia",
        "spotify": "3wfXhSunQ45a0OhoIk0PLo",
        "duration": 227,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Bethlehem Bells",
        "spotify": "4zrcSpElQ6EaFdnznjS1Th",
        "duration": 210,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Silent Star",
        "spotify": "2rRjUA1ETTNZucuaFVBZAy",
        "duration": 202,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Shepherd’s Lullaby",
        "spotify": "6bNrz9uOJEG8imEAqy1YU6",
        "duration": 182,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Winter Grace",
        "spotify": "4fiYmDH95PVnYKkneAsS4n",
        "duration": 211,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Adest Aurora",
        "spotify": "5MuxaIOmNFBxAVVuq71ctU",
        "duration": 167,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "O Stella Clara",
        "spotify": "19kmCUZXHa5pAf5xkAlAt5",
        "duration": 269,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Gloria Nova",
        "spotify": "3pbHqXNK302PBYuT4Q7wyB",
        "duration": 246,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Light for the Smallest",
        "spotify": "2dMkmsGtO4v2sZn5GbshMj",
        "duration": 229,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Quiet Night",
        "spotify": "6dhtVU9gHa99WKn8zdYPC4",
        "duration": 220,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Peace to All",
        "spotify": "3tXtKW0ksFw1tEEgGvmZ9O",
        "duration": 156,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "more-detskych-pisnicek",
    "lang": "cs",
    "title": "Moře dětských písniček",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2025-11-25",
    "originalYear": 2025,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/7kyeFQoWu7tQC2Z9rUCXI2.jpg",
    "spotify": "7kyeFQoWu7tQC2Z9rUCXI2",
    "links": {
      "apple": "https://music.apple.com/album/1856513192",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mZYk2m5-U0kq4KpqktBPBUJA4UzeTvL-s",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "about": "A tired crab, an angry fish and a very slow snail. Czech children's songs from the deep sea, the shallows and a little way beyond.",
    "aboutLong": "Moře dětských písniček (A Sea of Children's Songs) is a 2025 album of Czech children's songs by Red Box Music. It opens by saying hello to the sea and closes by wishing it good night. In between, children meet a tired crab, an octopus, an angry fish, a boneless jellyfish, a slow turtle and a quiet whale. Sixteen songs and one bonus track mix sea creatures, humour and the odd parkour king.",
    "metaDesc": "Moře dětských písniček by Red Box Music: Czech children's songs about the sea, a tired crab, an angry fish, an octopus and a quiet whale. Album, 2025.",
    "genres": [
      "Children's Music"
    ],
    "cs": {
      "about": "Unavený krab, naštvaná ryba a zpomalený šnek. České písničky pro děti z hlubin, z mělčin a občas i odjinud.",
      "aboutLong": "Moře dětských písniček je album českých písniček pro děti, které Red Box Music vydala v roce 2025. Začíná pozdravem Dobrý den, moře a končí přáním Dobrou noc, moře. Mezi tím děti potkají unaveného kraba, chobotničáka, naštvanou rybu, medúzu bez kostí, pomalou želvu i tichou velrybu. Šestnáct písniček a jeden bonus spojuje mořský svět, humor a chuť si zazpívat.",
      "metaDesc": "Moře dětských písniček od Red Box Music: české písničky pro děti o moři, unaveném krabovi, naštvané rybě, chobotničákovi a tiché velrybě. Album z roku 2025.",
      "tag": "české písničky pro děti o moři"
    },
    "tracks": [
      {
        "title": "Dobrý den, moře",
        "spotify": "10Aul4JUpAyF6cZDiim8nu",
        "duration": 114,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Unavený krab",
        "spotify": "1YiFkCXGjn1QAIjpCRhz1A",
        "duration": 179,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Chobot chobotničák",
        "spotify": "4pXdYbUNy16d4QmlBrqhBd",
        "duration": 146,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Tung Tung Sahur",
        "spotify": "1eT36CsHH11lFsaJi24Qwv",
        "duration": 158,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Naštvaná ryba",
        "spotify": "3ThL2jwAvhf7QcYBi1nsiB",
        "duration": 179,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Veselá rybička",
        "spotify": "4HDF743Ubt5zkfVMtp79PM",
        "duration": 141,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Stonožka",
        "spotify": "4Vyf9dO27k5fnjt9Or64oY",
        "duration": 201,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Uka ty svaly!",
        "spotify": "6UAOUpBO9MgpUCiigg6kPD",
        "duration": 105,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Zpomalený šnek",
        "spotify": "6xNJf4JVgcff5hGpOfg355",
        "duration": 141,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Parkour King",
        "spotify": "4jdpPa2oL8pvBqKX2SrtHE",
        "duration": 133,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Medúza bez kostí",
        "spotify": "07aRhlHd4Q9WVDbnsrsBFe",
        "duration": 113,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Nesměj se krabovi",
        "spotify": "0JJhxwwPvPD3EBRZ4Uop8j",
        "duration": 160,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Pomalá želva",
        "spotify": "5zWcHq2MULm16GPGxM29HJ",
        "duration": 145,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Tichá velryba",
        "spotify": "010ZmU8r6C0hGNeud56YYh",
        "duration": 205,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Smutná rybka",
        "spotify": "6EsgLQ4vjn1BKr8ZA17j3s",
        "duration": 151,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dobrou noc, moře",
        "spotify": "4apkKqRDGdicrJZ7M8o4xk",
        "duration": 136,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Wednesday (Bonus)",
        "spotify": "15f6zIJiiZGCsqYxBHpFPg",
        "duration": 223,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "songs-of-ancient-china",
    "title": "Songs of Ancient China",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2025-11-13",
    "originalYear": 2023,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/4ATrlZR0ahWAU50X1MQvjq.jpg",
    "spotify": "4ATrlZR0ahWAU50X1MQvjq",
    "links": {
      "apple": "https://music.apple.com/album/1853997873",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mfPi5PZ8M_bLurlDBqe-K3jfBGh5CgmI4",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["New Age", "World"],
    "about": "Peaceful songs inspired by classical Chinese poetry. Moonlight, misty mountains and falling blossoms for quiet evenings and slow moments.",
    "tracks": [
      {
        "title": "Empty Mountains",
        "spotify": "79HdbSe4l611UQIZerca1c",
        "duration": 206,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Seeking the Hermit",
        "spotify": "2rYWKaBdL6YWl9PobmFcMT",
        "duration": 177,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Man Has Gone",
        "spotify": "6Es6EIIibjuj0gNjESvJaQ",
        "duration": 211,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Spring Will Go",
        "spotify": "0DgqPlnqSy85AIhC6eXhGd",
        "duration": 183,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Willows by the Fen Bridge",
        "spotify": "72Ifxt7KsEcT6CNrejfMf2",
        "duration": 173,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Silk Fan",
        "spotify": "5pqqwddZq5LFssiaHobmRZ",
        "duration": 194,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Song of White Heads",
        "spotify": "4RXOGMzzo1bLPzeTQTy3wr",
        "duration": 183,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Four Quarters of Crab",
        "spotify": "6PmEmeNSPa0Ft01jNzlLs0",
        "duration": 219,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Moonlit Solitude",
        "spotify": "686iqmoEzfKEtzJagfV78s",
        "duration": 179,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Maple Bridge at Night",
        "spotify": "2vFwhj0dh942JT67CgZjXR",
        "duration": 229,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Pearls",
        "spotify": "7gBa9Tk0KcBULRWpB8QaT3",
        "duration": 221,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Pilgrim Awakens",
        "spotify": "148EOwK8jaG1maKmrunh1x",
        "duration": 255,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "By the River Meadows",
        "spotify": "7belLJuyIeTVcR8VaNIqdU",
        "duration": 138,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Chrysanthemums",
        "spotify": "3BSFdXPnzgsn6eLggciWKP",
        "duration": 182,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Tian Di Ren",
        "spotify": "3FQH2qtx6yaAH0ZT7dnufL",
        "duration": 252,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "turn-the-lights-on",
    "title": "Turn the Lights On",
    "artist": "ludwig-smith",
    "type": "Album",
    "date": "2025-10-05",
    "originalYear": 2019,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/11D4iQFpXphiYzeY7MzEe5.jpg",
    "spotify": "11D4iQFpXphiYzeY7MzEe5",
    "links": {
      "apple": "https://music.apple.com/album/1844932656",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_kdquRphAfaOmi-2XcXF48jOkJnpzYPeCU",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Dream Pop", "Indie Electronic", "House"],
    "about": "A vibrant fusion of dream pop, indie electronic, soft house and acoustic folk. Playful, romantic and euphoric, with a touch of melancholy beneath the rhythm.",
    "tracks": [
      {
        "title": "Turn the Lights On",
        "spotify": "6yep2lnsY5SKFrWIfMHU1Q",
        "duration": 205,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Fireworks in My Blood",
        "spotify": "1RbJV91LvrZJgc8aO1flnj",
        "duration": 256,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Neon Hearts",
        "spotify": "6mhLyX4bLfv216gJVCVw8e",
        "duration": 219,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Paper Skies",
        "spotify": "2l48rMPxY4qtzE1wQhXPnX",
        "duration": 191,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dancing in the Shadows",
        "spotify": "0fHXCh2iOkUAFsoQsKgqdG",
        "duration": 294,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Gravity of Love",
        "spotify": "70TAPT3zLILtJTAdl2uACA",
        "duration": 216,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Electric Paradise",
        "spotify": "338JSRuCxBAW2ifOodp5DH",
        "duration": 211,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Underwater Glow",
        "spotify": "66xsp12quw3XAaXfp9bLr9",
        "duration": 210,
        "feat": [
          "Nadia Solen"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Tomorrow’s Bloom",
        "spotify": "73EtsT0O2jGVrnkrN9wNhq",
        "duration": 258,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Silent Disco",
        "spotify": "66ec3GoB2CRPHpwKfBrlcM",
        "duration": 235,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Halo Rising",
        "spotify": "34wANn61AAjx6ca3qX4PJn",
        "duration": 215,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Time to Leave",
        "spotify": "0DC6ezCTzTR6ZXzY9ms3xw",
        "duration": 210,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "One More Sunrise",
        "spotify": "0OOkHFbY6w5C6eX8XftcqB",
        "duration": 188,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Coffee at Midnight",
        "spotify": "6hhbgyBfVSoHa5sBW3U7g2",
        "duration": 174,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "with-my-family",
    "title": "With My Family",
    "artist": "taylor-milles",
    "type": "Album",
    "date": "2025-09-15",
    "originalYear": 2021,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/0uJ7QQAy6TVFGPwqg1QPFA.jpg",
    "spotify": "0uJ7QQAy6TVFGPwqg1QPFA",
    "links": {
      "apple": "https://music.apple.com/album/1840437730",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_lOEBGxSBK-PbGwrRWdhQr5CKoZx_pXK3g",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Americana", "Country"],
    "about": "Warm, heartfelt Americana about family in its broadest sense. Songs of love, faith, friendship, shared work and the bonds that connect generations and communities.",
    "metaDesc": "Warm, heartfelt Americana about family in its broadest sense. Songs of love, faith, friendship, shared work and the bonds that connect generations.",
    "tracks": [
      {
        "title": "With My Family",
        "spotify": "4SaPQpt1IlElsmx6nZ8rNF",
        "duration": 270,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "My Father's Hands",
        "spotify": "6ijBZYTmhWEJxWA5ltml3m",
        "duration": 238,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Brothers in the Dust",
        "spotify": "2ZVkY8soBDU2cI0v4GHUZv",
        "duration": 235,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Your Side of Me",
        "spotify": "6LDZ9phcFNyJaCPV7AkZky",
        "duration": 262,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Worker's Prayer",
        "spotify": "5KlUS60vTiag8jKUb6Gbk3",
        "duration": 197,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Land We Share",
        "spotify": "2FQMhShgMWCzfek7uxoiOs",
        "duration": 215,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Beneath Mount Si",
        "spotify": "3y6PIKyEhBbaJgpVmVyicH",
        "duration": 288,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Bible on the Table",
        "spotify": "212OLZjO55BVQPKALFLsh4",
        "duration": 259,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "A Woman's Spirit",
        "spotify": "5U9R6aFus63moMhzEB89Vl",
        "duration": 261,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Children Running Free",
        "spotify": "7pyJcwWSMzoqM0vaIIwu0x",
        "duration": 195,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Roots and Roads",
        "spotify": "7LX0hEQ9ejvbZ7XOvIMBhz",
        "duration": 279,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "One Nation Yard",
        "spotify": "573icnRA681wC9MtOAK9zU",
        "duration": 173,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Last Chair",
        "spotify": "4A1qug9KOmJj9u7yAwDtQl",
        "duration": 232,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Grandma's Pie",
        "spotify": "1mwSiPmUmMScs33DQzaB7V",
        "duration": 185,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "im-just-a-tourist",
    "title": "I'm Just A Tourist",
    "artist": "maisha-ray",
    "type": "Album",
    "date": "2025-09-02",
    "originalYear": 2023,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/6kFdmH1Rj8bycbBZxi8o4w.jpg",
    "spotify": "6kFdmH1Rj8bycbBZxi8o4w",
    "links": {
      "apple": "https://music.apple.com/album/1837448670",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_khrfhYGWXxZxWTZpGnl6LM_z9XIqifBp4",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Electronica", "Soul"],
    "about": "Electronica with a suitcase. Barcelona, Rome, Prague, Berlin and Amsterdam in twelve travel songs about getting lost and finding something.",
    "tracks": [
      {
        "title": "I'm Just A Tourist",
        "spotify": "2gyaxrAgKeFujaDRjA4xnJ",
        "duration": 232,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Barcelona",
        "spotify": "3fbG1ZG8lbh8qTi7fDYE7P",
        "duration": 186,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Brass And Bones",
        "spotify": "04NDcUxoJCaZMdH3mZtHuX",
        "duration": 248,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Café Banale",
        "spotify": "4bs8xFd6VWA9BpoaTRjHf1",
        "duration": 269,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "In Zadar",
        "spotify": "2jnLy5yPc33QoTQfJj8giE",
        "duration": 292,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Rome's On Fire",
        "spotify": "4gxIKTxW0B13Bzhauz7Xh4",
        "duration": 257,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Kafka's Prague",
        "spotify": "55yee1BTOj5C9sHfPsz3aS",
        "duration": 314,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Berlin",
        "spotify": "6sFr7hHAVHXTVbtDhip4NX",
        "duration": 320,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Bridges Of Light (AMS)",
        "spotify": "0Xvx19ZKpw7UVKQyvRJ8KS",
        "duration": 273,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Town Unknown",
        "spotify": "1Ec2LmqM8pdl9iBIVeR9sk",
        "duration": 374,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Packing Light",
        "spotify": "4brvNYo6kPGCdDj4fWJg3D",
        "duration": 237,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Just Got Back",
        "spotify": "1tLMATe0s4VGCSem8EDuOj",
        "duration": 243,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "this-is-war",
    "title": "This Is War",
    "artist": "west-coast-mess",
    "type": "Album",
    "date": "2025-08-13",
    "originalYear": 2021,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/2gifSq7uSvCUoB58Nh9t8g.jpg",
    "spotify": "2gifSq7uSvCUoB58Nh9t8g",
    "links": {
      "apple": "https://music.apple.com/album/1833275368",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_l5eJqnrNYhLu0EnwTlBjZFcoEKlHTx4FM",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Hip-Hop", "Rap"],
    "about": "Hard-hitting protest rap combining rock energy, heavy bass and electronic beats. A confrontation with war, violence, abuse of power and social division, driven by anger, courage and humanity.",
    "metaDesc": "Hard-hitting protest rap with rock energy, heavy bass and electronic beats. A confrontation with war, violence, abuse of power and social division.",
    "tracks": [
      {
        "title": "This Is War",
        "spotify": "0yXiTQGwBtdp42rsHc8ddZ",
        "duration": 198,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Don't Tell Me To Calm Down",
        "spotify": "07GsjiZnPDJ8p4NH0UzR37",
        "duration": 243,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "City Is Burnin'",
        "spotify": "1137xpbSyx6JjJqwpd3UFL",
        "duration": 198,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sick System",
        "spotify": "0d33EaEIGNHZvqWzdNn4SO",
        "duration": 206,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Frozen Empire",
        "spotify": "4HAOSS3aPGCQIDghogLpZE",
        "duration": 179,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Planet of Apes",
        "spotify": "2jyh1ypJ3RYOwsP794eBY9",
        "duration": 220,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Generation Burn",
        "spotify": "2jR19NCN7cHYJsfQuti1yE",
        "duration": 194,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Feed the Beast",
        "spotify": "1Pz2jukQzJRW7j4O9eoO8I",
        "duration": 226,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Blood Borders",
        "spotify": "5uhrfEPJeRDS5tQTrm5M7f",
        "duration": 233,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Freedom On Sale",
        "spotify": "26qYjBI2KCR48nGn8c0Zco",
        "duration": 195,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Focus the Fire",
        "spotify": "2dcqa4caPMoiRmCAm5lcmS",
        "duration": 174,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Quiet Doesn't Mean Weak",
        "spotify": "6wLXFWF7fhjEeJ7yjDBF3o",
        "duration": 244,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "One by One",
        "spotify": "35hQSgcPah0LR4cCw9StHY",
        "duration": 211,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I Know Where I Stand",
        "spotify": "6G4nxOSyKJNgecz7BmnTuR",
        "duration": 221,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Raise the Vibe",
        "spotify": "2jHAEvAZMEi8VW5YsJVn9O",
        "duration": 220,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "War the World Needs",
        "spotify": "5eAzllErmtdj3boUwu7UcW",
        "duration": 224,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "One War One Love",
        "spotify": "1EmfVdFi5uOe0dVi8ObD0R",
        "duration": 205,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "you-me-we",
    "title": "You Me We",
    "artist": "ludwig-smith",
    "type": "Album",
    "date": "2025-07-17",
    "originalYear": 2016,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/0bCNu3IcK3BWWfmIzOfCIV.jpg",
    "spotify": "0bCNu3IcK3BWWfmIzOfCIV",
    "links": {
      "apple": "https://music.apple.com/album/1827368403",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_le78Ze_sCbISjz6kFsDWPCHCrWNl-oJD4",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Indie Pop", "Folk"],
    "about": "Poetic indie pop blending acoustic folk, warm electronics and expressive melodies. Stories of love, imagination and the extraordinary beauty of ordinary moments.",
    "metaDesc": "Poetic indie pop blending acoustic folk, warm electronics and expressive melodies. Stories of love, imagination and the beauty of ordinary moments.",
    "tracks": [
      {
        "title": "Golden Girl",
        "spotify": "46CbPDJsNHxEADwmkmTfUz",
        "duration": 182,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Queen of Diamonds",
        "spotify": "45zsLpEkmNuYx6z3kdAuKD",
        "duration": 224,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "It's Just a Play",
        "spotify": "2WcEOxP9W6yuAKEKQQ09iS",
        "duration": 253,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Mr. Wish",
        "spotify": "7ofl54AtHckJFnm0nrVoES",
        "duration": 212,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Mona, Mon Amour",
        "spotify": "2IwClcAu1zdQCglvhJlV7t",
        "duration": 175,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "In Every Flower",
        "spotify": "4nUmQNkisFDUEkIHpIlh8P",
        "duration": 178,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Edge of the World",
        "spotify": "4VoCGMWYhelNeTpkJ4c8JV",
        "duration": 219,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Fairy Tale",
        "spotify": "3c1gKwWgdlWxtuzsGD6rTj",
        "duration": 168,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Don't Say, Don't Play",
        "spotify": "25ZpDwONkAYk8ug38ZFrZQ",
        "duration": 205,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Above",
        "spotify": "4LTMYO3jzyjKuJGmHTV0ei",
        "duration": 211,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "After the Storm",
        "spotify": "2zz8QKeLc4S8pHrnjSf7iq",
        "duration": 235,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Calvary",
        "spotify": "6hsNvGj5yrrdkRczjAnwXc",
        "duration": 254,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Let It Be Love",
        "spotify": "0jgtpIdh9PuN5cZxvGhJSX",
        "duration": 149,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Golden Girl Bonus Track - Dance Mix",
        "spotify": "5RVzHV2Q1qHfng6ZwHOKTG",
        "duration": 261,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "back-to-the-man",
    "title": "Back to the Man",
    "artist": "taylor-milles",
    "type": "Album",
    "date": "2025-06-23",
    "originalYear": 2018,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/74e9hDroRMn3HCGY3YB5IM.jpg",
    "spotify": "74e9hDroRMn3HCGY3YB5IM",
    "links": {
      "apple": "https://music.apple.com/album/1822240323",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_l4wupSxWzWQpvI_Nd8uShBvjMFaC4OtUk",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Folk Rock", "Americana"],
    "about": "Earthy folk rock and Americana exploring what it means to be a man, a father and a partner. Songs about responsibility, vulnerability, integrity and the quiet strength found in everyday life.",
    "metaDesc": "Earthy folk rock and Americana about what it means to be a man, a father and a partner. Songs of responsibility, vulnerability and quiet strength.",
    "tracks": [
      {
        "title": "Back to the Man",
        "spotify": "7M4vmSdEsCJ3p7YB9AeUyA",
        "duration": 187,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Stand Like a Man",
        "spotify": "5c5hziNSnYUNhfJb9VwCgM",
        "duration": 200,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Fix What You Can",
        "spotify": "0p4Ktn3bE8sF6ndX77xUkB",
        "duration": 225,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Half a Tank, Full Heart",
        "spotify": "0qm9qwtxK5O42F9fTNOv7k",
        "duration": 227,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "One Day My Son",
        "spotify": "7MrXXgCWR3GDfUXBMUxjVX",
        "duration": 241,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Before It's Gone",
        "spotify": "44VujWagKGZCVn2n1HKM3N",
        "duration": 168,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "She Can Feel You",
        "spotify": "3BObdYv7WChkOwqk2Q57lE",
        "duration": 202,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "To My Daughter",
        "spotify": "73tQDoO2GKZdoBVuF2bQ9X",
        "duration": 151,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Work Is Never Done",
        "spotify": "37MWX8sOIIeWQzu32RFlrX",
        "duration": 187,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "In the Shed",
        "spotify": "5ikT9CHXPIyvsWjjqxMtmW",
        "duration": 199,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Faith and Wood",
        "spotify": "3CBc0xW8TVjWk7p4IccYAS",
        "duration": 188,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Let the World Be Loud",
        "spotify": "6taUBMFa4bN8TBSHFX9afe",
        "duration": 180,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Still Scared, Still Here",
        "spotify": "1H86obTaicerkX1zopuaQq",
        "duration": 205,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Keep It Between Us",
        "spotify": "4WxU2p56MUxBnfkLNyNSK1",
        "duration": 213,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "goddess",
    "title": "Goddess",
    "artist": "maisha-ray",
    "type": "Album",
    "date": "2025-06-06",
    "originalYear": 2020,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/3oS0xaWR3RzNHf1LZoeeoL.jpg",
    "spotify": "3oS0xaWR3RzNHf1LZoeeoL",
    "links": {
      "apple": "https://music.apple.com/album/1819237329",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_nLinpa7i1-C3LJNdPqLnmPODnSmyf1r5A",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["R&B", "Soul"],
    "about": "Intimate soul and R&B about womanhood, boundaries and inner strength. Tender, unapologetic music for coming back to yourself.",
    "tracks": [
      {
        "title": "The Gate",
        "spotify": "1Yhp6e56WxxNdT7e0K9LIB",
        "duration": 187,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Too Much Woman",
        "spotify": "52nFvN1OzIuTlmWG4ODpJj",
        "duration": 202,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Don't Push",
        "spotify": "198IWteLCzGK8LYjqe2LHe",
        "duration": 177,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Silk Skin",
        "spotify": "4U9cLnrx8lRBz7oSX7jJHK",
        "duration": 221,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Tears Are Gold",
        "spotify": "5HeQyoigFcbyRtrejuQeQc",
        "duration": 185,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Glass Heart",
        "spotify": "6d9RMr0CFnrlstBPQExHRA",
        "duration": 177,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "No Means No",
        "spotify": "20PwklIzpuYJisIxn8TgKi",
        "duration": 210,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "In My Body",
        "spotify": "5MxX4KG87msI8sJKBFh77P",
        "duration": 193,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Moon Cycles",
        "spotify": "3cWiTao8OEpNGhavaS4EfY",
        "duration": 225,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Break and Bloom",
        "spotify": "61mhTaaxQf2BAdLhmPsqZm",
        "duration": 202,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Daughter Generations",
        "spotify": "3j9fprBoSyRV1a8D7eFQ5w",
        "duration": 237,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Still Voice",
        "spotify": "4MZ0WFsChRGcQywJOX4ryl",
        "duration": 204,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Goddess",
        "spotify": "4Eri94HsKVB9Q3T8VEdA2r",
        "duration": 230,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "This Is a Gift",
        "spotify": "0PLCDWorwjZj4Jsa605w4N",
        "duration": 199,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "real-life-shit",
    "title": "REAL LIFE SHIT",
    "artist": "west-coast-mess",
    "type": "Album",
    "date": "2025-05-27",
    "originalYear": 2019,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/1CwXsT3oMLONyrLlIwSKUm.jpg",
    "spotify": "1CwXsT3oMLONyrLlIwSKUm",
    "links": {
      "apple": "https://music.apple.com/album/1816847623",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_k9ilIKmsLea2ohwnv-1dLJt5FGpGTf95s",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Hip-Hop", "Rap"],
    "about": "Raw, uncompromising hip-hop about everyday survival, financial pressure, anxiety, sleepless nights and personal struggles. Real stories without filters, romanticisation or easy answers.",
    "metaDesc": "Raw, uncompromising hip-hop about everyday survival, money, anxiety and sleepless nights. Real stories without filters, romanticisation or easy answers.",
    "tracks": [
      {
        "title": "No Metaphors",
        "spotify": "2N5hWEioANRAgFmNKgCOtK",
        "duration": 207,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Pain Don’t Leave!",
        "spotify": "2hTnWMvv4WT4iPITc9HuXw",
        "duration": 170,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Half Dead",
        "spotify": "5VqM5DkYzPRQdZYx8P4M6S",
        "duration": 189,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Last Nerve",
        "spotify": "5xgHK8l2ATqmxRYnzkiLFr",
        "duration": 175,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Two Digits",
        "spotify": "6hOyY8esTMZGsAnGLji4rj",
        "duration": 181,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "No Therapy Left",
        "spotify": "0dUWMYAgESGYep38RwXhbQ",
        "duration": 158,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "No Filter Nights",
        "spotify": "5wfRE3gm4xQIUhyIUVtKIa",
        "duration": 169,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Daddy Issues",
        "spotify": "0dAAXpLWVsT0YiL7IvCnSb",
        "duration": 198,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "You Ain’t Real",
        "spotify": "0IAq17LiFOqy04xzPhphTD",
        "duration": 177,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Silence Is Louder",
        "spotify": "55cd56yUs8i2G2CyqdZ6Ux",
        "duration": 206,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Clean Me Up Later",
        "spotify": "7GUpXDXMtnPRUUL3mZM61N",
        "duration": 189,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hey Bro",
        "spotify": "2lglPKb1CqQwr1mtWMjwiG",
        "duration": 195,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Life Happens.",
        "spotify": "6x4R0y7DvDEIk5RlHUstxz",
        "duration": 239,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "This Is Real Love",
        "spotify": "4dVrLr7dvEvfnD5fYaAaQ7",
        "duration": 234,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Post-Apo Story (Bonus Track)",
        "spotify": "3uED2TYFTWcSLlpMsop0cu",
        "duration": 214,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "sacred-touch",
    "title": "Sacred Touch",
    "artist": "maisha-ray",
    "type": "Album",
    "date": "2025-03-08",
    "originalYear": 2018,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/0J3YnP4t1cwXNzWMS3osyj.jpg",
    "spotify": "0J3YnP4t1cwXNzWMS3osyj",
    "links": {
      "apple": "https://music.apple.com/album/1799582944",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_ktzRFAKQkDoJmH74mxhZSSHl6-KREkNvA",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Electronica", "Soul"],
    "about": "Atmospheric electronica with a soul heart. From loneliness and broken mirrors to self-love, sunlight and letting go.",
    "tracks": [
      {
        "title": "Nobody Loves Me",
        "spotify": "4MNmh2vCoK5Casf1GjgJfk",
        "duration": 212,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Fading Signals",
        "spotify": "0hGcbTunzW9tDrDSZf6CrZ",
        "duration": 216,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dance With Me",
        "spotify": "5wVoJHjSqMgLxsHQHCxS5N",
        "duration": 228,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Black Honey",
        "spotify": "6cWUxUIwg3y4ifFrxAfIQi",
        "duration": 217,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Butterfly",
        "spotify": "2OlymSwzYXt9LtwkKhfgdW",
        "duration": 182,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Broken Mirror",
        "spotify": "58g2rkthQkuXsq2tKruR0O",
        "duration": 265,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Rain Detox",
        "spotify": "6uXRGqsRci1UbV1VG8czl5",
        "duration": 222,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Floating Free",
        "spotify": "0czA4R3DAIbuYB6E6a5D55",
        "duration": 157,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dream Frequency",
        "spotify": "3a69hfwrAdwYbR4LCQrGbU",
        "duration": 232,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Love Yourself",
        "spotify": "36rzIVfktEQIBRb8PphSIm",
        "duration": 191,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Moonwalker",
        "spotify": "2XrqhM0YDCLnhiOWd5po4L",
        "duration": 217,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sacred Touch",
        "spotify": "62TqzfV8t48jiMBUOGTHQt",
        "duration": 233,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I Am Everything",
        "spotify": "5jJ6A1OGWxmX96jz8ysSSe",
        "duration": 233,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Thank You",
        "spotify": "6n1ZETz8Pywtoaz0qPSTcD",
        "duration": 244,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "queens-of-the-night-neo-soul-mix",
    "title": "Queens of the Night (Neo-Soul Mix)",
    "artist": "west-coast-mess",
    "type": "Single",
    "date": "2025-03-03",
    "originalYear": 2016,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/6OK1zEQD1Imvqib5AXWyH4.jpg",
    "spotify": "6OK1zEQD1Imvqib5AXWyH4",
    "links": {
      "apple": "https://music.apple.com/album/1799906569",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_k9ONl5F1FgQdeTT0r1CJ0VFAQsdDamIRc",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Neo-Soul", "Hip-Hop"],
    "about": "A nocturnal blend of neo-soul and hip-hop celebrating female strength, independence, confidence and freedom of expression.",
    "tracks": [
      {
        "title": "Queens of the Night - Neo-Soul Mix",
        "spotify": "5uSxybjb8RKfaWII7GP7sP",
        "duration": 235,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "i-like-em-big-deep-house-mix",
    "title": "I Like ‘Em Big (Deep House Mix)",
    "artist": "west-coast-mess",
    "type": "Single",
    "date": "2025-03-02",
    "originalYear": 2015,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/3fzpg7sLm4oJolzgKHwABw.jpg",
    "spotify": "3fzpg7sLm4oJolzgKHwABw",
    "links": {
      "apple": "https://music.apple.com/album/1799890553",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mGjn0-d2FmGYOFMKde0eazK4slCdQcbh4",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Deep House", "Hip-Hop"],
    "about": "Playful deep house with a hip-hop attitude. A humorous, unapologetic dance-floor celebration of curvy women, body confidence and attraction beyond conventional beauty standards.",
    "metaDesc": "Playful deep house with a hip-hop attitude. A humorous, unapologetic dance-floor celebration of curvy women and body confidence.",
    "tracks": [
      {
        "title": "I Like ‘Em Big - Deep House Mix",
        "spotify": "4mDNW2uWntlwOQJLrzOffg",
        "duration": 190,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "road-to-light",
    "title": "Road to Light",
    "artist": "taylor-milles",
    "type": "Album",
    "date": "2025-03-02",
    "originalYear": 2015,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/6VXP1ZUcTwUkcNCf8GpuHi.jpg",
    "spotify": "6VXP1ZUcTwUkcNCf8GpuHi",
    "links": {
      "apple": "https://music.apple.com/album/1798771739",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mzrjx0yazlWEaMIOPUrjdDU-5N4Ld-0Ss",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Folk Rock", "Blues", "Americana"],
    "about": "An introspective concept album blending atmospheric folk rock, blues and Americana. A spiritual journey through solitude, doubt, guilt and forgiveness towards self-discovery, hope and inner peace.",
    "metaDesc": "An introspective concept album blending folk rock, blues and Americana. A spiritual journey through solitude, doubt and forgiveness towards inner peace.",
    "tracks": [
      {
        "title": "Revelation",
        "spotify": "3qDQVlbqzAlfSnskcLfJJu",
        "duration": 201,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Stranger in the Mirror",
        "spotify": "58PQ0spx0UweYmxZRYbgwl",
        "duration": 191,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Between the Sound",
        "spotify": "58kXD57JFXGKqWyE65nEBn",
        "duration": 220,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Road to No One",
        "spotify": "5B2rhFXCGYiP0KzErs5Fpk",
        "duration": 213,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The River Sleeps",
        "spotify": "4MlmGIgYPZOLBgTCvdWyM9",
        "duration": 201,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Land for My Soul",
        "spotify": "3DtD5z76UD2iJsaxZzlT4J",
        "duration": 212,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Buried Sins",
        "spotify": "6LFjvEknTtVDTge5y3zCdB",
        "duration": 204,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Road We Walk the Same",
        "spotify": "4PZtVOzkfDSRofgtzMBzFC",
        "duration": 153,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Voices in the Dust",
        "spotify": "4rpQj54gB36DoQ6e0Wg2a0",
        "duration": 213,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Shadows and Light",
        "spotify": "1uq0JH7s3gMIMEuAAe3HwG",
        "duration": 192,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hollow Man",
        "spotify": "1x1r2ucgW68L2A29VFqrCN",
        "duration": 207,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The One",
        "spotify": "5Tw9pS6AGQQtJ6ED8ztr93",
        "duration": 239,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "A Prayer in the Wind",
        "spotify": "3ASAsaEANwLjK1An1cbwQM",
        "duration": 193,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Rise Up",
        "spotify": "6ZkzFBupCjGYhZRrZjIjqZ",
        "duration": 194,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Revelation (Epilogue)",
        "spotify": "0p2xxGoi93EGS3qG29VGkZ",
        "duration": 72,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Waves (Bonus Track)",
        "spotify": "0etAsoXyCELY1j3mmHVYzT",
        "duration": 235,
        "feat": [
          "Claire D."
        ],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "finest-on-pine",
    "title": "Finest on Pine",
    "artist": "west-coast-mess",
    "type": "Single",
    "date": "2025-03-01",
    "originalYear": 2014,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/1GL6NRdxbe8G5JenMH2Fey.jpg",
    "spotify": "1GL6NRdxbe8G5JenMH2Fey",
    "links": {
      "apple": "https://music.apple.com/album/1799555987",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mEOuIKbMRkeYAsypDtBW4oDM7YLm7O8fI",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Hip-Hop", "Rap"],
    "about": "A West Coast hip-hop tribute to strong, independent women who refuse to back down. Two versions, Extended and Man's View, offer different perspectives on the same theme.",
    "metaDesc": "A West Coast hip-hop tribute to strong, independent women who refuse to back down. In two versions, Extended and Man's View.",
    "tracks": [
      {
        "title": "Finest on Pine - Extended",
        "spotify": "3Dn3y9d6knk31H8vYX71a0",
        "duration": 217,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Finest on Pine - Man’s View",
        "spotify": "35s4VBRlTcrgiScDD60QAo",
        "duration": 198,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "grandpa-s-songs-for-kids",
    "title": "Grandpa's Songs for Kids",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2025-02-24",
    "originalYear": 2024,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/3q6t0LikAQ6wGb7amn6IMb.jpg",
    "spotify": "3q6t0LikAQ6wGb7amn6IMb",
    "links": {
      "apple": "https://music.apple.com/album/1797476927",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mpuEZ1eFqNXYcP0-di8DAXF7pjKofDU2A",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Children's Music"],
    "about": "Playful English songs for little kids. A sick elephant, a happy fox, a big tractor and plenty of puddles to jump in.",
    "tracks": [
      {
        "title": "Little Singing Sprite",
        "spotify": "6xqxdbMpStZVHdzIEsSPBO",
        "duration": 159,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Mom Cooks",
        "spotify": "4EM2rE4q4PP42SKxGlLQ57",
        "duration": 88,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sick Elephant",
        "spotify": "2mBSYwXK7R3g8YlNrBEiD8",
        "duration": 204,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Wet Sparrow",
        "spotify": "4SJmZmuoe67GjSQRuCqn8f",
        "duration": 104,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Careless Snake",
        "spotify": "2dSuxHoC3RyhXr01QdBBd8",
        "duration": 109,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Beetle's House",
        "spotify": "1ER97UUOflzGhF8t384WoK",
        "duration": 204,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Harry Whistles",
        "spotify": "0LY3O8OBNuyUcrdu5yyfjR",
        "duration": 140,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Happy Fox",
        "spotify": "2kMTRMPcvZVzraOhJjya8j",
        "duration": 149,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Mud and Puddles",
        "spotify": "3fDLDU2J0hhiw5zXCA5en2",
        "duration": 130,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Big Tractor",
        "spotify": "60KY581Onh73Hpez09Cxmq",
        "duration": 118,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "My Centipede",
        "spotify": "4yWfPsZvC4lTnk623hJCNd",
        "duration": 157,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Cradle of Dreams",
        "spotify": "5Z2ojvXZYq4dXAefWbhQwq",
        "duration": 196,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Just Say Fly",
        "spotify": "2yGSabdXIRnP1yKSfymyAe",
        "duration": 208,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "My Little Puppy",
        "spotify": "6izeFnj2G9whtQqrW9fE6Q",
        "duration": 90,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Angry Fish Bonus Track",
        "spotify": "1InHVeht9KZei2NVkxYtVz",
        "duration": 174,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "love-right-now",
    "title": "Love, Right Now!",
    "artist": "ludwig-smith",
    "type": "Album",
    "date": "2025-02-21",
    "originalYear": 2013,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/5B2QNKCtTYvwFIVjCeHMwM.jpg",
    "spotify": "5B2QNKCtTYvwFIVjCeHMwM",
    "links": {
      "apple": "https://music.apple.com/album/1796993745",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_lPb87dTXivZqbHfOiL5OH1WcuNn7gxdVU",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Dream Pop", "Electronic", "Ballads"],
    "about": "Melodic dream pop and electronic ballads exploring love as a transformative force. A journey through longing, vulnerability, healing and emotional awakening.",
    "tracks": [
      {
        "title": "Getting Better",
        "spotify": "5mbVa7aetxaJuppG00GW9Z",
        "duration": 194,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Right Now",
        "spotify": "1DE2AFyE2kwI4ICSPWwSkj",
        "duration": 189,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Love So Magical",
        "spotify": "3WXnffjpEeo5CbdqExkcXf",
        "duration": 203,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Girls Up High",
        "spotify": "2qZVOhnhBGgY3Toh54vReB",
        "duration": 235,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "You're My Cure",
        "spotify": "2wxVpcG8AVyseOTDSwPQg8",
        "duration": 226,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "A Thousand Words",
        "spotify": "0ZK8lBgAd6gWwCbyfbDzpq",
        "duration": 194,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hundreds of Miles",
        "spotify": "5XPTeJQSIc9xfs27gfCxsQ",
        "duration": 197,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Before the Gates",
        "spotify": "5lLhEdyztZBDF2COQ78y3b",
        "duration": 234,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Birds (From the Musical Queen Ruth)",
        "spotify": "7qVD7F89X7bRb4v62uq8F9",
        "duration": 217,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Falling Like Rain",
        "spotify": "2wrTx1CDoFS0GLX3Xq3F6L",
        "duration": 226,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Temple of Love",
        "spotify": "4vDHc6sFxv0QIX6BU7pq7q",
        "duration": 214,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Should've Known",
        "spotify": "3t20z1hmmRc9xTMtfYNZ7Q",
        "duration": 163,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "world-lullabies",
    "title": "World Lullabies",
    "artist": "red-box-music",
    "type": "Album",
    "date": "2025-02-20",
    "originalYear": 2019,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/5PgjhwBQBy7qMqIbE4bN7H.jpg",
    "spotify": "5PgjhwBQBy7qMqIbE4bN7H",
    "links": {
      "apple": "https://music.apple.com/album/1796904434",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_lW2ikK2U6i9fFg5JNQp6-8ZaB0G015YOY",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Children's Music", "Lullabies"],
    "about": "Gentle bedtime songs inspired by nine countries. Lullabies for babies and children in English, Spanish, Portuguese, Japanese and Czech.",
    "tracks": [
      {
        "title": "My Little Monkey (China)",
        "spotify": "4LBCj9GFUXdCKoMnV8OuEO",
        "duration": 134,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Northern Lights (Sweden)",
        "spotify": "0PcIK0IXf9O7RuuMtQx5Ri",
        "duration": 149,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Song of the Ocean (Brazil)",
        "spotify": "7eC3aZrM2kgeL7yfAfjsFL",
        "duration": 222,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Magic Forest (Brazil NATIVE)",
        "spotify": "2fCl3pZvOfFc7bmiK7zVKp",
        "duration": 201,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Mountain Lullaby (Japan)",
        "spotify": "3s3NF9xFzrKgJ0RaGm91Gt",
        "duration": 267,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "African Night Spirit (South Africa)",
        "spotify": "3vJiZpWhbrEGcA5PEjv9ad",
        "duration": 232,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Duerme, Duerme (Mexico NATIVE)",
        "spotify": "6WiWcf5nq2Mv5pFre7HQrw",
        "duration": 193,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Rain's Lullaby (Brazil NATIVE)",
        "spotify": "6ThNtc3rwgT8LHBwa4VOEr",
        "duration": 219,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Song of Sakura (Japan NATIVE)",
        "spotify": "0vFzGusTkqh9TjjKmfLfEM",
        "duration": 232,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Little Elephant (India)",
        "spotify": "4ev8F01JR6gVduW3ixjdDe",
        "duration": 191,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Moonlit Song (USA)",
        "spotify": "3zrn8gdQ5PydlZpX5BfBlk",
        "duration": 201,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sleep, My Love (Czech NATIVE)",
        "spotify": "0rDnwKA8JaI79UywTpsxGR",
        "duration": 164,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Angels of Mexico (Mexico)",
        "spotify": "158Jz5GDAnE7mcxdlw07OU",
        "duration": 239,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "13-deadly-sins",
    "title": "13 Deadly Sins",
    "artist": "west-coast-mess",
    "type": "Album",
    "date": "2025-02-19",
    "originalYear": 2017,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/0QoydaTU0iuIlyjdRHKy5q.jpg",
    "spotify": "0QoydaTU0iuIlyjdRHKy5q",
    "links": {
      "apple": "https://music.apple.com/album/1796733567",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_lGdLXinUoaoZaukYuAV20NID77Kp6ys-4",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Hip-Hop", "Funk", "Electronic"],
    "about": "Thirteen tracks exploring the modern faces of human weakness. Hip-hop, funk and electronic beats meet biting satire about greed, envy, vanity, hypocrisy and moral corruption.",
    "metaDesc": "Hip-hop, funk and electronic beats meet biting satire. Thirteen tracks about modern human weakness: greed, envy, vanity, hypocrisy and moral corruption.",
    "tracks": [
      {
        "title": "Less is More (Greed)",
        "spotify": "5dFkfblUzzwYBxs4IGRM5F",
        "duration": 234,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Wake Up! (Stagnation)",
        "spotify": "6F21ceF1JQXN6Bu7jOOjFS",
        "duration": 191,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Gold Kingdom (Vanity)",
        "spotify": "4clodCAF5QovrTO824ehSE",
        "duration": 233,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Burn Inside (Wrath)",
        "spotify": "31WLLySKhkykUt26rMON9G",
        "duration": 180,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Mirror Lies (Hypocrisy)",
        "spotify": "7Gh8SohEvMcY79HqYqRvKs",
        "duration": 217,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Filter Freaks (Superficiality)",
        "spotify": "62kcLXHxzDiz1RKfDLmX62",
        "duration": 143,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "All for Me (Selfishness)",
        "spotify": "0bzQ0oQY04D3Q7fRDIyq8I",
        "duration": 196,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Out of Time (Disconnection)",
        "spotify": "2AintYjHSG1Q7aGMNx25L7",
        "duration": 189,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Green Eyes (Envy)",
        "spotify": "7rjCJF6JdxDVE2dqTndLBl",
        "duration": 229,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Empty Touch (Excess)",
        "spotify": "1Jn2NSJp4JLFEb5lMovakx",
        "duration": 226,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Don't Puff, Daddy (Pride)",
        "spotify": "02NhqEJQXv5cUrCqczL1Pa",
        "duration": 247,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Cold World (Apathy)",
        "spotify": "20PZiNSfaNzXysBrk4WeG1",
        "duration": 227,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "No Diddy (Toxicity)",
        "spotify": "6eKUuRoqSvLfilpyRsfu1v",
        "duration": 192,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "the-power-within",
    "title": "The Power Within",
    "artist": "red-box-music",
    "instrumental": true,
    "type": "Album",
    "date": "2025-02-19",
    "originalYear": 2018,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/2auS8JdlbbjXuw98mWlPgv.jpg",
    "spotify": "2auS8JdlbbjXuw98mWlPgv",
    "links": {
      "apple": "https://music.apple.com/album/1796665453",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_kWPjPDWSEO9Lo5TC6exJknjf4wMxG1KrM",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Meditation", "New Age", "Instrumental"],
    "about": "Deep instrumental music for meditation and relaxation. Four long, slow journeys through will, love, faith and salvation.",
    "tracks": [
      {
        "title": "Power of Will",
        "spotify": "7o7iEU68cVdRnZ24AymOli",
        "duration": 1419,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Power of Love",
        "spotify": "6QueZE3ATQoeHztUU75hRW",
        "duration": 886,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Power of Faith",
        "spotify": "4iDibaNZawj80K2owXBFZq",
        "duration": 559,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Power of Salvation",
        "spotify": "7kSm4iNNUBwXFRnTZzQrja",
        "duration": 707,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "love-your-chakras",
    "title": "Love Your Chakras",
    "artist": "red-box-music",
    "instrumental": true,
    "type": "Album",
    "date": "2025-02-10",
    "originalYear": 2016,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/3U9j2Ot8SjbVr76k42ojnq.jpg",
    "spotify": "3U9j2Ot8SjbVr76k42ojnq",
    "links": {
      "apple": "https://music.apple.com/album/1796273848",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_lTU3xoxJSoYKKx6u4Gx8kBjZ-igEMb0B4",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Meditation", "New Age", "Instrumental"],
    "about": "Instrumental music for chakra meditation. Seven long tracks, one for each chakra, for yoga, slow breathing and deep relaxation.",
    "tracks": [
      {
        "title": "Muladhara",
        "spotify": "3bjR5CVoy3CB7K5AoH64Tz",
        "duration": 648,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Svadhisthana",
        "spotify": "3srBIb7Gu0MspjE5N7K4El",
        "duration": 628,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Manipura",
        "spotify": "2c13cmZNSnOeiGaiGbfnbL",
        "duration": 594,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Anahata",
        "spotify": "2vK0C7rEmFSF5lNTefgkmk",
        "duration": 592,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Vishuddha",
        "spotify": "5msuI8PA17wX1XAttRgLJq",
        "duration": 577,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Ajna",
        "spotify": "2cXSQudQIuMG0nC16UrLpq",
        "duration": 577,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sahasrara",
        "spotify": "13QD8fji2vPdHi4x3Pfqcr",
        "duration": 669,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "dont-puff-daddy-radio-edit",
    "title": "Don't Puff, Daddy (Radio Edit)",
    "artist": "west-coast-mess",
    "type": "Single",
    "date": "2025-02-04",
    "originalYear": 2017,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/6ALQnKHzgvVkbbnEY4Pf2e.jpg",
    "spotify": "6ALQnKHzgvVkbbnEY4Pf2e",
    "links": {
      "apple": "https://music.apple.com/album/1795345457",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_ltkR6BB23Zad-NTSIsiN1NwiafZG-IohM",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Hip-Hop", "Rap"],
    "about": "Sharp, satirical hip-hop exploring fame, ego, power and the downfall of a public idol. A radio edit of the track from 13 Deadly Sins.",
    "tracks": [
      {
        "title": "Don't Puff, Daddy - Radio Edit",
        "spotify": "30j1tP5VawBnRTJ1O48VaB",
        "duration": 247,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "take-half-twice-a-day",
    "title": "Take Half Twice a Day!",
    "artist": "west-coast-mess",
    "type": "EP",
    "date": "2025-01-30",
    "originalYear": 2015,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/3dGSZ4Scq6rvMwKminEWNF.jpg",
    "spotify": "3dGSZ4Scq6rvMwKminEWNF",
    "links": {
      "apple": "https://music.apple.com/album/1794020787",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mhcxTx5UyhxlPqbPXWlhJRr95hhhAv3Gc",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Hip-Hop", "Trip-Hop", "House"],
    "about": "One strange prescription, five remixes. Psychedelic hip-hop reimagined through dark electronic textures, ambient soundscapes, trip-hop rhythms and house grooves.",
    "metaDesc": "One strange prescription, five remixes. Psychedelic hip-hop reimagined through dark electronics, ambient soundscapes, trip-hop rhythms and house grooves.",
    "tracks": [
      {
        "title": "Take Half Twice a Day! - Explicit Remix",
        "spotify": "2r9fJnHl1FEK2BXZmkoOjS",
        "duration": 174,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Take Half Twice a Day! - Dark Remix",
        "spotify": "1nMaD8AnnLej41vCdzPNdx",
        "duration": 187,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Take Half Twice a Day! - Ambient Remix",
        "spotify": "430GeHG7GwHL7CsdJY75tb",
        "duration": 222,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Everything’s spinning - Trip-Hop Mix",
        "spotify": "3FgJE7cUrnXd7YMvh12aKH",
        "duration": 137,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Everything’s spinning - House Mix",
        "spotify": "1DhDOlI2xlutNlKPVED11u",
        "duration": 223,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "eternal-love",
    "title": "Eternal Love",
    "artist": "ludwig-smith",
    "type": "Album",
    "date": "2025-01-27",
    "originalYear": 2011,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/7slWyyMvJX8e3a9z4TpI9V.jpg",
    "spotify": "7slWyyMvJX8e3a9z4TpI9V",
    "links": {
      "apple": "https://music.apple.com/album/1793484718",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_n18jtMf8n1jQQwapFTRv0l8aHw04hUeNg",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Pop", "Rock", "Electronic"],
    "about": "Heartfelt pop, melodic rock and atmospheric electronics. Twelve songs exploring the many faces of love, from first encounters and desire to separation, hope and devotion.",
    "metaDesc": "Heartfelt pop, melodic rock and atmospheric electronics. Twelve songs about the many faces of love, from first encounters to separation, hope and devotion.",
    "tracks": [
      {
        "title": "Strange Little Bugs",
        "spotify": "0G6Me9DKUHsiAK0JwYDMXs",
        "duration": 242,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "My Darling's Angry",
        "spotify": "0tvRAlL4QH5Tza0b1cvmvZ",
        "duration": 228,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "In Your Absence",
        "spotify": "4UbGkqQBUhX76pLYNFCpWp",
        "duration": 179,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Eternal Love",
        "spotify": "68UOTrtQL7PHRatMRvUneu",
        "duration": 230,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "When You Smile",
        "spotify": "44Mm2hcC7Yq2pmq2Gmuakj",
        "duration": 175,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Foolish Love",
        "spotify": "0qbvGD22Fmyo7vTXYPapfO",
        "duration": 190,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Lost in the Crowd",
        "spotify": "1XBErWhfPxYtZ4WSbVNKjC",
        "duration": 216,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Dancing Alone",
        "spotify": "39gRH8TGwulE27fxPAl7LL",
        "duration": 219,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Let's Break the Hell",
        "spotify": "06CLyqFPIulvMYtuHNOdYW",
        "duration": 173,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "You're My Home",
        "spotify": "2HtweBA0ed7Y17PhZUMRgh",
        "duration": 213,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Last Goodbye",
        "spotify": "32j1ZUw85TAt9QiiTKqXbO",
        "duration": 188,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Seasons of Us",
        "spotify": "3MDMsy2Xod2WX6nQF6dnFs",
        "duration": 286,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "rough-songs-from-the-heartland",
    "title": "Rough Songs from the Heartland",
    "artist": "taylor-milles",
    "type": "Album",
    "date": "2025-01-25",
    "originalYear": 2012,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/5WcvOTqn9NVDamm2Q2nV6j.jpg",
    "spotify": "5WcvOTqn9NVDamm2Q2nV6j",
    "links": {
      "apple": "https://music.apple.com/album/1792338802",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_nQuqrP6GBqPxY8XPdZkiQLd1te_UauHiI",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Country", "Folk", "Blues", "Roots Rock"],
    "about": "A vibrant blend of country, folk, blues and roots rock inspired by the landscapes and people of America. Stories of love, loss, freedom, hard work and the enduring search for home.",
    "metaDesc": "Country, folk, blues and roots rock inspired by the landscapes and people of America. Stories of love, loss, freedom, hard work and the search for home.",
    "tracks": [
      {
        "title": "Lost Girl",
        "spotify": "1hQECvNpMhUTasb1WnJB5g",
        "duration": 224,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hey-Hey Nights",
        "spotify": "3ziIFU46KB1wlSwcXidcGC",
        "duration": 184,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Land We Stand For",
        "spotify": "6FFXqt4g5miUKJYgSJozyK",
        "duration": 185,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Highway Heartbeat",
        "spotify": "3B0YN5jXRxHoLVvgDnkil2",
        "duration": 225,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Hands of Steel",
        "spotify": "2wvtPUjvuasgi2cdCoqUJi",
        "duration": 219,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Lantern Light",
        "spotify": "4CjZrtzYgHNYzyRRamwFbh",
        "duration": 212,
        "feat": [
          "Buck Sawyer"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Where the Mountains Meet the Sky",
        "spotify": "6BzjWyM9NdBE2R1SV51Zax",
        "duration": 214,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Last Letter",
        "spotify": "3sTq0DOYVDmCkB093fx81Q",
        "duration": 195,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Keep the Wheels Rollin",
        "spotify": "2YkkuqXEGTiHe5RsHKMsRo",
        "duration": 170,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Whispers in the Light",
        "spotify": "4mt2PNP7UicUvo4lxDWVt6",
        "duration": 209,
        "feat": [
          "Daisy Lynne"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Shadows of Yesterday",
        "spotify": "2boobhpmr6VqDiW2CYdjHy",
        "duration": 242,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Coming Back to You",
        "spotify": "1RxZuBwgbN6NJEJD913kVB",
        "duration": 203,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "This Is Home",
        "spotify": "5KnI8Ubr0XvQ3DSTo3Bqh8",
        "duration": 212,
        "feat": [
          "Maggie Rae"
        ],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "when-the-gold-boys-play-vertigo-blues",
    "title": "When the Gold Boys Play Vertigo Blues",
    "artist": "west-coast-mess",
    "type": "Album",
    "date": "2025-01-22",
    "originalYear": 2014,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/5HEecg8ovilD1gikV1tIer.jpg",
    "spotify": "5HEecg8ovilD1gikV1tIer",
    "links": {
      "apple": "https://music.apple.com/album/1791306246",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_l-1KwM5Aa-8Ak-iT5MQ8bpbic3yOPTGe8",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Hip-Hop", "Blues", "Funk", "Soul"],
    "about": "Laid-back West Coast hip-hop infused with blues, funk and soul. Stories of friendship, street life, bad decisions, restless dreams and the bittersweet absurdity of everyday life in Long Beach.",
    "metaDesc": "Laid-back West Coast hip-hop infused with blues, funk and soul. Stories of friendship, street life, bad decisions and restless dreams in Long Beach.",
    "tracks": [
      {
        "title": "Heaven Ain’t for Quitters",
        "spotify": "1BFUCL9MHtVcEt4ncbkdw4",
        "duration": 214,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "John’s Still Loungin’",
        "spotify": "0YxUhVagHZ65YpMSYbZEl2",
        "duration": 207,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "King of the Bar",
        "spotify": "1STjG2aYXyryfBYhx4AS78",
        "duration": 185,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Today’s a Great Day!",
        "spotify": "6jhfuUUrY3xRHnp2DhDZf0",
        "duration": 156,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sorry, Babe, I Don’t Even Know Your Name",
        "spotify": "1kW6UZ9TzYB4g19N2grUs9",
        "duration": 174,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The Long Beach Loop",
        "spotify": "5H7d5YTgBpcuxPuvUdwtrk",
        "duration": 174,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Finest on Pine",
        "spotify": "6H3MvSOKdzXpElxakAfChZ",
        "duration": 113,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Cheap Sunglasses",
        "spotify": "6Zp8ME1EbtNutGGY6AAZAc",
        "duration": 169,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Beer with the Moon",
        "spotify": "059ZyPxXMIWt2ZKq6C8idD",
        "duration": 240,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Take Half Twice a Day!",
        "spotify": "16u2E2z60QEt4OcEDzIsPR",
        "duration": 182,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Couch Surfin’ Dreams",
        "spotify": "3vjn6f81socZqb6bSB7bHD",
        "duration": 169,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "The One Who Stayed",
        "spotify": "29btczVLp6rqBAkftQmlBP",
        "duration": 182,
        "feat": [
          "Maisha Ray"
        ],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Parking Lot Kings",
        "spotify": "328hBtxX7g8yeRLqw8G46p",
        "duration": 174,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "One Beat Away (Bonus Track)",
        "spotify": "5WoAA0WRdRKODbgclvRNlh",
        "duration": 190,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  },
  {
    "slug": "soften-the-world",
    "title": "Soften the World",
    "artist": "maisha-ray",
    "type": "Album",
    "date": "2025-01-20",
    "originalYear": 2016,
    "writtenYear": null,
    "remasteredYear": null,
    "edition": null,
    "cover": "assets/covers/0euC9VYRFo2CWuBWP5LFvN.jpg",
    "spotify": "0euC9VYRFo2CWuBWP5LFvN",
    "links": {
      "apple": "https://music.apple.com/album/1789935170",
      "amazon": "",
      "youtube": "https://music.youtube.com/playlist?list=OLAK5uy_mou1-JjQ5tnDOBflFdcE3NkfecpG42gSc",
      "bandcamp": "",
      "tidal": "",
      "deezer": ""
    },
    "buy": {
      "price": "",
      "url": ""
    },
    "genres": ["Hip-Hop", "Soul"],
    "about": "Feel-good soul with a hip-hop groove. City lights, summer nights and tender love songs for a world that could use some softness.",
    "tracks": [
      {
        "title": "Love on the street",
        "spotify": "4ihOBa1cAq8OAEx2XS1Wpp",
        "duration": 187,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Eyes Wide Open",
        "spotify": "1ZlIatr7eIHHqlwdubehjd",
        "duration": 166,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "My heart beats loud",
        "spotify": "1P13mVlwNzwwn4UOdjDpZ7",
        "duration": 149,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Summer Never Stops",
        "spotify": "2LLyvfTbNZEXMeWKRGpJHq",
        "duration": 179,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I hate the cruel world",
        "spotify": "2u1jsKjWp888plsXDDhxdV",
        "duration": 235,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Life's a Cabaret",
        "spotify": "2VvWh43tL0qyeR6nQ1nFG5",
        "duration": 164,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I’m floating",
        "spotify": "5kELXYciOYrjncxuexAniT",
        "duration": 215,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "I Can’t Lose love",
        "spotify": "0YXEq0lNfwSNFNkmsuaEdi",
        "duration": 144,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Love is the Drug",
        "spotify": "75tllpbgdy4ZDZnVoICV49",
        "duration": 228,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Under the Covers",
        "spotify": "7o8OoUss4H5a0TOgIB9TUB",
        "duration": 185,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "You Are My Everything",
        "spotify": "5YIw9twrrUamKBu2ktYi1P",
        "duration": 204,
        "feat": [],
        "lyrics": "",
        "preview": ""
      },
      {
        "title": "Sleeping in Your Shirt",
        "spotify": "46Om0nXIm9PYDm2o8Qd7Hb",
        "duration": 179,
        "feat": [],
        "lyrics": "",
        "preview": ""
      }
    ]
  }
];

window.NEWS = [
  {
    "slug": "ted-uz-bude-lepe-out-now",
    "date": "2026-12-29",
    "title": "Teď už bude lépe – Out Now",
    "release": "ted-uz-bude-lepe",
    "home": true, // česká deska: novinka se ukáže i v News na úvodní stránce (jinak tam české desky nejsou)
    "image": "",
    "text": [
      "Eleven melodic songs in Czech about love, trust and making peace with life.",
      "The title means It Will Be Better Now. It is not a promise of an easier life. It is what you might say once you have stopped being quite so afraid of it.",
      "The new Red Box Music album moves between alternative folk-rock, indie and acoustic pop, with a small live band and a deep male voice. The songs work one by one, but played in order they tell a story. The lyrics to all eleven are on this site."
    ]
  },
  {
    "slug": "love-in-loops-out-now",
    "date": "2026-12-17",
    "title": "Love in Loops – Out Now",
    "release": "love-in-loops",
    "image": "",
    "text": [
      "Twelve tracks. One continuous pulse. Red Box Music returns to the dance floor.",
      "Love in Loops is a new album exploring the many forms of love, desire and human connection.",
      "Created in collaboration with Malik Reed of West Coast Mess, the album blends alternative dance, UK house and melodic techno with deep basslines, hypnotic rhythms, unexpected electronic textures and soaring melodies. From me to you. From you to me. Love in loops."
    ]
  },
  {
    "slug": "jak-se-mi-to-mohlo-stat-out-now",
    "date": "2026-12-07",
    "title": "Jak se mi to mohlo stát?! – Out Now",
    "release": "jak-se-mi-to-mohlo-stat",
    "image": "",
    "text": [
      "Red Box Music takes a humorous look at the unexpected absurdities of adult life.",
      "The title asks a question most grown-ups know well: how could this happen to me? The new album answers it twelve times, in Czech and with a straight face. Its heroes are not heroes at all. They make excuses, lose their nerve, dream of the Wild West and wake up when the conductor asks for their ticket.",
      "After several records for children, this one is for their parents and everybody else who has been an adult for a while. It was made by a small band of real players. If you don't speak Czech, start with the music. The lyrics to all twelve songs are on this site."
    ]
  },
  {
    "slug": "sex-with-the-machine-out-now",
    "date": "2026-11-17",
    "title": "Sex with the Machine – Out Now",
    "release": "sex-with-the-machine",
    "image": "",
    "text": [
      "Red Box Music explores the playful relationship between humans and machines.",
      "What happens when you stop telling the machines what to do and start playing with them? The new Red Box Music album is thirteen instrumental answers to that question. Some of them dance, some of them sulk, and at least one is called Lazy Monster.",
      "It is electronic music with a sense of humour and a soft spot for Berlin. The album opens with Let's Have Some and ends, rather romantically, with Ich liebe dich. No vocals, no message, no instructions. Just press play and see who is in charge."
    ]
  },
  {
    "slug": "ta-jarni-obloha-remastered",
    "date": "2026-11-13",
    "title": "Ta jarní obloha – Remastered",
    "release": "ta-jarni-obloha",
    "image": "",
    "text": [
      "A new digital edition of Red Box Music's playful Czech songs for children.",
      "Children who first heard these songs in 2017 are probably at school by now. The songs have stayed the same age. Ta jarní obloha returns in a remastered digital edition, so a new round of small listeners can find out what the beetle's house looks like and where the helicopters go on a trip.",
      "The title song is one of the most popular on this site, together with Balóny from the same album. The lyrics to all sixteen songs are here too, ready for singing along in the car, in the kitchen or before bed."
    ]
  },
  {
    "slug": "zatoulal-se-chlapecek-remastered",
    "date": "2026-11-01",
    "title": "Zatoulal se chlapeček – Remastered",
    "release": "zatoulal-se-chlapecek",
    "image": "",
    "text": [
      "A little boy and a big world of imagination. A Czech children's album by Red Box Music.",
      "First released in 2014, this is the oldest of the Czech children's albums in our catalogue. We went back to it in 2026 and gave it a new master and a new digital release.",
      "The songs start with things every family knows: bread and butter, counting, a tablet nobody wants to switch off. Then childhood logic takes over and things get more interesting. There is also Rodič tvrdej chleba má, a song about how hard it is to be a parent, and an instrumental version of Na písku for those who want to sing it themselves."
    ]
  },
  {
    "slug": "hudba-hracek-remastered",
    "date": "2026-10-23",
    "title": "Hudba hraček – Remastered",
    "release": "hudba-hracek",
    "image": "",
    "text": [
      "What happens when the toys in a child's bedroom start making music?",
      "Every family has them: the toy that needs winding up, the rattle that has survived three moves, the music box that will not stop talking. Hudba hraček, The Music of Toys, gives them a voice. The toys were real and they all lived in one child's bedroom.",
      "The album first came out in 2015 and now returns in a remastered digital edition. The songs are in Czech, the toys are understood everywhere. It ends quietly, with a lullaby, a pipe of peace and an instrumental, which makes the last part of the record a good choice for bedtime."
    ]
  },
  {
    "slug": "connections-out-now",
    "date": "2026-10-07",
    "title": "Connections – Out Now",
    "release": "connections",
    "image": "",
    "text": [
      "Ludwig Smith finds extraordinary stories in ordinary encounters.",
      "Two people get off one stop later than they planned. Somebody asks for a call when you get home. Nothing much happens in these songs, and that is exactly where Ludwig Smith likes to look. His new album collects twelve small moments in which two lives touch, sometimes for years and sometimes only for a minute.",
      "The stories are romantic, the question behind them is bigger: why do we need each other so much? Connections doesn't answer it directly. It leaves room for your own story instead. Start with Easy, one of the most popular songs on this site."
    ]
  },
  {
    "slug": "im-angry-out-now",
    "date": "2026-07-21",
    "title": "I'm Angry – Out Now",
    "release": "im-angry",
    "image": "",
    "text": [
      "West Coast Mess and Maisha Ray turn frustration into beats, words and raw emotion.",
      "This is not a polite record. Malik Reed and Maisha Ray put it together like a live set, with big beats, short lyrics and lines that get to the point. The targets are in the titles: False Prophets, Double Standards, The Price of Attention, Human Trash.",
      "But the finger doesn't only point outwards. We Chose This and No Excuses turn it back at all of us. That is what makes the album more than a rant: behind the noise there are two people who still care how things turn out. Play it loud, then read the lyrics."
    ]
  },
  {
    "slug": "magic-fragments-out-now",
    "date": "2026-07-01",
    "title": "Magic Fragments – Out Now",
    "release": "magic-fragments",
    "image": "",
    "text": [
      "Maisha Ray finds a little magic in the moments most of us overlook.",
      "Fans who know Maisha Ray from West Coast Mess will meet a quieter side of her here. The new album was inspired by Paris, though not by the postcard version. Maisha looks at the ring a coffee cup leaves behind, white curtains in an open window and strangers on the last metro.",
      "She has a name for the sound she found there: Soft Electric Poetry. It is soul at heart, wrapped in light electronics, and it rarely raises its voice. Twelve short pictures, best heard on headphones, on the way home, when there is no need to hurry."
    ]
  },
  {
    "slug": "friendly-fire-out-now",
    "date": "2026-06-01",
    "title": "Friendly Fire – Out Now",
    "release": "friendly-fire",
    "image": "",
    "text": [
      "Taylor Milles returns with intimate Americana and stories from the Pacific Northwest.",
      "Taylor Milles borrowed the title of his new album from the army, but most of these battles take place at home. An old friend whose calls go unanswered. A woman sleeping next to a man who never quite came back. A soldier who gets no parade.",
      "Milles tells these stories without taking political sides and without easy comfort. Guitars and a weathered voice do most of the work. No Parade for This is one of the most popular songs on this site, and it is a good place to start."
    ]
  },
  {
    "slug": "dont-puff-daddy-out-now",
    "date": "2025-02-06",
    "title": "“Don't Puff, Daddy” – Out Now!",
    "release": "dont-puff-daddy-radio-edit",
    "image": "",
    "text": [
      "West Coast Mess drop a new single aimed straight at abusive power games — loud, funny and dead serious at the same time.",
      "Stream it now on Spotify and all major platforms."
    ]
  },
  {
    "slug": "take-half-twice-a-day",
    "date": "2025-02-06",
    "title": "Take Half Twice a Day!",
    "release": "take-half-twice-a-day",
    "image": "",
    "text": [
      "The new West Coast Mess EP is here — the original single plus trip-hop and house remixes.",
      "Out now on all streaming platforms."
    ]
  },
  {
    "slug": "out-now-ludwig-smith-eternal-love",
    "date": "2025-02-06",
    "title": "Out Now: Ludwig Smith – “Eternal Love”",
    "release": "eternal-love",
    "image": "",
    "text": [
      "Ludwig Smith's album Eternal Love explores romance, hope and introspection through melodic ballads and gentle grooves.",
      "Available on Spotify, Apple Music and other major platforms."
    ]
  },
  {
    "slug": "out-now-taylor-milles-rough-songs-from-the-heartland",
    "date": "2025-02-06",
    "title": "Out Now: Taylor Milles – “Rough Songs from the Heartland”",
    "release": "rough-songs-from-the-heartland",
    "image": "",
    "text": [
      "An album full of stories and melodies — Taylor Milles' heartfelt country-rock and folk about love, loss and resilience.",
      "Available on Spotify, Apple Music and other major platforms."
    ]
  }
];

// Merch produkty jsou v js/merch.js (generované z Printfulu).
