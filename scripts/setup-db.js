const Database = require('better-sqlite3');
const path = require('path');

function initializeDatabase() {
  const dbPath = path.join(process.cwd(), 'movie_ratings.db');
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');

  console.log('📦 Creating database tables...');

  // Create Movies table
  db.exec(`
    CREATE TABLE IF NOT EXISTS Movies (
      movie_id INTEGER PRIMARY KEY,
      title VARCHAR(255) NOT NULL UNIQUE
    )
  `);

  // Create Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS Users (
      user_id INTEGER PRIMARY KEY,
      name VARCHAR(255) NOT NULL UNIQUE
    )
  `);

  // Create MovieRating table
  db.exec(`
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
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_movie_rating_user_id ON MovieRating(user_id);
    CREATE INDEX IF NOT EXISTS idx_movie_rating_created_at ON MovieRating(created_at);
    CREATE INDEX IF NOT EXISTS idx_movie_rating_movie_id ON MovieRating(movie_id);
  `);

  console.log('✅ Database tables created successfully!');
  db.close();
}

initializeDatabase();
