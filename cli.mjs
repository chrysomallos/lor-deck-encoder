import camelCase from 'camelcase';
import fs from 'node:fs/promises';
import minimist from 'minimist';
import stringify from 'json-stringify-pretty-compact';
import {Deck, DataDragon} from './index.mjs';
import Base32 from './utils/base32.mjs';
import {exit} from 'node:process';

const {_: positional, ...options} = minimist(process.argv.slice(2), {boolean: ['help', 'verify']});
const parameters = Object.fromEntries(Object.entries(options).map(([k, v]) => [camelCase(k), v]));
const [code = parameters.code] = positional;

const {language, outPath} = parameters;
if (outPath?.length) {
  const dragon = new DataDragon();
  await dragon.download(outPath, language);
  console.log('downloaded into', outPath);
  exit(0);
}

if ((!code && !parameters.cards) || parameters.help) {
  console.log('Start by `yarn cli [--code] <code> ...`:');
  console.log(' [--code <code>]   : The code example `yarn cli CEAAECABAIDASDASDISC2OIIAECBGGY4FAWTINZ3AICACAQXDUPCWBABAQGSOKRM`');
  console.log(' [--cards <cards>] : The cards `01SI003:1;01SI999:1`');
  console.log(' [--help]');
  console.log(' [--language <language>]');
  console.log(' [--out-file <file path>]');
  console.log(' [--out-path <path>]');
  console.log(' [--style]');
  console.log(' [--verify]');
} else {
  const {style, outFile, verify} = parameters;
  if (verify) {
    const deck = Deck.fromCode(code);
    console.log(JSON.stringify(deck.list));
    console.log(JSON.stringify(Base32.decode(code)));
    console.log(`${code} => ${deck.code} (${code === deck.code})`);
    console.log(JSON.stringify(Deck.fromCode(deck.code).list));
    console.log(JSON.stringify(Base32.decode(deck.code)));
  } else if (outFile?.length) {
    const dragon = new DataDragon();
    const data =
      style === 'html' || outFile.endsWith('.html')
        ? await dragon.generatePageFromCode(code, language)
        : stringify(await dragon.fetchData(code, language), {indent: 2, maxLength: 180});

    await fs.writeFile(outFile, data);
    console.log('written into', outFile);
  } else {
    let deck = parameters.cards ? Deck.fromCardCodes(parameters.cards.split(';')) : Deck.fromCode(code);
    console.log(deck.code);
    console.log(deck.list);
  }
}
