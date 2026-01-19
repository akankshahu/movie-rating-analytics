import Database from 'better-sqlite3';
import path from 'path';

let db: Database.Database | null = null;

export function getDatabase() {
  if (!db) {
    const dbPath = path.join(process.cwd(), 'movie_ratings.db');
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
  }
  return db;
}

export function initializeDatabase() {
  const database = getDatabase();

  // Create Movies table
  database.exec(`
    CREATE TABLE IF NOT EXISTS Movies (
      movie_id INTEGER PRIMARY KEY,
      title VARCHAR(255) NOT NULL UNIQUE
    )
  `);

  // Create Users table
  database.exec(`
    CREATE TABLE IF NOT EXISTS Users (
      user_id INTEGER PRIMARY KEY,
      name VARCHAR(255) NOT NULL UNIQUE
    )
  `);

  // Create MovieRating table
  database.exec(`
    CREATE TABLE IF NOT EXISTS MovieRating (
      movie_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      rating INTEGER NOT NULL,
      created_at DATE NOT NULL,
      PRIMARY KEY (movie_id, user_id),
      FOREIGN KEY (movie_id) REFERENCES Movies(movie_id),
      FOREIGN KEY (user_id) REFERENCES Users(user_id)
    )
  `);

  // Create indexes for performance
  database.exec(`
    CREATE INDEX IF NOT EXISTS idx_movie_rating_user_id ON MovieRating(user_id);
    CREATE INDEX IF NOT EXISTS idx_movie_rating_created_at ON MovieRating(created_at);
    CREATE INDEX IF NOT EXISTS idx_movie_rating_movie_id ON MovieRating(movie_id);
  `);

  return database;
}

export function seedDatabase() {
  const database = getDatabase();

  // Clear existing data
  database.exec('DELETE FROM MovieRating');
  database.exec('DELETE FROM Users');
  database.exec('DELETE FROM Movies');

  // Insert sample data from LeetCode example
  const insertMovie = database.prepare('INSERT INTO Movies (movie_id, title) VALUES (?, ?)');
  const insertUser = database.prepare('INSERT INTO Users (user_id, name) VALUES (?, ?)');
  const insertRating = database.prepare('INSERT INTO MovieRating (movie_id, user_id, rating, created_at) VALUES (?, ?, ?, ?)');

  // Movies
  insertMovie.run(1, 'Avengers');
  insertMovie.run(2, 'Frozen 2');
  insertMovie.run(3, 'Joker');

  // Users
  insertUser.run(1, 'Daniel');
  insertUser.run(2, 'Monica');
  insertUser.run(3, 'Maria');
  insertUser.run(4, 'James');

  // MovieRatings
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
}

export interface MovieRatingResult {
  results: string;
}

export function getTopUserAndMovie(): MovieRatingResult[] {
  const database = getDatabase();

  // Part 1: User who rated the most movies
  const topUserQuery = `
    SELECT u.name as results
    FROM MovieRating mr
    INNER JOIN Users u ON mr.user_id = u.user_id
    GROUP BY u.user_id, u.name
    ORDER BY COUNT(*) DESC, u.name ASC
    LIMIT 1
  `;

  // Part 2: Movie with highest average rating in February 2020
  const topMovieQuery = `
    SELECT m.title as results
    FROM MovieRating mr
    INNER JOIN Movies m ON mr.movie_id = m.movie_id
    WHERE strftime('%Y-%m', mr.created_at) = '2020-02'
    GROUP BY m.movie_id, m.title
    ORDER BY AVG(mr.rating) DESC, m.title ASC
    LIMIT 1
  `;

  // Combine both queries with UNION ALL
  const combinedQuery = `
    ${topUserQuery}
    UNION ALL
    ${topMovieQuery}
  `;

  const results = database.prepare(combinedQuery).all() as MovieRatingResult[];
  return results;
}

export interface UserStats {
  user_id: number;
  name: string;
  total_ratings: number;
  avg_rating: number;
}

export function getUserStats(): UserStats[] {
  const database = getDatabase();
  
  const query = `
    SELECT 
      u.user_id,
      u.name,
      COUNT(*) as total_ratings,
      ROUND(AVG(mr.rating), 2) as avg_rating
    FROM Users u
    INNER JOIN MovieRating mr ON u.user_id = mr.user_id
    GROUP BY u.user_id, u.name
    ORDER BY total_ratings DESC, u.name ASC
  `;

  return database.prepare(query).all() as UserStats[];
}

export interface MovieStats {
  movie_id: number;
  title: string;
  total_ratings: number;
  avg_rating: number;
  feb_2020_avg: number | null;
}

export function getMovieStats(): MovieStats[] {
  const database = getDatabase();
  
  const query = `
    SELECT 
      m.movie_id,
      m.title,
      COUNT(*) as total_ratings,
      ROUND(AVG(mr.rating), 2) as avg_rating,
      ROUND(AVG(CASE 
        WHEN strftime('%Y-%m', mr.created_at) = '2020-02' 
        THEN mr.rating 
      END), 2) as feb_2020_avg
    FROM Movies m
    INNER JOIN MovieRating mr ON m.movie_id = mr.movie_id
    GROUP BY m.movie_id, m.title
    ORDER BY avg_rating DESC, m.title ASC
  `;

  return database.prepare(query).all() as MovieStats[];
}

export interface RatingDetail {
  user_name: string;
  movie_title: string;
  rating: number;
  created_at: string;
}

export function getAllRatings(): RatingDetail[] {
  const database = getDatabase();
  
  const query = `
    SELECT 
      u.name as user_name,
      m.title as movie_title,
      mr.rating,
      mr.created_at
    FROM MovieRating mr
    INNER JOIN Users u ON mr.user_id = u.user_id
    INNER JOIN Movies m ON mr.movie_id = m.movie_id
    ORDER BY mr.created_at DESC
  `;

  return database.prepare(query).all() as RatingDetail[];
}
