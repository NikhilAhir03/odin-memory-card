# Good Dog Memory

A memory game made with React for the
[Memory Card project](https://www.theodinproject.com/lessons/node-path-react-new-memory-card)
in The Odin Project's React course.

## How to play

Click a dog. The cards shuffle after every click. Keep clicking dogs you have **not** clicked
yet; click the same dog twice and the round is over. Click every dog once to win.

- **Score** counts the dogs you have clicked this round.
- **Best score** is the highest score you have reached. It is kept per difficulty and saved
  in the browser, so it is still there when you come back.
- Three difficulties: 8, 12 or 18 cards.
- **New dogs** loads a fresh set of pictures.

## Where the pictures come from

Photos and breed names are fetched from the free [Dog API](https://dog.ceo/dog-api/). The app
asks for random pictures and keeps one per breed, so every card shows a different kind of dog.
If the request fails, the page says so and offers a retry.

## Run it locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview` and `npm run lint`.

## Structure

```
src/
  App.jsx                 difficulty, scores and loading states
  hooks/useDogs.js        fetches a set of dogs with useEffect
  utils/dogs.js           Dog API request and breed names
  utils/shuffle.js        shuffle helpers
  components/
    Game.jsx              one round: clicked cards, win and lose
    Card.jsx              a single dog card
    Scoreboard.jsx        score and best score
    DifficultyPicker.jsx  easy, medium, hard
    ResultBanner.jsx      message after a round
  styles/                 CSS
```

## Built with

React 19 and Vite.
