import { createClient } from '@sanity/client'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

export async function POST(req: Request) {
    try {
        const { title, totalPages, returnDate, currentPage, todaysPages } = await req.json()

        await client.create({
            _type: 'book',
            title,
            totalPages,
            returnDate,
            currentPage: currentPage || 0,
            todaysPages: todaysPages || 0,
        })
        revalidatePath('/')
        return NextResponse.json({ success: true })
    } catch(e) {
        console.error("API error: ", e)
        return NextResponse.json({ success: false }, { status: 500 })
    }
}

export async function PUT(req: Request) {
    try {
        const { _id, title, totalPages, returnDate, currentPage, todaysPages } = await req.json()

        await client.patch(_id).set({
            title,
            totalPages,
            returnDate,
            currentPage,
            todaysPages,
        }).commit();
        revalidatePath('/')
        return NextResponse.json({ success: true })
    } catch(e) {
        console.error("API error: ", e)
        return NextResponse.json({ success: false }, { status: 500 })
    }
}

export async function DELETE(req: Request) {
    try {
        const {_id } = await req.json()
        await client.delete(_id)
        revalidatePath('/')
        return NextResponse.json({ success: true })
    } catch(e) {
        console.error("API error: ", e)
        return NextResponse.json({ success: false }, { status: 500 })
    }
}