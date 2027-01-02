# Kralnu Games

The home page for Kralnu Games: free indie games you play in your browser.

## [▶ kralnugames.com](https://kralnugames.com/)

- [Fairway Tales](https://kralnugames.com/Fairway-Tales/): a golf RPG you play with one thumb
- [Solaris Gambit](https://kralnugames.com/Solaris-Gambit/): a tactical card game
- [Tight Lines](https://kralnugames.com/tight-lines/): a survival fishing adventure
- [The Grand Tabletop Compendium](https://kralnugames.com/grand-compendium/): thirty-one parlour, family, pub and word games in one
- [Brick by Brick](https://kralnugames.com/brick-by-brick/): a cosy toy-brick tidying sorter
- [Anvil & Ember](https://kralnugames.com/anvil-ember/): a cosy forge game

Apps:

- [What's For Dinner?](https://kralnugames.com/whats-to-cook/): pick what's in the fridge, get recipe searches (idea by Deepercuts)
- [Leonida Map](https://kralnugames.com/gtavi-map/): unofficial, offline GTA VI companion map with enterable buildings, collectibles and flash cards (repo: kralnu90/gtavi-map)

☕ [Support on Ko-fi](https://ko-fi.com/kralnu90)

© 2026 kralnu90. All rights reserved.

## Site layout

- `index.html` — front page: three doorways, all news, about
- `play/` — fun games (Fairway Tales, Tight Lines, Solaris Gambit, Metropolitan Misadventure, The Grand Tabletop Compendium, Brick by Brick, Anvil & Ember)
- `learn/` — learn-to-code games (Python Kitchen, Garage Code, Python Quest, Terminal Apprentice)
- `flagship/` — the full-page tour of Crystal Circuit, with its own `flagship.css` and `flagship.js`. Art, tiles, cards and screenshots are copies from the crystal-circuit repo (v1.38.0), so retake them when the game's look changes
- `kids/` — games for young children (Peekaboo Meadow)
- `apps/` — handy non-game apps (What's For Dinner?, Leonida Map)
- `site.css` — shared styles; each section sets its own theme with a body class (`play`, `learn`, `kids`, `apps`)
- `news.js` + `news.json` — news on every page. A section's `<section id="news" data-games="...">` only shows posts about its games. A post can have an optional 16:9 picture (`image` and `imageAlt`).
