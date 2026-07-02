import { pool } from "@/src/lib/db";

export async function GET(){
    try {
        const [data] = await pool.query('SELECT * FROM anime')
        return Response.json(data) 
    } catch (error) {
        console.log(error)
    }
}

export async function POST(request: Request){
    try {
        const body = await request.json()
        const [data] = await pool.query('INSERT INTO anime (title, image, rating, episodes, status) VALUES (?, ?, ?, ?, ?)', [body.title, body.image, body.rating, body.episodes, body.status])
        return Response.json(data)
    } catch (error) {
        console.log(error)
    }
}