import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'places_database.db';

let databasePromise;

const initializeDatabase = async () => {
  const database = await SQLite.openDatabaseAsync(DATABASE_NAME);

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS visitedPlaces (
      id INTEGER PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      city TEXT,
      state TEXT,
      country TEXT,
      image TEXT,
      date TEXT NOT NULL,
      rating INTEGER,
      ratingDescription TEXT
    );

    CREATE TABLE IF NOT EXISTS placesToVisit (
      id INTEGER PRIMARY KEY NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      country TEXT NOT NULL,
      name TEXT NOT NULL,
      priority TEXT NOT NULL CHECK (priority IN ('alta', 'média', 'baixa')),
      image TEXT,
      notes TEXT
    );
  `);

  return database;
};

export const Database = {
  getConnection: () => {
    if (!databasePromise) {
      databasePromise = initializeDatabase().catch((error) => {
        databasePromise = undefined;
        throw error;
      });
    }

    return databasePromise;
  },
};

export default Database;
