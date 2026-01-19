import { NextResponse } from 'next/server';
import { getDatabase, initializeDatabase, getUserStats } from '@/lib/database';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    initializeDatabase();
    const db = getDatabase();
    
    const stats = getUserStats();

    return NextResponse.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching user stats:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch user statistics',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
