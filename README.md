# splitflap

A satisfying Solari-style split-flap departure board for the web. Each cell is a small character drum that ticks one letter at a time until it lands on the target. Rows roll forward every few seconds and statuses bump at random, the way the boards in older train stations used to.

Built with React 19, Next.js 16, Tailwind v4, and Framer Motion. No backend, no audio plugins, just CSS transforms and a charset that steps in order.

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

- `src/lib/charset.ts` — the alphabet each flap cycles through
- `src/lib/feed.ts` — fake departures generator
- `src/components/Flap.tsx` — single animated flap cell
- `src/components/FlapText.tsx` — array of flaps for a string, with a small per-cell start offset
- `src/components/Board.tsx` — header + rows

## License

MIT
