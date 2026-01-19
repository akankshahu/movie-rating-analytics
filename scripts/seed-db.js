const Database = require('better-sqlite3');
const path = require('path');

function seedDatabase() {
  const dbPath = path.join(process.cwd(), 'movie_ratings.db');
  const db = new Database(dbPath);

  console.log('🌱 Seeding database...');

  // Clear existing data
  db.exec('DELETE FROM MovieRating');
  db.exec('DELETE FROM Users');
  db.exec('DELETE FROM Movies');

  // Insert sample data from LeetCode example
  const insertMovie = db.prepare('INSERT INTO Movies (movie_id, title) VALUES (?, ?)');
  const insertUser = db.prepare('INSERT INTO Users (user_id, name) VALUES (?, ?)');
  const insertRating = db.prepare('INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES (?, ?, ?, ?)');

  // Movies
  insertMovie.run(1, 'Avengers');
  insertMovie.run(2, 'Frozen 2');
  insertMovie.run(3, 'Joker');

  // Users
  insertUser.run(1, 'Daniel');
  insertUser.run(2, 'Monica');
  insertUser.run(3, 'Maria');
  insertUser.run(4, 'James');

  // MovieRatings (from LeetCode example)
  insertRating.run(1, 1, 3, '2020-01-12');
  insertRating.run(1, 2, 4, '2020-02-11');
  insertRating.run(1, 3, 2, '2020-02-12');
  insertRating.run(1, 4, 1, '2020-01-01');
  insertRating.run(2, 1, 5, '2020-02-17');
  insertRating.run(2, 2, 2, '2020-02-01');
  insertRating.run(2, 3, 2, '2020-03-01');
  insertRating.run(3, 1, 3, '2020-02-22');
  insertRating.run(3, 2, 4, '2020-02-25');

  console.log('✅ Database seeded successfully!');
  
  // Verify the data
  const userCount = db.prepare('SELECT COUNT(*) as count FROM Users').get();
  const movieCount = db.prepare('SELECT COUNT(*) as count FROM Movies').get();
  const ratingCount = db.prepare('SELECT COUNT(*) as count FROM MovieRating').get();

  console.log(`📊 Users: ${userCount.count}`);
  console.log(`📊 Movies: ${movieCount.count}`);
  console.log(`📊 Ratings: ${ratingCount.count}`);

  db.close();
}

seedDatabase();
