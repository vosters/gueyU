import { NextResponse } from 'next/server'
import { getVocabulary } from '@/lib/data'

export async function GET() {
  const vocabulary = getVocabulary()
  return NextResponse.json(vocabulary)
}
