import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const data = await request.json();
    
    // Validate required fields
    if (!data.title) {
      return NextResponse.json(
        { error: 'Title required' }, 
        { status: 400 }
      );
    }

    const result = await db.query(
      'INSERT INTO books (title, total_pages, due_date) VALUES ($1, $2, $3, $4) RETURNING *',
      [data.title, data.total_pages, data.due_date, data.current_page]
    );

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}