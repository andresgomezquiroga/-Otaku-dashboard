import { pool } from "@/src/lib/db";

export async function GET(){
    try {
        const [data] = await pool.query("SELECT w.id, w.status, w.episodes_seen, a.title, a.rating, a.image FROM watchlist as w INNER JOIN anime as a ON w.anime_id = a.id")
        return Response.json(data)
    } catch (error) {
        console.log(error)
    }
}