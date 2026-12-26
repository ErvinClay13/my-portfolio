import signaire from "../assets/work/signaire.webp";
import grid from "../assets/work/grid.webp";
import phyreLogo from "../assets/work/phyre-logo.webp";
import phyreHawt from "../assets/work/phyre-hawt.webp";
import fox2 from "../assets/work/fox-2.webp";
import foxFriends from "../assets/work/fox-friends.webp";
import foxFall from "../assets/work/fox-fall.webp";
import petClass from "../assets/work/teachers-pet-class.webp";
import petStory from "../assets/work/teachers-pet-story.webp";
import exam from "../assets/work/exam.webp";
import allieLog from "../assets/work/allie-log.webp";
import allie from "../assets/work/allie.webp";
import diabeatChecks from "../assets/work/diabeat-checks.webp";
import djDej from "../assets/work/dj-dej.webp";
import resinGeeks from "../assets/work/resin-geeks.webp";
import vogue4me from "../assets/work/vogue4me.webp";
import mayaLuxoJump from "../assets/video/maya-luxo-jump.mp4";
import mayaLuxoJumpPoster from "../assets/video/maya-luxo-jump.webp";
import mayaLuxoBasketball from "../assets/video/maya-luxo-basketball.mp4";
import mayaLuxoBasketballPoster from "../assets/video/maya-luxo-basketball.webp";
import mayaBaseball from "../assets/video/maya-baseball.mp4";
import mayaBaseballPoster from "../assets/video/maya-baseball.webp";
import mayaWalk from "../assets/video/maya-walk.mp4";
import mayaWalkPoster from "../assets/video/maya-walk.webp";
import mayaMash from "../assets/video/maya-mash.mp4";
import mayaMashPoster from "../assets/video/maya-mash.webp";
import phyreDemo from "../assets/video/phyre-demo.mp4";
import phyrePoster from "../assets/video/phyre-poster.webp";
import foxDemo from "../assets/video/alphafox-demo.mp4";
import foxPoster from "../assets/video/alphafox-poster.webp";
import allieDemo from "../assets/video/hello-allie-demo.mp4";
import alliePoster from "../assets/video/hello-allie-poster.webp";
import diabeatDemo from "../assets/video/diabeat-demo.mp4";
import diabeatPoster from "../assets/video/diabeat-poster.webp";

