-- ================================================
-- LeetCode Problem #1341: Movie Rating
-- SQL Solution with Detailed Explanation
-- ================================================

-- PROBLEM STATEMENT:
-- Write a SQL query to:
-- 1. Find the name of the user who has rated the greatest number of movies.
--    In case of a tie, return the lexicographically smaller user name.
-- 2. Find the movie name with the highest average rating in February 2020.
--    In case of a tie, return the lexicographically smaller movie name.

-- ================================================
-- COMPLETE SOLUTION
-- ================================================

-- Part 1: User who rated the most movies
(
  SELECT u.name AS results
  FROM MovieRating mr
  INNER JOIN Users u ON mr.user_id = u.user_id
  GROUP BY u.user_id, u.name
  ORDER BY COUNT(*) DESC, u.name ASC
  LIMIT 1
)

UNION ALL

-- Part 2: Movie with highest average rating in February 2020
(
  SELECT m.title AS results
  FROM MovieRating mr
  INNER JOIN Movies m ON mr.movie_id = m.movie_id
  WHERE strftime('%Y-%m', mr.created_at) = '2020-02'
  GROUP BY m.movie_id, m.title
  ORDER BY AVG(mr.rating) DESC, m.title ASC
  LIMIT 1
);

-- ================================================
-- DETAILED EXPLANATION
-- ================================================

-- PART 1 BREAKDOWN: Top User by Rating Count
-- ------------------------------------------
-- SELECT u.name AS results
--   - Select the user's name
--   - Alias as 'results' to match expected output format
--
-- FROM MovieRating mr
-- INNER JOIN Users u ON mr.user_id = u.user_id
--   - Join rating records with user information
--   - Only include users who have ratings
--
-- GROUP BY u.user_id, u.name
--   - Group ratings by each unique user
--   - Allows us to count ratings per user
--
-- ORDER BY COUNT(*) DESC, u.name ASC
--   - Primary sort: Most ratings first (DESC)
--   - Tiebreaker: Alphabetical order (ASC)
--   - This handles the lexicographic requirement
--
-- LIMIT 1
--   - Return only the top result

-- PART 2 BREAKDOWN: Top Movie in February 2020
-- -------------------------------------------
-- SELECT m.title AS results
--   - Select the movie title
--   - Alias as 'results' to match output format
--
-- FROM MovieRating mr
-- INNER JOIN Movies m ON mr.movie_id = m.movie_id
--   - Join ratings with movie information
--
-- WHERE strftime('%Y-%m', mr.created_at) = '2020-02'
--   - Filter to only February 2020 ratings
--   - Using strftime for date comparison
--
-- GROUP BY m.movie_id, m.title
--   - Group ratings by each movie
--   - Allows us to calculate average per movie
--
-- ORDER BY AVG(mr.rating) DESC, m.title ASC
--   - Primary sort: Highest average rating first
--   - Tiebreaker: Alphabetical order
--   - Handles lexicographic requirement
--
-- LIMIT 1
--   - Return only the top result

-- UNION ALL EXPLANATION:
-- ---------------------
-- Combines both query results into a single result set
-- UNION ALL is used instead of UNION because:
-- - We don't need to remove duplicates
-- - It's more efficient (no duplicate checking overhead)
-- - Results will have different types (user name vs movie title)

-- ================================================
-- KEY SQL CONCEPTS DEMONSTRATED
-- ================================================

-- 1. AGGREGATION:
--    - COUNT(*) to count ratings
--    - AVG() to calculate average ratings

-- 2. JOINS:
--    - INNER JOIN to combine related tables
--    - Matching foreign keys (user_id, movie_id)

-- 3. GROUPING:
--    - GROUP BY to aggregate data per user/movie

-- 4. ORDERING:
--    - Multiple ORDER BY criteria
--    - DESC for descending (highest first)
--    - ASC for ascending (alphabetical)

-- 5. LIMITING:
--    - LIMIT 1 to get only the top result

-- 6. DATE FILTERING:
--    - strftime() for date string manipulation
--    - Filtering by year-month pattern

-- 7. SET OPERATIONS:
--    - UNION ALL to combine query results

-- ================================================
-- PERFORMANCE OPTIMIZATIONS
-- ================================================

-- The following indexes improve query performance:

CREATE INDEX IF NOT EXISTS idx_movie_rating_user_id 
ON MovieRating(user_id);
-- Speeds up: User joins and grouping

CREATE INDEX IF NOT EXISTS idx_movie_rating_movie_id 
ON MovieRating(movie_id);
-- Speeds up: Movie joins and grouping

CREATE INDEX IF NOT EXISTS idx_movie_rating_created_at 
ON MovieRating(created_at);
-- Speeds up: Date filtering in WHERE clause

-- ================================================
-- EXAMPLE DATA AND EXPECTED OUTPUT
-- ================================================

-- Input Tables:
-- 
-- Movies:
-- movie_id | title
-- ---------+---------
-- 1        | Avengers
-- 2        | Frozen 2
-- 3        | Joker
--
-- Users:
-- user_id | name
-- --------+--------
-- 1       | Daniel
-- 2       | Monica
-- 3       | Maria
-- 4       | James
--
-- MovieRating:
-- movie_id | user_id | rating | created_at
-- ---------+---------+--------+------------
-- 1        | 1       | 3      | 2020-01-12
-- 1        | 2       | 4      | 2020-02-11
-- 1        | 3       | 2      | 2020-02-12
-- 1        | 4       | 1      | 2020-01-01
-- 2        | 1       | 5      | 2020-02-17
-- 2        | 2       | 2      | 2020-02-01
-- 2        | 3       | 2      | 2020-03-01
-- 3        | 1       | 3      | 2020-02-22
-- 3        | 2       | 4      | 2020-02-25

-- Expected Output:
-- results
-- ---------
-- Daniel
-- Frozen 2

-- Explanation:
-- - Daniel and Monica both rated 3 movies
-- - "Daniel" comes before "Monica" lexicographically
-- - In Feb 2020, Frozen 2 average: (5+2)/2 = 3.5
-- - In Feb 2020, Joker average: (3+4)/2 = 3.5
-- - "Frozen 2" comes before "Joker" lexicographically

-- ================================================
-- COMMON PITFALLS TO AVOID
-- ================================================

-- ❌ WRONG: Using UNION instead of UNION ALL
-- UNION removes duplicates (slower and unnecessary)

-- ❌ WRONG: Forgetting lexicographic tie-breaker
-- ORDER BY COUNT(*) DESC  -- Missing name ordering!

-- ❌ WRONG: Not filtering by February 2020
-- WHERE YEAR(created_at) = 2020  -- Missing month filter!

-- ❌ WRONG: Incorrect date format
-- WHERE created_at LIKE '2020-02%'  -- String comparison (less efficient)

-- ✅ CORRECT: Our solution handles all edge cases
-- ================================================
