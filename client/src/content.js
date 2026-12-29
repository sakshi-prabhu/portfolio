// Everything the site says about you lives here. Edit this file, not the components.

export const person = {
  first: 'Sakshi',
  name: 'Sakshi Prabhu',
  line: 'Full-stack developer and second-year IT engineering student',
  issue: 'Portfolio',
  email: 'sakshiprabhu01@gmail.com',
  links: [
    ['GitHub', 'https://github.com/sakshi-prabhu'],
    ['LinkedIn', 'https://www.linkedin.com/in/sakshi-prabhu-aa6100384/'],
    ['Email', 'mailto:sakshiprabhu01@gmail.com'],
  ],
}

export const cover = {
  // Back to front: the first picture is behind the others.
  shots: [
    ['/shots/typearena.webp', 'TypeArena home page with Practice and Battle buttons'],
    ['/shots/orbit.webp', 'Orbit home page: a day drawn as a circle with tasks and events around it'],
    ['/shots/tied.webp', 'Tied home page, with an example profile on a phone'],
  ],
  headline: 'The student who turns everyday problems into apps',
  text: 'Three web apps. You can try a piece of each one here.',
}

// The contents list, in the order of the page.
export const articles = [
  { id: 'hello', name: 'Hello', about: 'Three problems, three apps' },
  { id: 'orbit', name: 'Orbit', about: 'A whole day in one place' },
  { id: 'tied', name: 'Tied', about: 'All your links on one page' },
  { id: 'typearena', name: 'TypeArena', about: 'Two keyboards, one race' },
  { id: 'backstage', name: 'Backstage', about: 'What one press sets off' },
  { id: 'toolkit', name: 'Toolkit', about: 'Languages and tools I know' },
  { id: 'letters', name: 'Letters', about: 'Write to me' },
]

export const hello = {
  title: 'I see a problem, I build an app. Three so far.',
  lead: 'I\'m Sakshi, a second-year IT engineering student at Sinhgad Institute of Technology and Science, Pune. When something in my day gets annoying, I build a web app to fix it.',
}

export const orbit = {
  title: 'A whole day in one place',
  lead: 'Tasks in one app, reminders in another, notes somewhere else. So I built one app for all of it, with an assistant you can talk to.',
  live: 'https://orbit-omega-rouge.vercel.app',
  code: 'https://github.com/sakshi-prabhu/Orbit',
  rules: [
    ['It asks first', 'The assistant changes nothing until you agree.'],
    ['Reminders don\'t give up', 'They ring up to ten more times, until you press Done or Snooze.'],
    ['Habits are honest', 'You can only tick today.'],
  ],
  stack: 'Next.js, React, MongoDB, Tailwind CSS and web push notifications',
}

export const tied = {
  title: 'All your links on one page',
  lead: 'Keeping track of all my links was messy. So I built one page that holds them all and shows which ones get the most clicks.',
  live: 'https://try-tied.vercel.app',
  code: 'https://github.com/sakshi-prabhu/Tied',
  rules: [
    ['One visitor, one count', 'Ten visits in a day count as one.'],
    ['Old addresses still work', 'Change your username, and old links still find you.'],
    ['Passwords stay out', 'Firebase handles them. Tied\'s server never sees one.'],
  ],
  stack: 'React, Node.js, Express, MongoDB, Tailwind CSS and Firebase sign-in',
}

export const typearena = {
  title: 'Two keyboards, one race',
  lead: 'My first app. Practising my typing alone got dull, so I built a place to race a friend: same words, 60 seconds.',
  live: 'https://typearena-game.vercel.app',
  code: 'https://github.com/sakshi-prabhu/TypeArena',
  // The same words the real battle picks from.
  words: ['time', 'people', 'world', 'life', 'day', 'practice', 'typing', 'speed', 'focus', 'skill', 'give', 'fun',
    'which', 'what', 'know', 'learn', 'improve', 'keyboard', 'accuracy', 'game', 'the', 'her', 'because'],
  stack: 'React, Node.js, Express, Socket.IO and Firebase sign-in',
}

export const backstage = {
  title: 'What happens when you press the button?',
  lead: 'One small action in each app, from start to finish.',
  stories: [
    ['Orbit', 'You type "dinner on Friday at 8"', [
      'An AI model reads it and suggests a card.',
      'You press Add, or say no.',
      'Only after Add is it saved in MongoDB.',
    ]],
    ['Tied', 'A visitor presses a link', [
      'The link opens right away.',
      'The server skips known bots and repeat clicks.',
      'A new click is added to the total.',
    ]],
    ['TypeArena', 'You type a letter in a race', [
      'The page works out how far along you are.',
      'Socket.IO carries it to the server, which passes it on.',
      'Your bar moves on your friend\'s screen.',
    ]],
  ],
}

export const toolkit = {
  title: 'What I know',
  groups: [
    ['Languages', ['C', 'C++', 'Java', 'Python', 'JavaScript']],
    ['MERN stack', ['MongoDB', 'Express', 'React', 'Node.js']],
    ['Also build with', ['Next.js', 'Tailwind', 'Socket.IO', 'Firebase']],
    ['Tools', ['Git', 'GitHub', 'Vercel']],
  ],
}
