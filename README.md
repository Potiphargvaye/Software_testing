# testing-tresor

A small, opinionated repository demonstrating a JavaScript testing environment using both Jest and Mocha (with Chai). It includes a tiny Express server (`app.js`), a basic math module (`math.js`), and test suites for both frameworks. Use this repo as a reference or starting point for testing setups with ES modules.

---

## 🚀 Quick start

Prerequisites:
- Node.js (recommended v16+)

Install and run:

```bash
git clone <repo-url>
cd testing-tresor
npm install
npm start
```

Then open http://localhost:3000 or run:

```bash
curl http://localhost:3000/
curl http://localhost:3000/health
```

---

## 🧭 Project structure

- `app.js` — small Express server with two routes (`/` and `/health`).
- `math.js` — small module exporting `add`, `multiply`, and `divide` functions (with a division-by-zero error).
- `tests/jest/` — Jest tests (basic environment checks).
- `tests/mocha/` — Mocha + Chai tests for the API and the math module.

---

## ✅ Available scripts

- `npm start` — start the Express server
- `npm test` — run Jest tests
- `npm run test:mocha` — run Mocha tests
- `npm run test:coverage` — collect coverage for Jest (`nyc jest`)
- `npm run test:coverage:mocha` — collect coverage for Mocha (`nyc mocha`)
- `npm run test:coverage:all` — run both coverage commands
- `npm run lint` — run ESLint
- `npm run lint:fix` — run ESLint with `--fix`
- `npm run cypress:open` — open Cypress (if used)

> ⚠️ Note: Tests and coverage commands require dev dependencies listed in `package.json` to be installed (`jest`, `mocha`, `nyc`, `chai`, etc.).

---

## 🔧 Examples

Start server and perform a health check:

```bash
npm start
curl http://localhost:3000/health
```

Run all tests:

```bash
npm test
npm run test:mocha
```

Run coverage for both test frameworks:

```bash
npm run test:coverage:all
```

---

## Contributing

Contributions are welcome. Open an issue or send a pull request with clear changes and tests.

---

## License

This project is licensed under the **ISC** license (see `package.json`).
