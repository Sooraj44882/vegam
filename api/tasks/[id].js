/* global process */
import { neon } from "@neondatabase/serverless";

export default async function handler(req, res) {
  const sql = neon(process.env.DATABASE_URL);
  const { id } = req.query;

  if (req.method === "PATCH") {
    const [updated] = await sql`
      UPDATE tasks SET completed = true WHERE id = ${id} RETURNING *
    `;
    if (!updated) return res.status(404).json({ error: "Task not found" });
    return res.status(200).json(updated);
  }

  if (req.method === "DELETE") {
    const [deleted] = await sql`
      DELETE FROM tasks WHERE id = ${id} RETURNING *
    `;
    if (!deleted) return res.status(404).json({ error: "Task not found" });
    return res.status(200).json({ deleted: true });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
