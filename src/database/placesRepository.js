import { Database } from './database.js';

const getDatabase = () => Database.getConnection();

export const getAllVisitedPlaces = async () => {
  const database = await getDatabase();
  return database.getAllAsync('SELECT * FROM visitedPlaces');
};

export const getVisitedPlaceById = async (id) => {
  const database = await getDatabase();
  return database.getFirstAsync('SELECT * FROM visitedPlaces WHERE id = ?', id);
};

export const insertVisitedPlace = async (place) => {
  const database = await getDatabase();
  return database.runAsync(
    `INSERT INTO visitedPlaces
      (name, city, state, country, image, date, rating, ratingDescription)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      place.name,
      place.city,
      place.state,
      place.country,
      place.image,
      place.date,
      place.rating,
      place.ratingDescription,
    ]
  );
};

export const updateVisitedPlace = async (id, place) => {
  const database = await getDatabase();
  return database.runAsync(
    `UPDATE visitedPlaces
      SET name = ?, city = ?, state = ?, country = ?, image = ?,
        date = ?, rating = ?, ratingDescription = ?
      WHERE id = ?`,
    [
      place.name,
      place.city,
      place.state,
      place.country,
      place.image,
      place.date,
      place.rating,
      place.ratingDescription,
      id,
    ]
  );
};

export const deleteVisitedPlace = async (id) => {
  const database = await getDatabase();
  return database.runAsync('DELETE FROM visitedPlaces WHERE id = ?', id);
};

export const getAllPlacesToVisit = async () => {
  const database = await getDatabase();
  return database.getAllAsync('SELECT * FROM placesToVisit');
};

export const getPlaceToVisitById = async (id) => {
  const database = await getDatabase();
  return database.getFirstAsync('SELECT * FROM placesToVisit WHERE id = ?', id);
};

export const insertPlaceToVisit = async (place) => {
  const database = await getDatabase();
  return database.runAsync(
    `INSERT INTO placesToVisit
      (city, state, country, name, priority, image, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      place.city,
      place.state,
      place.country,
      place.name,
      place.priority,
      place.image,
      place.notes,
    ]
  );
};

export const updatePlaceToVisit = async (id, place) => {
  const database = await getDatabase();
  return database.runAsync(
    `UPDATE placesToVisit
      SET city = ?, state = ?, country = ?, name = ?, priority = ?,
        image = ?, notes = ?
      WHERE id = ?`,
    [
      place.city,
      place.state,
      place.country,
      place.name,
      place.priority,
      place.image,
      place.notes,
      id,
    ]
  );
};

export const deletePlaceToVisit = async (id) => {
  const database = await getDatabase();
  return database.runAsync('DELETE FROM placesToVisit WHERE id = ?', id);
};

export const getAllPlaces = getAllVisitedPlaces;
export const getPlaceById = getVisitedPlaceById;
export const insertPlace = insertVisitedPlace;
