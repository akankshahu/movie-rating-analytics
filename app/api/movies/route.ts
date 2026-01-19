import { NextResponse } from 'next/server';
import { getDatabase, initializeDatabase, getMovieStats } from '@/lib/database';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    initializeDatabase();
    const db = getDatabase();
    
    const stats = getMovieStats();

    return NextResponse.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching movie stats:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch movie statistics',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
