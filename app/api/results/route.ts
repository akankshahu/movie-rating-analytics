import { NextResponse } from 'next/server';
import { getDatabase, initializeDatabase, seedDatabase, getTopUserAndMovie } from '@/lib/database';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Ensure database is initialized
    initializeDatabase();
    
    // Check if database has data, if not, seed it
    const db = getDatabase();
    const count = db.prepare('SELECT COUNT(*) as count FROM Movies').get() as { count: number };
    
    if (count.count === 0) {
      seedDatabase();
    }

    const results = getTopUserAndMovie();

    return NextResponse.json({
      success: true,
      data: results,
      explanation: {
        topUser: results[0]?.results || null,
        topMovie: results[1]?.results || null,
        description: 'Top user by ratings count and top movie by average rating in February 2020'
      }
    });
  } catch (error) {
    console.error('Error fetching results:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch results',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
