import { NextResponse } from 'next/server';

// GET /api/books - List all books
export async function GET() {
  try {
    // Replace with your actual database call
    const books = await db.query('SELECT * FROM books');
    return NextResponse.json(books.rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/books - Add a new book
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

    // Insert into database
    const result = await db.query(
      'INSERT INTO books (title, total_pages, due_date) VALUES ($1, $2, $3, $4) RETURNING *',
      [data.title, data.author, data.total_pages, data.isbn]
    );

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}