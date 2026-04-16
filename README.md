# Mongoose CP

A simple Node.js project to practice MongoDB and Mongoose CRUD operations.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file at the project root with your MongoDB Atlas URI:

```env
MONGO_URI='your_mongodb_atlas_uri'
```

3. Start the app:

```bash
npm start
```

or for the dev script:

```bash
npm run dev
```

## Project Files

- `server.js` - connects to MongoDB and exports Mongoose CRUD helper functions.
- `.env` - private file for `MONGO_URI`.
- `package.json` - project metadata and scripts.
- `.gitignore` - ignores `node_modules/` and `.env`.

## Features

The project demonstrates:

- Mongoose connection with `useNewUrlParser` and `useUnifiedTopology`
- Schema definition with required fields and array types
- Creating and saving a single document
- Creating multiple documents with `Model.create()`
- Finding documents with `find()`, `findOne()`, and `findById()`
- Updating documents with `findById()`, `save()`, and `findOneAndUpdate()`
- Removing documents with `findByIdAndRemove()` and `remove()`
- Chaining query helpers with `sort()`, `limit()`, `select()`, and `exec()`

## Notes

- Keep your MongoDB URI private in `.env`.
- If you want to test the exported functions, you can import them from `server.js` in another file or add a small script.
