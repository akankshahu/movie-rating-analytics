import { NextResponse } from 'next/server';
import { getDatabase, initializeDatabase, getAllRatings } from '@/lib/database';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    initializeDatabase();
    const db = getDatabase();
    
    const ratings = getAllRatings();

    return NextResponse.json({
      success: true,
      data: ratings
    });
  } catch (error) {
    console.error('Error fetching ratings:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch ratings',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
