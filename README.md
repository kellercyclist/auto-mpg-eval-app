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

### List or search vehicles

```text
GET /api/vehicles
GET /api/vehicles?q=civic
GET /api/vehicles?minMpg=20&maxMpg=40
```

### Vehicle by ID

```text
GET /api/vehicles/:id
```


## Testing

```bash
npm test
```

Tests are intentionally partial. They confirm a few happy paths but skip several edge cases.
