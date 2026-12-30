// The words on the site, except the CV, which is in index.html.
// Links inside text look like [these words](https://...) or [these words](film) to open a window.

window.SITE = {
  name: "Tarik Bećarević",
  email: "tarik@becarevic.net",
  links: [
    { label: "Instagram", text: "@tarikbecarevic", url: "https://instagram.com/tarikbecarevic" },
    { label: "Film photos", text: "@tarikshootsfilm", url: "https://instagram.com/tarikshootsfilm" },
    { label: "Newspaper", text: "drugaperspektiva.org", url: "https://drugaperspektiva.org/" },
    { label: "GitHub", text: "Tarik122", url: "https://github.com/Tarik122" },
  ],

  // Contact sheets. A strip is [place on the sheet, "up" or "along", photo numbers, words along the edge]; the places are set in css/desktop.css.
  sheets: [
    { id: "deadlines", title: "Chasing Deadlines", label: ["Olympus OM-2, Zuiko 50mm f/1.4", "Druga gimnazija Sarajevo, 2025"], strips: [["a", "up", [1, 2, 7], "KENTMERE 100"], ["b", "up", [3, 5], "ILFORD HP5 PLUS"], ["c", "along", [4, 6], "KENTMERE 100"], ["d", "along", [8, 9], "ILFORD HP5 PLUS"]] },
    { id: "protest", title: "Protest", label: ["Sarajevo, February 2026"], strips: [["b", "along", [10, 11]], ["d", "along", [12]], ["c", "along", [13, 14]], ["a", "up", [15]]] },
    { id: "colour", title: "Colour", strips: [["a", "up", [16, 17, 18]], ["b", "up", [19, 20, 21], "KODAK VISION3 250D"], ["c", "up", [22, 23], "KODAK ULTRAMAX 400"], ["f", "up", [24]], ["d", "up", [25, 26], "KODAK VISION3 250D"], ["e", "along", [27], "KODAK VISION3 250D"]] },
    { id: "bw", title: "Black and white", strips: [["a", "up", [28, 29]], ["b", "up", [30, 31]], ["c", "up", [32, 33]]] },
  ],

  // The files are photos/1.jpg and photos/1-small.jpg, and so on. "text" can be left out.
  photos: [
    { n: 1, title: "3AM Studying", film: "Kentmere 100", tall: true, text: "With this image I wanted to capture the feeling of studying late at night, when everything starts to blur together. The notes, the laptop, and the open book that hasn't been touched in hours all start to lose their shape, but you keep trying to read the words and trying to convince yourself you're being productive." },
    { n: 2, title: "Overwhelmed", film: "Kentmere 100", tall: true, text: "Inspired by Alexey Titarenko's \"City of Shadows\", this image was taken during a break between classes, with students hurriedly walking towards their next class, all blending into one overwhelming mass. It combines multiple long exposures shot from the same location within a 5-minute period." },
    { n: 3, title: "Attempts", film: "Ilford HP5+ at 800", tall: true, text: "This image was supposed to be an outtake. I was in the middle of photographing another image when I noticed my friend's crumpled German essay on the desk. They had given up on it and tossed it aside. This unplanned shot ended up being better than the one we were actually trying to take." },
    { n: 4, title: "Cheat Sheet (Puškice)", film: "Kentmere 100", text: "A class before a test, which I won't name for obvious reasons, I noticed my classmates preparing cheat sheets and decided to photograph it. While cheating is condemned by schools, I believe it's an inescapable part of the student experience." },
    { n: 5, title: "Test Stress", film: "Ilford HP5+ 400", tall: true, text: "This was taken during a geography test. I finished early and asked the teacher if I could photograph students still working. Surprisingly, she agreed, as long as they gave permission. I saw a classmate with her head in her hands, staring at the test, and knew I had to capture it." },
    { n: 6, title: "The Screen Glow", film: "Kentmere 100", text: "Part of a diptych with Doomscroll, about the effects of high screen time on students. As time goes on, algorithms shape more and more of our interests, hobbies, and personalities, slowly erasing our identities." },
    { n: 7, title: "Doomscroll", film: "Kentmere 100", tall: true, text: "A continuation of The Screen Glow, and a closer look at students scrolling on their phones. The white light of the screen completely envelops their faces, turning them into blank canvases for algorithms to fill." },
    { n: 8, title: "Plan B", film: "Ilford HP5+ 400", text: "I was preparing to put away my camera before a test when I saw the cheat sheets on the table and the notes being scribbled onto a wrist. In the rush to meet impossible deadlines, students often find themselves bending the rules." },
    { n: 9, title: "Time's Running Out", film: "Ilford HP5+ 400", text: "Taken during the same geography test as Test Stress, in the last minutes before the teacher told everyone to finish up. A classmate was still working on an essay question, trying to get a few more words in." },
    { n: 10, title: "Pazi! Sistem ubija", film: "Probably Kodak Vision3 250D" },
    { n: 11, title: "Yellow vuvuzela", film: "Probably Kodak Vision3 250D" },
    { n: 12, title: "Pametniji više ne popušta", film: "Probably Kodak Vision3 250D" },
    { n: 13, title: "Policija", film: "Probably Kodak Vision3 250D" },
    { n: 14, title: "Don't be another brick in the wall", film: "Probably Kodak Vision3 250D" },
    { n: 15, title: "Boy with a vuvuzela", film: "Probably Kodak Vision3 250D", tall: true },
    { n: 16, title: "By the ski lift", film: "Probably Kodak Ultramax 400", tall: true },
    { n: 17, title: "Bricks", film: "Probably Kodak Ultramax 400", tall: true },
    { n: 18, title: "Arch", film: "Probably Kodak Ultramax 400", tall: true },
    { n: 19, title: "Stone house", film: "Kodak Vision3 250D", tall: true },
    { n: 20, title: "Chapel", film: "Kodak Vision3 250D", tall: true },
    { n: 21, title: "Fallen roof", film: "Kodak Vision3 250D", tall: true },
    { n: 22, title: "Boat", film: "Kodak Ultramax 400", tall: true },
    { n: 23, title: "Buoys", film: "Kodak Ultramax 400", tall: true },
    { n: 24, title: "Jetty", film: "Probably Kodak Gold 200", tall: true },
    { n: 25, title: "Man in a beret", film: "Kodak Vision3 250D", tall: true },
    { n: 26, title: "Man on a bench", film: "Kodak Vision3 250D", tall: true },
    { n: 27, title: "Stone house and mountain", film: "Kodak Vision3 250D" },
    { n: 28, title: "Stairs", film: "Kentmere 100", tall: true },
    { n: 29, title: "Stairs", film: "Kentmere 100", tall: true },
    { n: 30, title: "Stairs", film: "Kentmere 100", tall: true },
    { n: 31, title: "Balloon", film: "Probably Ilford HP5+ 400", tall: true },
    { n: 32, title: "Two sculptures", film: "Probably Ilford HP5+ 400", tall: true },
    { n: 33, title: "Statue", film: "Probably Ilford HP5+ 400", tall: true },
  ],

  // Filing cabinet. A sheet is a "note" (typed page), a "cutting" (from a magazine), a "printout" (picture of a website) or a "list".
  folders: [
    { tab: "Druga perspektiva", sheets: [
      { kind: "printout", image: "shots/dp.jpg", alt: "The front page of drugaperspektiva.org, with the soap story as the lead", url: "https://drugaperspektiva.org/", caption: "drugaperspektiva.org, December 2026" },
      { kind: "note", title: "Druga perspektiva", text: [
        "The student newspaper of Druga gimnazija Sarajevo, editorially and financially independent from the school. I founded it in June 2024, I'm its editor-in-chief, and I built and run the website.",
        "More than 50 student journalists, over 100 published articles, and more than 100,000 monthly Instagram views for the past three months.",
        "[See the front page](front), [read it](https://drugaperspektiva.org/) or [follow it on Instagram](https://www.instagram.com/drugaperspektiva.dgs/).",
      ] },
      { kind: "list", title: "Some of my articles", items: [
        ["Dec 2026", "Učenici Druge gimnazije već dvije godine nemaju sapuna ni toalet-papira", "No soap or toilet paper in student bathrooms for two years. Soap arrived the day after this ran.", "https://drugaperspektiva.org/ucenici-druge-gimnazije-vec-dvije-godine-nemaju-sapuna-ni-toalet-papira/"],
        ["Sep 2026", "Sarajevski bend Bez objavio novi singl \"Panika\"", "The Sarajevo band Bez, whose drummer is a student at our school, releases a new single.", "https://drugaperspektiva.org/sarajevski-bend-bez-objavio-novi-singl-panika/"],
        ["Nov 2025", "Informacije o stipendijama za učenike u Kantonu Sarajevo", "Conditions, amounts and deadlines for municipal scholarships in Sarajevo Canton.", "https://drugaperspektiva.org/informacije-o-stipendijama-za-ucenike-u-kantonu-sarajevo/"],
        ["Jun 2025", "O hit seriji \"Sram\" pričali smo sa režiserkom Jelenom Gavrilović", "An interview with Jelena Gavrilović, director of the Croatian adaptation of Skam.", "https://drugaperspektiva.org/o-hit-seriji-sram-pricali-smo-sa-reziserkom-jelenom-gavrilovic/"],
        ["Apr 2025", "Da li moj trud vrijedi manje?", "Two students with perfect grades, two municipalities, two very different scholarships. With Sema Čeljo.", "https://drugaperspektiva.org/da-li-moj-trud-vrijedi-manje/"],
        ["Feb 2025", "\"Bosno, probudi se!\": Održani protesti u Sarajevu", "Student protests demanding accountability for the floods and landslides that killed 29 people.", "https://drugaperspektiva.org/bosno-probudi-se-odrzani-protesti-u-sarajevu/"],
      ] },
    ] },
    { tab: "Essays, press", sheets: [
      { kind: "cutting", from: "The Confluence, Issue 3", title: "The Woman Who Wasted My Time", by: "By Tarik Bećarević", text: [
        "The bus from Zagreb to Sarajevo is advertised as an eight-hour ride, and I'd planned out every hour of it before we even pulled out of the station. I was still coming down from a Lorde concert in Pula, ears ringing, and the plan was to use the ride south to catch up on everything: an article I owed, five or six overdue emails, a podcast queue set to one-and-a-half speed, because normal speed always feels like I'm wasting something.",
      ], url: "https://www.the-confluence.org/articles/the-woman-who-wasted-my-time", more: "Read the essay" },
      { kind: "cutting", from: "The New Yorker, Infinite Scroll, 2025", title: "Are You Experiencing Posting Ennui?", by: "By Kyle Chayka", text: [
        "A column about why ordinary people are posting less on social media. I'm one of the people quoted in it.",
      ], url: "https://www.newyorker.com/culture/infinite-scroll/are-you-experiencing-posting-ennui", more: "Read the column" },
      { kind: "note", title: "In progress, for Agelast", text: [
        "A long-form article in Bosnian on whether resisting AI in education is futile. So far I have interviewed two professors and the assistant principal, surveyed over 100 students and written to the Ministry of Education.",
      ] },
    ] },
    { tab: "Study space", sheets: [
      { kind: "note", title: "A free place to study in Općina Centar", text: [
        "For about a year, Armela Rešidović and I have led a campaign for a free study and gathering space for young people in Općina Centar, with support from Youth for Peace, Aspyre Europe and NIT BiH.",
        "We surveyed students and got more than 350 responses, looked for spaces that could work, and collected more than 500 petition signatures. The target was 200.",
        "We also submitted a proposal to the municipality, contacted council members and met with the mayor.",
        "[Sign the petition](https://www.change.org/p/formiranje-besplatnog-prostora-za-u%C4%8Denje-i-okupljanje-mladih-u-op%C4%87ini-centar-sarajevo)",
      ] },
      { kind: "note", title: "European Parliament, Brussels, 2026", text: [
        "We presented the project as part of Aspyre Europe, an EU programme for young people from Bosnia, Italy and Romania.",
        "There we discussed it with Parliament Vice-President Nicolae Ștefănuță and met Italian MEP Brando Benifei.",
      ] },
    ] },
    { tab: "Economics", sheets: [
      { kind: "note", title: "Economics Olympiad", text: ["Third place in the national competition. I represented Bosnia and Herzegovina at the 2026 International Final Round in Greece, and I'm applying again this year."] },
      { kind: "note", title: "Economics World Cup", text: ["My school team reached the final round. We produced a video on a war economy as a news report and filmed on location, including at an armed forces base and in City Hall."] },
      { kind: "note", title: "Extended Essay", text: ["Did the Federation's Sunday closing law reduce retail sales? Republika Srpska is the comparison group."] },
    ] },
    { tab: "Photo, video", sheets: [
      { kind: "printout", image: "shots/vimoksha.jpg", alt: "A still from the video: a webcam window open on an old Windows desktop", url: "https://www.youtube.com/watch?v=6hy9dveS6bA", caption: "Vimoksha and Stoposto, Nazovi nekog osim dilera 2" },
      { kind: "note", title: "Music video for Vimoksha, 2026", text: ["I turned raw webcam footage into an old Windows desktop in After Effects, and worked with the artist on the direction and revisions.", "[Play the video](dilera)"] },
      { kind: "printout", image: "shots/corporativo.jpg", alt: "A still from the clip: a blue paper cut-out of a woman inside an old copy of Paint, with a line of the song typed next to her", url: "#corporativo", caption: "Corporativo, a lyric clip for the Vimoksha song" },
      { kind: "printout", image: "shots/nettles.jpg", alt: "A still from the video: a stinging nettle growing up through a printed encyclopedia page", url: "#nettles", caption: "Nettles, a fan-made lyric video for the Ethel Cain song" },
      { kind: "note", title: "Chasing Deadlines", text: ["My first project on film: an exhibition of nine black-and-white photographs about being a high school student, with a website that copies the interface of ManageBac.", "[Look at the contact sheet](film)"] },
      { kind: "note", title: "School", text: ["I have photographed many school events and made one of the senior films."] },
      { kind: "note", title: "Film", text: ["I shoot on an Olympus OM-2 and develop and scan the film myself. There's more at [@tarikshootsfilm](https://instagram.com/tarikshootsfilm)."] },
    ] },
    { tab: "Websites", sheets: [
      { kind: "printout", image: "shots/deadlines.jpg", alt: "The Chasing Deadlines site, laid out like the ManageBac app", url: "https://deadlines.becarevic.net/", caption: "Chasing Deadlines, the exhibition as a ManageBac page" },
      { kind: "printout", image: "shots/games.jpg", alt: "The games page of Druga perspektiva with two pixel-art covers", url: "https://drugaperspektiva.org/igre/", caption: "The games page on Druga perspektiva" },
      { kind: "printout", image: "shots/albums.jpg", alt: "A ranked list of albums", url: "https://tarik122.github.io/albumrankings/", caption: "Album Ranker, which sorts my albums by asking me to choose between two at a time" },
    ] },
  ],

  // Media Player. `size` is the width and height of the video, `length` is in seconds.
  clips: [
    { id: "dilera", title: "Nazovi nekog osim dilera", lang: "bs", artist: "Vimoksha, featuring Stoposto", size: [16, 9], length: 197.7, credit: "Edited by Tarik Bećarević, 2026. [Also on YouTube](https://www.youtube.com/watch?v=6hy9dveS6bA)" },
    { id: "corporativo", title: "Corporativo", artist: "Vimoksha", size: [4, 3], length: 32.9, credit: "Lyric clip by Tarik Bećarević" },
    { id: "nettles", title: "Nettles", artist: "Ethel Cain", size: [3, 4], length: 67.1, credit: "Fan-made lyric video by Tarik Bećarević" },
  ],

  // Recycle Bin.
  bin: [{ name: "10 Deadline Missed.jpg", from: "Chasing Deadlines", text: "This photograph was not completed in time for the exhibition deadline.", url: "https://deadlines.becarevic.net/photo10.html" }],
};
