/* =====================================================================
   CONTENT FILE: THE ONLY FILE YOU NEED TO EDIT
   ---------------------------------------------------------------------
   Everything on the website comes from here: text, colours, fonts,
   images, videos, labels, which sections show, and animation options.

   RULES (so nothing breaks):
   1. Keep the "quotes" around text.
   2. Keep the comma at the end of every line.
   3. Lines starting with // are notes. They do nothing.
   4. To switch something off, use false. To switch on, use true.

   MAP OF THIS FILE:
     1. BASIC INFO         name, role, intro, email
     2. THEME              colours and fonts
     3. SETTINGS           cursor, animations, photo style
     4. HEADER             header photo, floating cards, typing panel
     5. MOVING BAND        the big scrolling words under the header
     6. SECTIONS           show/hide and rename each section
     7. ABOUT              about text, photos, numbers
     8. SERVICES           what you offer
     9. WORKS              your videos (add / remove / reorder here)
    10. CONTACT            contact heading, form labels, messages
    11. SOCIAL & FOOTER    social links and footer text
   ===================================================================== */

const SITE = {

  /* ------------------------------------------------------------------
     1. BASIC INFO
     ------------------------------------------------------------------ */
  name: "Abhishek Bind",                      // shown in header, top bar and footer
  role: "Creative Director",                  // shown large under your name, and at the top of the header
  disciplines: "Direction · Cinematography · Editing",
  tagline:
    "Filmmaker from Mumbai. I direct short films with my team at Cinetellex and lead productions from guru interviews in Rishikesh to live events, podcasts and brand films, with motion graphics and Al visuals built in, first idea to last cut.",
  email: "ak.rk.bind@gmail.com",
  availability: "Available for new projects", // small line with a glowing dot ("" = hide)
  aboutBadge: false,                           // true = show the small card on the About photo
  showreel: "",                               // YouTube link/ID of your showreel (or an .mp4 file name), or "" to hide
  showreelThumbnail: "",                      // cover image for the showreel (optional)
  showreelFormat: "horizontal",               // "horizontal" or "vertical"
  videoFolder: "videos/",                     // only needed if you use .mp4 files (instead of YouTube)


  /* ------------------------------------------------------------------
     2. THEME  (colours + fonts)
     All sections are dark, in slightly different shades:
       header, contact, footer = dark      about    = dark grey
       work                    = "light"   services = "white"
     (the names "light" and "white" are kept; set them to a light colour
      and textOnLight to a dark colour to get light sections back)
     Colours: any hex code, e.g. "#ffffff".
     Fonts: any Google Font name. Then paste its link in fontsUrl.
     ------------------------------------------------------------------ */
  theme: {
    dark: "#0b0b0b",          // near-black sections
    darkGrey: "#151515",      // dark grey section (About)
    light: "#111111",         // Work section
    white: "#0e0e0e",         // Services section
    textOnDark: "#f2f1ee",    // text colour on dark sections
    textOnLight: "#f2f1ee",   // text colour on the Work and Services sections
    titleFont: "Syncopate",            // your name (header, loading screen, footer)
    serifFont: "Instrument Serif",     // big numbers and the italic words
    sansFont: "Inter Tight",           // headings and all other text
    fontsUrl:
      "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=Syncopate:wght@400;700&display=swap",
  },


  /* ------------------------------------------------------------------
     3. SETTINGS
     ------------------------------------------------------------------ */
  settings: {
    customCursor: true,          // glowing dot + ring cursor (desktop only)
    smoothScroll: false,         // true = extra-soft (delayed) mouse-wheel scrolling, false = normal scrolling
    intro: false,              // short loading screen with your name (shown once per visit)
    particles: false,            // small stars in the header that move away from the mouse
    grain: true,                 // film grain over the whole site
    mouseGlow: false,            // very soft light that follows the mouse
    tilt: true,                  // video cards tilt in 3D under the mouse
    photoStyle: "color",          // header photo: "bw" = black & white, full colour on hover (tap on phones), "color" = always colour
    aboutPhotosInColour: true,   // true = About photos always in colour
    thumbsBlackAndWhite: false,  // true = video covers are B&W and turn colour on hover
    nameOnTwoLines: false,       // true = name always on two lines (phones switch automatically when needed)
    countUpSeconds: 1.6,         // how long the numbers take to count up
    showFilters: true,           // filter buttons above the videos (Selected Work / All / Long-form / Short-form)
    hoverPreview: true,          // video plays (muted) when the mouse is on its card (desktop)
    viewerStartsMuted: false,    // true = opened video starts muted
    skipSeconds: 10,             // how far the forward / back buttons jump
    protectVideos: true,         // blocks right-click and dragging on videos and covers
  },


  /* ------------------------------------------------------------------
     4. HEADER
     layout: "cinema"     wide photo across the whole header (best for landscape photos)
             "center"     photo in the middle with floating cards around it
             "background" photo behind everything (faded)
             "none"       no photo
     ------------------------------------------------------------------ */
  hero: {
    image: "https://raw.githubusercontent.com/abhibind/portfolio-image/refs/heads/main/hero.webp",
    alt: "Abhishek Bind",
    layout: "cinema",
    opacity: 0.35,                         // only for "background": photo strength, 0 to 1
    year: "2026",                          // small "Year 2026." label ("" = hide)
    label: "Portfolio / Vol. 01",          // small label in the top row ("" = hide)

    // Camera viewfinder over the photo (only for layout "cinema"):
    // corner marks, a blinking REC with a running timecode, and two small camera lines.
    viewfinder: {
      show: false,
      rec: "REC",
      left: "4K · 24 FPS",
      right: "ƒ/1.8 · ISO 800",
    },

    // Only for layout "center": small tool icons floating around the photo. Use 2 to 4.
    // icon: "ae" (After Effects), "pr" (Premiere Pro), "ps" (Photoshop), "lr" (Lightroom),
    //       "camera", "film", "mic".   label: name shown when the mouse is on it.
    chips: [
      { icon: "ae",     label: "After Effects" },
      { icon: "pr",     label: "Premiere Pro" },
      { icon: "camera", label: "Cinematography" },
      { icon: "ps",     label: "Photoshop" },
    ],
  },
  heroButtons: {
    primary: "View my work",   // main button, scrolls to your work
    showreel: "Watch showreel",      // only shown if showreel is set above
    talk: "Let's talk",              // top-right button and chat button in the glass panel
  },


  /* ------------------------------------------------------------------
     5. MOVING BAND (big words that scroll sideways under the header)
     marquee:      big words. [] = automatic (your disciplines + services)
     marqueeLines: small lines in the second row. [] = hide the row
     ------------------------------------------------------------------ */
  // false = no moving band (Work comes right after the header).
  // To bring it back: marquee: ["Direction", "Cinematography", "Editing", "Colour", "Motion", "GenAI"],
  marquee: false,
  marqueeLines: [
    "Light shapes the story",
    "Cut on emotion",
    "Sound is half the picture",
    "Colour is a feeling",
    "Stillness before the shot",
  ],


  /* ------------------------------------------------------------------
     6. SECTIONS
     show:     true / false (hide a whole section)
     nav:      word in the top menu ("" = not in menu)
     title:    big heading (the last word gets the glowing italic style)
     subtitle: small text next to heading ("" = none)
     ------------------------------------------------------------------ */
  sections: {
    work:     { show: true, nav: "Work",    title: "Work Showcase", subtitle: "Films, brand stories & reels" },
    about:    { show: true, nav: "About",   title: "Behind the lens", subtitle: "The person behind the camera" },
    services: { show: true, nav: "",        title: "What I do",     subtitle: "From idea to final grade" },
    contact:  { show: true, nav: "Contact", title: "Contact",       subtitle: "Let's work together" },
  },
  filterAllLabel: "All",      // text of the "All" filter button
  filterLabels: { selected: "Selected Work", long: "Long-form", short: "Short-form", viewAll: "View all work" },
  breakdownLabel: "Behind the work", // heading above the breakdown blocks in a video


  /* ------------------------------------------------------------------
     7. ABOUT
     ------------------------------------------------------------------ */
  about: {
    // Photos that fade one into the next. Visitors can click the small bars to jump.
    images: [
      "https://raw.githubusercontent.com/abhibind/abhibind.github.io/11df7881826a3af4f28f10457a9c59502256ac2e/images/1000165023-mxi14wim.jpg",
      "https://raw.githubusercontent.com/abhibind/abhibind.github.io/main/images/1000165036-mxi14a6u.jpg",
      "https://raw.githubusercontent.com/abhibind/abhibind.github.io/main/images/1000165032-mxi17lgy.jpg",
      "https://raw.githubusercontent.com/abhibind/abhibind.github.io/main/images/1000165034-mxi1fy7p.jpg",
      "https://raw.githubusercontent.com/abhibind/abhibind.github.io/main/images/1000165035-mxi18fc3.jpg",
      "https://raw.githubusercontent.com/abhibind/abhibind.github.io/223f7f510787c3da6921e7cb75bd4600d6a603ce/images/1000165037-mxi1eywq.jpg",
      "https://raw.githubusercontent.com/abhibind/abhibind.github.io/main/images/1000165031-mxi161d9.jpg",
      "https://raw.githubusercontent.com/abhibind/abhibind.github.io/ee8d3dea04413e625a443ae8c0fbe9238d264866/images/1000165030-mxi1943p.jpg",
    ],
    fadeSeconds: 1.2,       // how long each fade takes
    holdSeconds: 2.5,       // how long each photo stays on screen
    imageAlt: "Portrait of Abhishek Bind",
    heading: "A filmmaker with a cinematic approach.",
    paragraphs: [
      "I'm Abhishek Bind. I don't see myself as someone who just makes videos. I'm there to make the content better than the brief I was given.",
      "I take ownership and care about the small decisions, like the pause before a line, the light on a face or the one shot that says it all, because those are what people remember. Whether it's a brand story or a short film, my job is the same: find the simplest way to say it, and make it look and sound like it matters",
    ],
  },

  // Numbers that count up. Examples: "50+", "4+", "1.5K", "₹2M". Use [] for none.
  stats: [
    { value: "200+", label: "Videos delivered" },
    { value: "5+",  label: "Years of experience" },
    { value: "20+", label: "Brands & creators" },
  ],


  /* ------------------------------------------------------------------
     8. SERVICES  (copy a { } block to add one, delete a block to remove)
     ------------------------------------------------------------------ */
  services: [
    { title: "Creative Direction", text: "I start with the idea, then write it, plan it and decide how it should look and feel" },
    { title: "Cinematography",     text: "Lighting, framing and camera movement, built to serve the story." },
    { title: "Editing & Post",     text: "Pacing, colour grading, motion graphics, VFX and sound design." },
    { title: "GenAI Production",   text: "Al scenes, narration and visuals that overcome production limits." },
  ],


  /* ------------------------------------------------------------------
     9. WORKS  (your videos)
     ADD    → copy one { } block, paste it below the last one, edit it.
     REMOVE → delete the block (or add  hidden: true,  to keep it for later).
     REORDER→ move blocks up or down. Order here = order on the site.

     Fields:
       title        name of the project
       category     groups videos for the filter buttons
       year         optional
       client       optional
       role         your role on it
       format       "horizontal" (16:9)  or  "vertical" (9:16)
       length       "long" = Long-form filter,  "short" = Short-form filter
       selected     a number ("1", "2"…) = shown under "Selected Work" in that order,  "no" = only in All
       breakdown    blocks shown under the video: a small heading, text and an
                    optional picture or video (what you did, the challenges…).
                      video   YouTube link, or an .mp4 like "./videos/bts.mp4"
                      layout  "left"  = text left of the picture/video
                              "right" = text right of it
                              "below" = text below it, newspaper style
                    Empty blocks are hidden. Add as many as you like (copy a { } line).
       youtube      YouTube link OR the 11-letter video ID. Any of these work:
                      "https://www.youtube.com/watch?v=QsXyP8juI_w"
                      "https://youtu.be/QsXyP8juI_w"
                      "https://www.youtube.com/shorts/QsXyP8juI_w"
                      "QsXyP8juI_w"
                    The video plays INSIDE your website. In YouTube Studio, set
                    the video to Public or Unlisted and keep "Allow embedding" ON.
       video        OPTIONAL: use this instead of youtube if you host an .mp4
                    file in your repo, e.g. "ek-villain.mp4" (videos/ folder).
       thumbnail    YOUR cover image (link or path like "images/cover.jpg").
                    Leave "" to use YouTube's automatic cover.
       description  short text
       tools        small tags
       hidden       true = hide this video
     ------------------------------------------------------------------ */
  works: [
    {
      title: "Sonu Nigam – Revolution Tour",
      category: "Brand",
      year: "2026",
      client: "Artium Academy",
      role: "Editor, Motion Designer",
      format: "horizontal",
      length: "long",
      selected: "1",
      youtube: "wXz7uEpQGME",
      thumbnail: "https://raw.githubusercontent.com/abhibind/abhibind.github.io/main/images/sonu-nigam-revolution-tour-mxhkcnrk.png",
      description:
        "A brand film featuring Sonu Nigam for Artium Academy’s Iconic Sonu Nigam Revolution Tour, contributing from concept to final delivery. The film was showcased on large event screens, bringing the story to life through visual storytelling, compositing, and detailed sound design.",
      tools: ["Motion Graphics", "Compositing", "Visual Storytelling", "Sound Design"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "Brand Overview Film",
      category: "Brand",
      year: "2026",
      client: "Artium Academy",
      role: "Director, Editor",
      format: "horizontal",
      length: "long",
      selected: "no",
      youtube: "smGodYCAxL8",
      thumbnail: "",
      description:
        "Created an informative brand film showcasing Artium Academy’s identity, courses, learning experiences, and performance opportunities through initiatives such as Community Showcase, Artium Superstar, Masterclass, and Artium Unmute. The film also highlighted renowned maestros including Sonu Nigam, K. S. Chithra, and Aruna Sairam, alongside a growing community of over 50,000 learners.",
      tools: ["Corporate Film", "Motion Graphics", "Visual Storytelling"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "The Cost of Time: Sacrifice | Short Film",
      category: "Personal",
      year: "2025",
      client: "Self-initiated",
      role: "Director, Cinematographer, Editor",
      format: "horizontal",
      length: "long",
      selected: "no",
      youtube: "Pdmp1P3y0eY",
      thumbnail: "",
      description:
        "A short film about a young man who must choose between his dream of becoming a cricketer and his family responsibilities. It’s a story about dreams, and the sacrifices we make in life. Independently handling story development, cinematography, performance direction, and post-production.",
      tools: ["Sound Design", "Visual Storytelling", "Colour Grading"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "Legends Of Cibop",
      category: "Performance",
      year: "2026",
      client: "Imarticus Learning",
      role: "Director, DOP, Editor",
      format: "horizontal",
      length: "long",
      selected: "2",
      youtube: "oEboJQ78XC0",
      thumbnail: "",
      description:
        "A film for CIBOP learners from Imarticus who now work at Goldman Sachs, Morgan Stanley, BNY and other big firms. Shot with the founder, who features in it. I directed, shot and edited it.",
      tools: ["Direction", "Interview", "Colour Grading"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "ISFB Campus Walkthrough",
      category: "Brand",
      year: "2026",
      client: "Imarticus School of Finance & Business ",
      role: "DOP, Editor, Cinematography",
      format: "horizontal",
      length: "long",
      selected: "3",
      youtube: "h3xiFr350_8",
      thumbnail: "",
      description:
        "Shot and edited an ISFB campus walkthrough showcasing its infrastructure, facilities, and learning environment. Also created the brand launch film using AI-generated scenes, creative editing, and visual storytelling, working within production limitations.",
      tools: ["GenAI", "B-Roll", "Brand Launch"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "Full Roadmap: Investment Banking as a Fresher",
      category: "Social",
      year: "2026",
      client: "Imarticus Learning",
      role: "DOP, Editor",
      format: "horizontal",
      length: "long",
      selected: "4",
      youtube: "UrpRGbr3IWQ",
      thumbnail: "",
      description:
        "A roadmap for freshers who want to break into investment banking. I shot and edited it to Imarticus brand guidelines, using motion graphics to tell the story and a few relatable memes so it doesn't feel like another educational video.",
      tools: ["Videography", "Motion Graphics", "Educational", "Storytelling", "Motion Graphics"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },

    {
      title: "Why to Choose Artium Academy",
      category: "Leadgen",
      year: "2026",
      client: "Imarticus",
      role: "Editor, Motion Designer, Motionboard",
      format: "vertical",
      length: "short",
      selected: "5",
      youtube: "-W-NiS5oqKU",
      thumbnail: "",
      description:
        "The Artium story, rebuilt as a vertical film for students and parents. It's animation-heavy, built with SaaS-style motion graphics that explain what Artium offers in a few quick, clean scenes.",
      tools: ["Saas Animation", "Motion Graphics"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "Why CMA?",
      category: "Leadgen",
      year: "2026",
      client: "Imarticus",
      role: "Director, DOP, Editor",
      format: "vertical",
      length: "short",
      selected: "no",
      youtube: "5FLwRM4yvtk",
      thumbnail: "",
      description:
        "A cinematic take on one question: why choose CMA? The idea was mine, and I shot and edited it to feel more like a short film than a course ad.",
      tools: ["Cinematography", "Concept", "Colour Grading"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "What is ACCA",
      category: "Leadgen",
      year: "2026",
      client: "Imarticus",
      role: "Director, DOP, Editor",
      format: "vertical",
      length: "short",
      selected: "no",
      youtube: "Lp8E83TFUNE",
      thumbnail: "",
      description:
        "A cinematic vertical film on why ACCA is worth it. I came up with the idea, shot it and cut it.",
      tools: ["Cinematography", "Concept", "Colour Grading"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "Finance Career After Bcom",
      category: "Social",
      year: "2026",
      client: "Imarticus",
      role: "Editor, Motion Designer",
      format: "vertical",
      length: "short",
      selected: "8",
      youtube: "NuC9B7n501Y",
      thumbnail: "",
      description:
        "A talking-head video on the finance careers open to B.Com graduates. I added heavy motion graphics over the speaker and used AI-generated visuals so the options are easy to see and don't become a wall of talk.",
      tools: ["Motion Graphics", "GenAI", "Talking Head"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "DSAI",
      category: "Leadgen",
      year: "2025",
      client: "DSAI",
      role: "Editor, Motion Designer",
      format: "vertical",
      length: "short",
      selected: "no",
      youtube: "2iCstB0P9FM",
      thumbnail:
        "https://raw.githubusercontent.com/abhibind/portfolio-image/refs/heads/main/DSAILeadGen.jpg",
      description:
        "A lead-gen talking-head video for the DSAI course. The edit is dense with motion graphics, so every point on the programme lands visually while it's being said.",
      tools: ["Green Screen", "Motion Graphics", "Lead Gen", "Talking Head"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "CFA Isn't That Tough",
      category: "Podcast",
      year: "2025",
      client: "CFA Podcast",
      role: "Editor, Motion Designer",
      format: "vertical",
      length: "short",
      selected: "7",
      youtube: "2jGMaoHA0Kg",
      thumbnail:
        "https://raw.githubusercontent.com/abhibind/portfolio-image/refs/heads/main/RajeshCFA.jpg",
      description:
        "A podcast-style conversation that takes the fear out of the CFA. I cut it and used animation throughout to explain the ideas visually, so hard concepts are easy to follow.",
      tools: ["Motion Graphics", "Animation", "Podcast Edit"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    {
      title: "Get Hired Abroad With ACCA",
      category: "Leadgen",
      year: "2026",
      client: "Imarticus",
      role: "Editor, Gen-AI Artist",
      format: "vertical",
      length: "short",
      selected: "6",
      youtube: "p6DAC4SOtA4",
      thumbnail: "",
      description:
        "A trending format recreated in our own style, with Google Maps style miniature edits. The map-zoom look carries the idea of working abroad.",
      tools: ["GenAI", "Miniature Edit", "Trend"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },


    /* ---- TEMPLATE: copy the block below (without these grey note lines) to add a video ----
    {
      title: "New Project",
      category: "Brand",
      year: "2026",
      client: "Client Name",
      role: "Director, Editor",
      format: "horizontal",
      length: "long",
      selected: "no",
      youtube: "VIDEO_ID_OR_YOUTUBE_LINK",
      thumbnail: "",
      description: "One or two lines about the project.",
      tools: ["Colour Grading"],
      breakdown: [
        { title: "What I did", text: "", image: "", video: "", layout: "below" },
        { title: "The challenge", text: "", image: "", video: "", layout: "below" },
      ],
    },
    ------------------------------------------------------------------------- */
  ],


  /* ------------------------------------------------------------------
     10. CONTACT
     ------------------------------------------------------------------ */
  formEndpoint: "https://formspree.io/f/mnnladay",   // your Formspree link (receives messages)
  contact: {
    headingLine1: "Have a story",
    headingLine2: "to tell?",                       // shown in the glowing italic style
    labels: { name: "Your name", email: "Email address", message: "Tell me about the project", button: "Send message" },
    copyLabel: "Copy",
    copiedLabel: "Copied",
    sending: "Sending…",
    success: "Thank you. Your message has been sent.",
    error: "Something went wrong. Please try again or email me directly.",
  },


  /* ------------------------------------------------------------------
     11. SOCIAL LINKS & FOOTER
     Social: remove the // in front of a line and add your link.
     Footer: "" = automatic "© year name".
     ------------------------------------------------------------------ */
  social: [
    // { label: "Instagram", url: "https://instagram.com/yourhandle" },
    // { label: "YouTube",   url: "https://youtube.com/@yourchannel" },
    // { label: "LinkedIn",  url: "https://linkedin.com/in/yourname" },
  ],
  footerText: "",
};
