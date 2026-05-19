# Auto MPG Eval App

Small Node.js web app for looking up automaker brands and estimated vehicle MPG.
This project is intentionally imperfect for AI/code-review evaluation.

## Run

```bash
npm install
npm start
```

Open:

```text
http://localhost:3000
```

## API

### List brands

```text
GET /api/brands
```

### Brand details

```text
GET /api/brands/:brandName
```

Returns a summary and matching vehicles. Unknown brands currently return a `message` with HTTP 200.

### List or search vehicles

```text
GET /api/vehicles
GET /api/vehicles?q=civic
GET /api/vehicles?minMpg=20&maxMpg=40
```

Note: the browser UI currently uses `search=` instead of `q=`. Both work, but the docs only show `q=`.

### Vehicle by ID

```text
GET /api/vehicles/:id
```

## Known gaps

- TODO: Add global Express error handling.
- TODO: Use a real EPA fuel economy data source.
- TODO: Decide whether electric vehicle MPGe belongs in MPG comparisons.
- TODO: Normalize aliases like Chevy/Chevrolet and VW/Volkswagen.
- Missing input validation for MPG filters.
- Unknown brand behavior is inconsistent across routes.
- Error response shapes are inconsistent.

## Testing

```bash
npm test
```

Tests are intentionally partial. They confirm a few happy paths but skip several edge cases.