// The big sections. `theme` picks the colors in index.css.
// Update `status` as each app launches.
export const featured = [
  {
    id: "signaire",
    theme: "signaire",
    title: "Signaire",
    status: "Live website",
    summary:
      "E-signatures for freelancers and small businesses. Upload a PDF or Word file, place the fields, and send it. Signers finish in the browser without making an account.",
    points: [
      "Every signed copy ends with a certificate: who signed, when, from where, and a fingerprint of the original file",
      "Signers can highlight any passage and get a plain-English explanation from Claude before they sign",
      "Signing order, reminders, templates, bulk send and custom branding",
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase", "Stripe", "Claude API"],
    links: [{ label: "Visit usesignaire.com", url: "https://www.usesignaire.com/" }],
    windows: [{ src: signaire, alt: "Signaire home page: Get documents signed, without the fuss or the price tag" }],
  },
  {
    id: "phyre",
    theme: "phyre",
    title: "PHYRE",
    status: "In closed testing on Google Play",
    summary:
      "A dating and social app for Android, with nearby profiles, matching, chat, live streams and video calls. I built the app and the server behind it.",
    points: [
      "Hawt Dating pairs two people on their answers to 10 questions, then reveals the match",
      "Ignite video calls start only after one person asks and the other accepts",
      "Blocking, reporting, and chat photos that stay blurred until tapped",
    ],
    stack: ["React Native", "Expo", "Node.js", "Express", "Firebase", "Agora", "RevenueCat"],
    links: [],
    logo: phyreLogo,
    // Demo recorded on a test account, no sound. The town name is blurred.
    video: { src: phyreDemo, poster: phyrePoster, label: "PHYRE demo video, 1 minute, no sound" },
    phones: [
      { src: phyreHawt, alt: "PHYRE Hawt Dating screen explaining how the 10-question match works" },
    ],
  },
  {
    id: "alpha-fox",
    theme: "fox",
    title: "Alpha Fox",
    status: "In testing, coming to Google Play",
    summary:
      "A learning app for children ages 2 to 9. Kids explore a world of letters, reading, math and science with a fox and his friends, and the lessons grow with them.",
    points: [
      "16 learning games, including 3D games where kids run, fish and dance with the fox",
      "First words in Spanish and French, read-aloud stories and printable worksheets",
      "No ads or tracking. A child's name and progress stay on the device, with a dashboard for parents",
    ],
    stack: ["React Native", "Expo", "Three.js", "React Three Fiber"],
    links: [{ label: "See the Alpha Fox site", url: "https://ervinclay13.github.io/alpha-fox/" }],
    video: { src: foxDemo, poster: foxPoster, label: "Alpha Fox demo video with sound, 1 minute 14 seconds" },
    phones: [
      { src: fox2, alt: "Alpha Fox 3D running game: find the letter N" },
    ],
  },
  {
    id: "hello-allie",
    theme: "allie",
    title: "Hello Allie",
    status: "In testing on Android",
    summary:
      "A voice companion for your phone. Hold the mic, ask anything, and Allie answers out loud in her own voice, in English or Spanish.",
    points: [
      "Five personalities, from Friendly and Funny to Sassy and Real Talk, change how she answers",
      "A response log, saved answers, a memory you control by voice, and daily mood check-ins",
      "Each account's chats, memory and settings are kept separate and can be deleted in the app",
    ],
    stack: ["React Native", "Expo", "Firebase", "Node.js", "Express", "OpenAI", "ElevenLabs"],
    links: [],
    // Demo recorded on the developer's own account; the email on the profile screen is blurred.
    video: { src: allieDemo, poster: alliePoster, label: "Hello Allie demo video with sound, 2 minutes 5 seconds" },
    phones: [
      { src: allieLog, alt: "Hello Allie Response Log listing recent questions and Allie's answers" },
    ],
  },
  {
    id: "diabeat",
    theme: "diabeat",
    title: "DiaBeat",
    status: "In testing on Android",
    summary:
      "A diabetes companion for your phone. Log blood sugar, meals, medication, water and sleep, and see how they line up over time.",
    points: [
      "A daily check schedule with optional reminders, using suggested times or your own",
      "Trends, time in range and an estimated A1C, with a PDF report to share with a care team",
      "Tracks and explains readings against your own target range. It never suggests a dose",
    ],
    stack: ["React Native", "Expo", "Firebase", "Health Connect", "RevenueCat"],
    links: [],
    // Demo recorded on a separate demo build with a made-up person and readings.
    video: { src: diabeatDemo, poster: diabeatPoster, label: "DiaBeat demo video with made-up readings, 42 seconds, no sound" },
    phones: [
      { src: diabeatChecks, alt: "DiaBeat daily check schedule with times and targets from fasting to bedtime" },
    ],
  },
  {
    id: "teachers-pet",
    theme: "pet",
    title: "Teacher's Pet",
    status: "Working demo, Android and iPhone app in development",
    summary:
      "A classroom app that keeps teachers, families and students connected. Teachers give points and share the day, parents follow along, and kids earn rewards and play learning games.",
    points: [
      "Points for one student, a group or the whole class, with attendance, reports and one-tap undo",
      "Class stories, private messages with families, and a bus tracker parents can follow",
      "Security rules keep each family to their own child, backed by automated tests",
    ],
    stack: ["React Native", "Expo", "Firebase", "Cloud Functions"],
    // The demo is the app's real screens with a made-up class: npm run demo:web in the Teacher's Pet repo,
    // copied into public/teachers-pet/.
    links: [{ label: "Try the demo", url: `${import.meta.env.BASE_URL}teachers-pet/` }],
    phones: [
      { src: petClass, alt: "Teacher's Pet classroom: student tiles with points, and a message that Ben got 2 points for Great Work" },
      { src: petStory, alt: "Teacher's Pet home screen with the class story, a post about a science day volcano" },
    ],
  },
  {
    id: "grid-ops",
    theme: "grid",
    title: "Grid Ops Trainer",
    status: "Live web app",
    summary:
      "Practice for new utility engineers on real kinds of problems: storm restoration order, transformer loading, voltage drop, solar interconnection, and switching and tagging.",
    points: [
      "Shows the computed answer with each step of the math",
      "The Claude API plays a senior engineer who explains the result in plain language",
      "Calculations are separate, testable modules, so the AI explains the numbers but never makes them up",
    ],
    stack: ["React", "Vite", "Node.js", "Express", "Claude API"],
    links: [
      { label: "Try the trainer", url: "https://grid-ops-trainer.vercel.app" },
      { label: "Read the code", url: "https://github.com/ErvinClay13/Grid-Ops-Trainer" },
    ],
    windows: [{ src: grid, alt: "Grid Ops Trainer storm restoration exercise" }],
  },
];

export const film = {
  stills: [
    { src: foxFriends, alt: "Alpha Fox's friends cheering on a hill", caption: "Alpha Fox and friends, Months of the Year" },
    { src: foxFall, alt: "Autumn scene from the Months of the Year song", caption: "Fall, from the same song" },
  ],
  // Viewport playblasts from Maya classes, spring 2021, cropped to 3:2 and looped.
  maya: [
    { src: mayaLuxoJump, poster: mayaLuxoJumpPoster, caption: "A desk lamp jumps a pit of spikes. I modeled and rigged the lamp myself" },
    { src: mayaLuxoBasketball, poster: mayaLuxoBasketballPoster, caption: "Two lamps play basketball, using my lamp rig" },
    { src: mayaBaseball, poster: mayaBaseballPoster, caption: "Baseball pitch, Stewart rig by Animation Mentor" },
    { src: mayaWalk, poster: mayaWalkPoster, caption: "Walk cycle" },
    { src: mayaMash, poster: mayaMashPoster, caption: "Effects study with MASH" },
  ],
};

export const more = [
  {
    title: "Exam Junkie",
    kind: "Web app, in development",
    text: "Timed practice tests with explained answers for utility, CDL and ASVAB exams.",
    image: exam,
    url: "https://exam-junkie.vercel.app/",
    link: "Try the practice tests",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
  },
  {
    title: "Allie AI Resume",
    kind: "Web app",
    text: "Paste rough notes and a job posting, and Allie writes the whole resume, matched to the job. Downloads as a text PDF that hiring software can read, or a Word file.",
    image: allie,
    url: "https://ervinclay13.github.io/Allie-AI-Resume/",
    link: "Open the app",
    stack: ["React", "Vite", "Node.js", "Express", "OpenAI API", "jsPDF", "docx", "Render"],
  },
  {
    title: "DJ Dej",
    kind: "Client website",
    text: "A Chicago DJ's site with mixes, event flyers, reviews and a booking form.",
    image: djDej,
    url: "https://ervinclay13.github.io/Dj-Dej-Website/",
    link: "Visit the site",
    stack: ["React", "Vite", "EmailJS", "Google reCAPTCHA"],
  },
  {
    title: "Resin Geeks",
    kind: "Client website",
    text: "An epoxy flooring company's site with its services, a video portfolio of finished floors and a quote form.",
    image: resinGeeks,
    url: "https://ervinclay13.github.io/Resin-Geeks/",
    link: "Visit the site",
    stack: ["React", "Vite", "GitHub Pages"],
  },
  {
    title: "Vogue 4Me 360",
    kind: "Client website",
    text: "A photo booth rental company's site: 360 booth, selfie station, magazine booth and audio guestbook, with a gallery and booking form.",
    image: vogue4me,
    url: "https://ervinclay13.github.io/Vogue360-website/",
    link: "Visit the site",
    stack: ["HTML", "CSS", "JavaScript", "EmailJS", "GitHub Pages"],
  },
];
