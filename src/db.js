// src/db.js
import Dexie from 'dexie';

export const db = new Dexie('MentalWellnessDB');

// Define tables: 
// ++id is auto-incrementing primary key
// date is indexed for fast lookups
db.version(1).stores({
  moodLogs: '++id, date, score' 
});