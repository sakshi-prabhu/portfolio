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
