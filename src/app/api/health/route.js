import { NextResponse } from 'next/server';
import { sql } from '@/lib/database';

export async function GET() {
  try {
    await sql`SELECT 1`;
    return NextResponse.json({ 
      status: 'success', 
      message: 'Conectado ao banco de dados com sucesso.' 
    });
  } catch (error) {
    console.error('Database connection error:', error);
    return NextResponse.json({ 
      status: 'error', 
      message: 'Falha ao conectar ao banco de dados.' 
    }, { status: 500 });
  }
}
