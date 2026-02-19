import { NextRequest, NextResponse } from 'next/server';
import { readAloud } from '@/ai/flows/natural-article-read-aloud';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const result = await readAloud({ text });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('TTS Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate speech audio.' },
      { status: 500 }
    );
  }
}
