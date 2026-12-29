# Portfolio

My portfolio, designed like a magazine: a cover, then a short article for each project with something small to try.

| Project | What it is | Live |
|---|---|---|
| [Orbit](https://github.com/sakshi-prabhu/Orbit) | Tasks, calendar, reminders, notes and habits in one place, with an assistant | [Open](https://orbit-omega-rouge.vercel.app) |
| [Tied](https://github.com/sakshi-prabhu/Tied) | All your links on one page, with click counts | [Open](https://try-tied.vercel.app) |
| [TypeArena](https://github.com/sakshi-prabhu/TypeArena) | A typing race between two players | [Open](https://typearena-game.vercel.app) |

## Made with

React and Vite in front, Node.js, Express and MongoDB behind. The server only handles the letters visitors send, so the page still works when the database is down.

## Run it

You need Node.js 20 or newer, and MongoDB for the letters.

```bash
npm run setup
cp server/.env.example server/.env
npm run dev
```

The site opens on http://localhost:5180 and the API runs on port 5050.

`npm run notes` lists the letters, and `npm run notes delete <id>` deletes one.

## Where things are

- `client/src/content.js`: almost all the text and links
- `client/src/styles.css`: colours and layout
- `server/src`: the API and the letters
