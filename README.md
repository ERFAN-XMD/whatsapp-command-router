# Whatsapp Command Router

Fast prefix command router for WhatsApp and chat bots with aliases and help output.

Built by [Erfan Ahmed](https://github.com/ERFAN-XMD), developer of [Erfan MD](https://erfanmd.com). Small, fast, zero-dependency, and easy to copy into a Node.js project.

## Features

- Zero dependencies
- Node.js 18+
- Simple CommonJS API
- Includes tests and a runnable example
- MIT licensed

## Install

```bash
git clone https://github.com/ERFAN-XMD/whatsapp-command-router.git
cd whatsapp-command-router
npm test
```

Or copy `src/index.js` into your own project.

## Usage

```js
const { createRouter } = require('whatsapp-command-router');
const bot = createRouter({ prefix: '.' });
bot.register('ping', () => 'pong', { aliases: ['p'], description: 'Check bot' });
const result = await bot.dispatch('.p');
console.log(result); // { ok: true, command: 'ping', result: 'pong' }
```

## Example

```bash
npm run example
```

## FAQ

### Does it need an API key?

No. This package works locally and does not collect data.

### Can I use it in my bot or API?

Yes. Keep the MIT license notice and credit is appreciated.

### How do I report a bug?

Open a GitHub issue with your Node.js version, input example, and error message. Never post passwords or API keys.

## License

MIT © Erfan Ahmed
