# 🎬 Movie Rating Analytics

A full-stack implementation of **LeetCode Problem #1341 (Movie Rating)** built with modern web technologies. This project demonstrates production-ready software engineering practices, SQL optimization, and AI-assisted development workflows.

## 🚀 Live Demo Features

- **Interactive Dashboard**: Real-time analytics with beautiful UI
- **SQL Solution**: Optimized queries solving both parts of the LeetCode problem
- **Full-Stack Architecture**: Next.js 14 with TypeScript and SQLite
- **Responsive Design**: Tailwind CSS with dark mode support

## 📋 Problem Statement

Write a SQL solution to:
1. Find the user who has rated the greatest number of movies (lexicographically smaller name in case of tie)
2. Find the movie with the highest average rating in February 2020 (lexicographically smaller title in case of tie)

## ✅ Solution Approach

### SQL Query Implementation

```sql
-- Part 1: Top User by Rating Count
SELECT u.name as results
FROM MovieRating mr
INNER JOIN Users u ON mr.user_id = u.user_id
GROUP BY u.user_id, u.name
ORDER BY COUNT(*) DESC, u.name ASC
LIMIT 1

UNION ALL

-- Part 2: Top Movie by Average Rating in February 2020
SELECT m.title as results
FROM MovieRating mr
INNER JOIN Movies m ON mr.movie_id = m.movie_id
WHERE strftime('%Y-%m', mr.created_at) = '2020-02'
GROUP BY m.movie_id, m.title
ORDER BY AVG(mr.rating) DESC, m.title ASC
LIMIT 1
```

### Key Optimizations

1. **Indexes**: Created on `user_id`, `movie_id`, and `created_at` for fast lookups
2. **UNION ALL**: More efficient than UNION (no duplicate removal needed)
3. **Lexicographic Sorting**: Built into ORDER BY clauses
4. **Date Filtering**: Using `strftime` for efficient date comparison

## 🏗️ Architecture

```
┌─────────────────┐
│   Next.js App   │
│   (React UI)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   API Routes    │
│  (TypeScript)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  SQLite DB      │
│  (Better-SQLite)│
└─────────────────┘
```

## 🛠️ Tech Stack

- **Frontend**: React 18, Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with custom animations
- **Database**: SQLite with better-sqlite3
- **Icons**: Lucide React
- **Dev Tools**: ESLint, PostCSS, Autoprefixer

## 📦 Installation

```bash
# Install dependencies
npm install

# Setup database
npm run db:setup

# Seed with LeetCode example data
npm run db:seed

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 🎯 Project Structure

```
movie-rating-analytics/
├── app/
│   ├── api/
│   │   ├── results/route.ts    # Main LeetCode solution
│   │   ├── users/route.ts      # User statistics
│   │   ├── movies/route.ts     # Movie statistics
│   │   └── ratings/route.ts    # All ratings
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   └── MovieRatingDashboard.tsx # Main UI component
├── lib/
│   ├── database.ts             # Database logic & SQL queries
│   └── utils.ts                # Utility functions
├── scripts/
│   ├── setup-db.js             # Database initialization
│   └── seed-db.js              # Seed data script
└── public/                     # Static assets
```

## 📊 Database Schema

### Movies Table
```sql
CREATE TABLE Movies (
  movie_id INTEGER PRIMARY KEY,
  title VARCHAR(255) NOT NULL UNIQUE
);
```

### Users Table
```sql
CREATE TABLE Users (
  user_id INTEGER PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE
);
```

### MovieRating Table
```sql
CREATE TABLE MovieRating (
  movie_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  rating INTEGER NOT NULL,
  created_at DATE NOT NULL,
  PRIMARY KEY (movie_id, user_id),
  FOREIGN KEY (movie_id) REFERENCES Movies(movie_id),
  FOREIGN KEY (user_id) REFERENCES Users(user_id)
);
```

## 🎨 Features

### Dashboard Components

1. **LeetCode Solution Display**: Highlighted results showing top user and top movie
2. **User Statistics**: Rankings by total ratings and average scores
3. **Movie Statistics**: Overall and February 2020 averages
4. **Ratings Table**: Complete history with date highlighting

### UI/UX Highlights

- 🌗 Dark mode support
- ✨ Smooth animations
- 📱 Fully responsive design
- 🎯 Accessibility-focused
- ⚡ Fast page loads

## 🔧 Development Scripts

```bash
npm run dev       # Start dev server (localhost:3000)
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
npm run db:setup  # Initialize database tables
npm run db:seed   # Populate with sample data
```

## 🎓 Learning Outcomes

This project demonstrates:

1. **SQL Proficiency**: Complex queries with aggregations, joins, and filtering
2. **Full-Stack Development**: End-to-end implementation from database to UI
3. **TypeScript**: Type-safe APIs and components
4. **Modern React**: Hooks, async data fetching, and state management
5. **AI-Assisted Coding**: Built with Cursor/Copilot best practices
6. **Production Patterns**: Error handling, loading states, responsive design

## 🚀 AI-Assisted Development

This project showcases modern development workflows:

- **Vercel v0-ready**: Clean component structure for rapid UI generation
- **Tailwind-first**: Utility classes perfect for AI code generation
- **TypeScript**: Self-documenting code with full IntelliSense
- **Modular Architecture**: Easy to extend and modify

## 📈 Performance Optimizations

- SQLite with WAL mode for concurrent reads
- Indexed database columns for fast queries
- Next.js API routes with dynamic rendering
- Optimized React renders with proper key props
- CSS animations using GPU acceleration

## 🧪 Testing the Solution

The seed data matches the LeetCode example:

**Expected Output:**
```
Daniel    # Most ratings (3 movies)
Frozen 2  # Highest Feb 2020 avg (3.5)
```

**Verify:**
- Daniel rated: Avengers, Frozen 2, Joker (3 total)
- Monica rated: Avengers, Frozen 2, Joker (3 total, but "Monica" > "Daniel")
- Frozen 2 Feb avg: (5+2)/2 = 3.5 ⭐
- Joker Feb avg: (3+4)/2 = 3.5 ⭐ (but "Joker" > "Frozen 2")

## 🎯 Why This Project Stands Out

1. **Beyond LeetCode**: Transforms a SQL problem into a full application
2. **Production-Ready**: Follows industry best practices and patterns
3. **Visual Appeal**: Beautiful UI that showcases the solution
4. **Extensible**: Easy to add new features (more analytics, user input, etc.)
5. **Portfolio-Worthy**: Demonstrates multiple technical skills

## 🤝 Contributing

This is a learning project, but suggestions are welcome! Feel free to:

- Report bugs
- Suggest features
- Improve documentation
- Optimize SQL queries

## 📝 License

MIT License - Feel free to use this for learning and portfolio purposes.

## 🙋‍♂️ About

Created as a demonstration of:
- SQL problem-solving skills
- Full-stack development capabilities
- Modern web development practices
- AI-assisted coding workflows

Perfect for technical interviews and portfolio showcases!

---

**Built with 💙 using Next.js, TypeScript, and Tailwind CSS**

*LeetCode Problem #1341 - Movie Rating - Solved with style!*
