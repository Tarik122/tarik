// Keepers 2026: the favourites page (2026.html) and the record player on the desktop.
// To add a song without a preview, set preview to null. `colour` and `ink` are the label and its text.

window.KEEPERS = {
  title: "Keepers 2026",
  intro: "On a contact sheet, the keepers are the frames you circle. These are the songs, albums, articles and artists I'm keeping from this year.",

  records: [
    { title: "Dread", artist: "A. G. Cook", colour: "#00666b", ink: "#fff", url: "https://music.apple.com/us/album/dread/6785450715?i=6785451023", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/30/62/1f/30621fc3-7a47-2e5d-5f38-5764c804a1fe/mzaf_15992928887037209317.plus.aac.p.m4a" },
    { title: "Sexistential", artist: "Robyn", colour: "#d8001d", ink: "#fff", url: "https://music.apple.com/us/album/sexistential/1852752613?i=1852752953", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b9/de/3e/b9de3ef1-2925-b5c5-f3c9-6fd75c2f8af2/mzaf_13188944095757629163.plus.aac.p.m4a" },
    { title: "Innuendo (I Get U)", artist: "underscores", colour: "#ff8fc4", ink: "#000", url: "https://music.apple.com/us/album/innuendo-i-get-u/1878382378?i=1878382601", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f0/8b/c8/f08bc8bf-a35e-3ed5-8bb5-adcc5e2f2c81/mzaf_8136029180856062891.plus.aac.p.m4a" },
    { title: "Tongue", artist: "Fontaines D.C.", colour: "#00a24f", ink: "#000", url: "https://music.apple.com/us/album/tongue/6792085051?i=6792085384", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/22/91/24/22912467-f9ab-e54b-5257-16cdf6ce00ff/mzaf_8500001113480314663.plus.aac.p.m4a" },
    { title: "No One Lasts Forever", artist: "Charli xcx feat. David Cronenberg", colour: "#ffffff", ink: "#000", url: "https://music.apple.com/us/album/no-one-lasts-forever-featuring-david-cronenberg/6774745611?i=6774745750", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/86/5c/ba/865cba7a-9c8f-ded9-3a7f-55637253958e/mzaf_9922033592421246735.plus.aac.p.m4a" },
    { title: "Brutalist", artist: "Kim Petras", colour: "#9aa0a4", ink: "#000", url: "https://music.apple.com/us/album/brutalist/6771896253?i=6771896374", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/bc/0a/3e/bc0a3e38-e382-c8a9-0cec-0cbb78fe247c/mzaf_10855007437109513196.plus.aac.p.m4a" },
    { title: "CRANK", artist: "Slayyyter", colour: "#ffe100", ink: "#000", url: "https://music.apple.com/us/album/crank/1867530577?i=1867531319", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/38/6c/d9/386cd9f8-5f13-3300-6afe-03ab6fc58d51/mzaf_10045623763669907539.plus.aac.p.m4a" },
    { title: "Never Going Back!", artist: "Phoebe Bridgers", colour: "#12409a", ink: "#fff", url: "https://music.apple.com/us/album/never-going-back/6781051268?i=6781051519", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5e/f2/05/5ef2058d-c118-7d59-2c89-5375abc49af6/mzaf_16508970378245881462.plus.aac.p.m4a" },
    { title: "Wynter Waxeth", artist: "Ethel Cain and Robin Carolan", colour: "#5b0f14", ink: "#fff", url: "https://music.apple.com/us/album/wynter-waxeth/6823416699?i=6823417718", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/0a/0c/fe0a0ceb-e9b7-07f5-ec2e-15f419269035/mzaf_5038684256065375242.plus.aac.p.m4a" },
    { title: "Fuck Mon Ordinateur", artist: "Ninajirachi and Cannelle", colour: "#ff6a00", ink: "#000", url: "https://music.apple.com/us/search?term=Fuck%20Mon%20Ordinateur%20Ninajirachi%20and%20Cannelle", preview: null },
  ],

  albums: [
    { title: "U", artist: "underscores", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/34/e9/68/34e9680c-152b-9fc6-07e7-8f253e76d8f2/810090098852_Cover.jpg/600x600bb.jpg", url: "https://music.apple.com/us/album/1878382378" },
    { title: "WOR$T GIRL IN AMERICA", artist: "Slayyyter", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e7/41/d8/e741d8f3-f8db-d401-5d93-fdfd69d8f17e/196873835891.jpg/600x600bb.jpg", url: "https://music.apple.com/us/album/1867530577" },
    { title: "Music, Fashion, Film", artist: "Charli xcx", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/34/bd/5c/34bd5c11-fc93-a067-f495-12293a4bb9c1/075679573865.jpg/600x600bb.jpg", url: "https://music.apple.com/us/album/6774745611" },
  ],

  articles: [
    { title: "A Western Mass. lesbian bar required KN-95 masks. When it changed the rules, all hell broke loose.", by: "Annalisa Quinn", from: "The Boston Globe Magazine", date: "September 2026", about: "Last Ditch, a Covid-conscious bar in Greenfield, Massachusetts, relaxed its mask rule for one night a week.", url: "https://www.bostonglobe.com/2026/09/22/magazine/greenfield-last-ditch-bar-backlash/" },
    { title: "The Doulas Who Help Us Die", by: "Alexandra Schwartz", from: "The New Yorker", date: "August 2026", about: "Thousands of people have taken up a new vocation: supporting others at the end of life.", url: "https://www.newyorker.com/magazine/2026/08/17/the-doulas-who-help-us-die" },
    { title: "The Age-Old Urge to Destroy Technology", by: "Kyle Chayka", from: "The New Yorker, Infinite Scroll", date: "2026", about: "", url: "https://www.newyorker.com/culture/infinite-scroll/the-age-old-urge-to-destroy-technology" },
    { title: "Did a Celebrated Researcher Obscure a Baby's Poisoning?", by: "Ben Taub", from: "The New Yorker", date: "January 2026", about: "A 2006 paper said a baby in Toronto died from codeine in breast milk. Taub goes back over the evidence.", url: "https://www.newyorker.com/magazine/2026/02/02/did-a-celebrated-researcher-obscure-a-fatal-poisoning" },
  ],

  artists: [
    { name: "Marina Abramović", work: "Balkan Erotic Epic", details: ["Four-hour performance", "Barcelona, Berlin and New York, 2026"], url: "https://www.armoryonpark.org/season-events/2026-season/balkan-erotic-epic/", link: "Park Avenue Armory" },
    { name: "Matières Fécales", work: "The One Percent", details: ["Fall/Winter 2026 collection", "Palais Brongniart, Paris"], url: "https://www.nssmag.com/en/fashion/44503/matieres-fecales-the-one-percent-power-humility-collection", link: "nss magazine" },
    { name: "Szilveszter Makó", work: "Rama Duwaji for The Cut", details: ["Cover photograph"], url: "https://www.itsnicethat.com/articles/elizabeth-goodspeed-on-what-makes-a-mako-photography-creative-industry-160926", link: "It's Nice That on Makó" },
  ],
};
