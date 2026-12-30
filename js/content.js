// Everything you'd want to change lives in this file.
// In any text, [words](window) makes a link that opens a window:
// hello, records, film, folders, post, bin or display.
// [words](https://...) makes a normal link.

window.SITE = {
  name: "Tarik",

  hello: {
    title: "Hi, I'm Tarik.",
    paragraphs: [
      "Welcome to my corner of the internet. It runs on old computers, vinyl, film and paper, since those are the things I like best.",
      "[Put a record on](records), [look through the negatives](film), or [open a folder](folders) and see what's filed in there.",
      "If you want to say hi back, [write me a postcard](post).",
    ],
  },

  // The filing cabinet. Each folder holds one kind of paper:
  //   cards: index cards   list: a to-do list   page: a typed sheet
  // "blank" adds that many empty index cards at the end.
  folders: [
    {
      tab: "Projects",
      colour: "#e8b84a",
      cards: [
        {
          title: "This website",
          text: "An old desktop with a record player, a light table and a cat in it. Plain HTML, CSS and JavaScript, no frameworks.",
          url: "",
        },
      ],
      blank: 3,
    },
    {
      tab: "Things I like",
      colour: "#e79a92",
      page: {
        title: "Things I like",
        items: [
          ["Windows 98", "Grey boxes, loud modems, and a defrag you could watch like television."],
          ["Vinyl", "You have to get up and turn it over. That's the good part."],
          ["Film", "Thirty-six tries, and then you wait."],
          ["Paper", "Takes ink, coffee, and being folded into a pocket."],
          ["Folders", "Everything gets a place, and a tab so I can find it again."],
        ],
      },
    },
    {
      tab: "To do",
      colour: "#8fb8a6",
      list: {
        title: "To do",
        items: [
          [true, "Make a website"],
          [true, "Teach the cat to use the taskbar"],
          [false, "Put my own photos on the light table"],
          [false, "File the rest of my projects"],
          [false, "Get a mailbox for the postcards"],
          [false, "Tea"],
        ],
      },
    },
  ],

  // The light table. The frames are drawings for now. To use your own scans,
  // put them in a photos folder and write { src: "photos/01.jpg", caption: "..." }
  photos: [
    { scene: "window", caption: "Rain on the window" },
    { scene: "cabin", caption: "Last light" },
    { scene: "cat", caption: "Someone's warm spot" },
    { scene: "train", caption: "The slow train" },
    { scene: "lighthouse", caption: "End of the pier" },
    { scene: "oranges", caption: "Three oranges" },
    { scene: "rooftops", caption: "Everyone's still up" },
    { scene: "bicycle", caption: "Leaning, not parked" },
  ],

  // The postcard. Fill in your email and the Send button starts working.
  contact: {
    email: "",
    links: [{ label: "GitHub", url: "https://github.com/Tarik122" }],
  },

  // Crumpled paper in the recycle bin.
  bin: [
    "Idea: the whole site is one very long scrolling marquee.",
    "Idea: music that starts by itself. At full volume. No off switch.",
    "Idea: a visitor counter, but it only counts the cat.",
    "Under construction GIF (keep?) (no) (maybe)",
  ],
};
