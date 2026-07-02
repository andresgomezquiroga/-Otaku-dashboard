import { pool } from "@/src/lib/db"

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const body = await request.json()
        const [data] = await pool.query('UPDATE anime SET title = ?, image = ?, rating = ?, episodes = ?, status = ? WHERE id = ?', [body.title, body.image, body.rating, body.episodes, body.status, id])
        return Response.json(data)
    } catch (error) {
        console.log(error)
    }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const [data] = await pool.query('DELETE FROM anime WHERE id = ?', [id])
        return Response.json(data)
    } catch (error) {
        console.error(error)
    }
}