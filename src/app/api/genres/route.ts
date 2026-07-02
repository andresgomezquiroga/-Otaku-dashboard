import { pool } from "@/src/lib/db";

export async function GET(){
    try {
        const [data] = await pool.query('SELECT * FROM genres')
        return Response.json(data)
    } catch (error) {
        console.log(error)
    }
}