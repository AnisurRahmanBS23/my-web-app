import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/sleeve-types - List all sleeve types
export async function GET() {
  try {
    const sleeveTypes = await prisma.sleeveType.findMany({
      orderBy: {
        name: 'asc',
      },
    })

    return NextResponse.json(sleeveTypes)
  } catch (error) {
    console.error('Error fetching sleeve types:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
