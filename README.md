# lor-deck-encoder - Legends of Runeterra - Deck Encoder

This project is a JavaScript ES6 port of the Legends of Runeterra deck encoder/decoder. Its goal is to stay up-to-date with Riot’s [implementation](https://github.com/RiotGames/LoRDeckCodes), maintain close adherence to the original result schema, and minimize additional runtime dependencies (excluding testing).

## Installation

The package requires [Node.js](https://nodejs.org/en/) version 26.x or above. It uses [Object.groupBy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy) and [Map.groupBy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy). Use the package manager [yarn](https://yarnpkg.com/) to install this package.

Like:

```sh
yarn add lor-deck-encoder@https://github.com/chrysomallos/lor-deck-encoder.git
```

## Interface `Deck`

Represents a Legends of Runeterra deck and provides helpers for parsing, encoding, and inspecting deck contents.

### `static fromCode(code: string, skipFormatCheck?: boolean): Deck`

Parse an encoded deck string and return a `Deck` instance.

- `code`: The Legends of Runeterra deck code string.
- `skipFormatCheck`: Optional, defaults to `true`. If true, skips the check of the deck format number.

### `static fromCardCodes(codes: string[]): Deck`

Create a deck from a list of simplified card codes.

- `codes`: Array of card codes, e.g. `['01DE123']`.

### `static fromCardCodesAndCounts(cardCounts: {code: string, count: number}[]): Deck`

Create a deck from card codes with explicit counts.

- `cardCounts`: List of objects containing `code` and `count`.

### `constructor(cards?: Card[])`

Create a new deck and optionally initialize it with cards.

- `cards`: Optional initial card list.

### `cards: Card[]`

All cards currently in the deck.

### `size: number`

The total number of cards in the deck, accounting for each card's count.

### `version: number`

The deck encoding version required by the current cards.

### `code: string`

The encoded Legends of Runeterra deck code for this deck.

### `list: string[]`

The formatted card list for this deck, where each entry is `code:count`.

### `allCodeAndCount: {code: string, count: number}[]`

The list of all card codes with their counts.

### `sort(): void`

Sort the cards in place using the deck card comparer.

### `add(card: Card | string, count?: number): void`

Add a card to the deck. Throws a `TypeError` if the deck already contains the card.

- `card`: A `Card` instance or a card code string.
- `count`: Optional count when adding by code.

### `contains(card: Card): boolean`

Check whether the deck contains the given card.

- `card`: The card to check for.

## Example usage

```js
import createDeck, {Deck} from 'lor-deck-encoder';

const deck = createDeck('CEBQGAIFAMJC6BABAMCBGFJUAICAGAQRAICACBIWDQOS4AIBAM4AEAIEAUIQEBADAEHQ');
/*
deck = Deck {
  cards: [
    Card {
      set: 1,
      id: 3,
      faction: Faction {
        id: 5,
        version: 1,
        sort: 476,
        code: 'SI',
        name: 'Shadow Isles',
      },
      count: 3,
    },
    {...},
    Card {
      set: 4,
      id: 15,
      faction: Faction {
        id: 3,
        version: 1,
        sort: 361,
        code: 'NX',
        name: 'Noxus',
      },
      count: 1,
    },
  ],
}
*/

// The other properties are getters:
console.log(deck.size, deck.version); // 40 1
console.log(deck.code); // CEBQEBADAIIQGAIFAMJC6BABAMCBGFJUAIAQCAZYAQAQKFQ4DUXAEAIEAUIQEBADAEHQ
/*
deck.allCodeAndCount = [
  {
    code: '01SI003',
    count: 3,
  },
  {...},
  {
    code: '04NX015',
    count: 1,
  },
]
deck.list = [
  '01SI003:3',
  ...,
  '04NX015:1',
]
*/

console.log(Deck.fromCode('CEAAECABAQJRWHBIFU2DOOYIAEBAMCIMCINCILJZAICACBANE4VCYBABAILR2HRL').list);
/*
Expected result:
[
  '01PZ019:2', '01PZ027:2',
  '01PZ028:2', '01PZ040:2',
  '01PZ045:2', '01PZ052:2',
  '01PZ055:2', '01PZ059:2',
  '01IO006:2', '01IO009:2',
  '01IO012:2', '01IO018:2',
  '01IO026:2', '01IO036:2',
  '01IO045:2', '01IO057:2',
  '01PZ013:1', '01PZ039:1',
  '01PZ042:1', '01PZ044:1',
  '01IO023:1', '01IO029:1',
  '01IO030:1', '01IO043:1'
]
*/
```

## Command line

In a checkout of the project, use `yarn cli --code <code>` to print the deck code and its card list.

- `--cards <cards>`: build the deck from card codes instead, e.g. `--cards '01SI003:1;01SI005:2'`.
- `--out-file <file path>`: write additional deck information from [Data Dragon](https://developer.riotgames.com/docs/lor#data-dragon) into a file. The file is HTML if the path ends with `.html` or `--style html` is set, otherwise JSON. Use it together with `--code`.
- `--language <language>`: the language of that information (default is `en_us`).
- `--out-path <path>`: download the Data Dragon data into a folder, for all languages or the one given with `--language`.
- `--verify`: decode the code, encode it again and print both for comparison.
- `--help`: show the available options.

Example:

```sh
yarn cli --code CEAAECABAIDASDASDISC2OIIAECBGGY4FAWTINZ3AICACAQXDUPCWBABAQGSOKRM --out-file test.html
```

## Data Dragon cache

Use `yarn fill-cache` to download the complete [Data Dragon](https://developer.riotgames.com/docs/lor#data-dragon) data for all supported languages into the local `./cache` folder (about 50 MB). The library itself does not need this folder, so the download does not run on install; run it only when you want a local copy of the data.

All languages are downloaded in parallel. Sets that cannot be downloaded (for example because the server answers with an error) are skipped. Set `DATA_DRAGON_DEBUG_CACHE=true` to log the skipped sets.

## Test

To run the test, first check out the project and then execute `yarn install`.

Included code tests:

- `yarn test-unit` executes the existing tests, using [mocha](https://mochajs.org/#arrow-functions)
- `yarn test-coverage` generate coverage report, using [c8](https://github.com/bcoe/c8)
- `yarn test-lint` generate code smells report, using [ESLint](https://eslint.org/)

## License

Copyright (C) 2026 Chrysomallos

Licensed under the MIT license. See [LICENSE](./LICENSE.md) for details.
