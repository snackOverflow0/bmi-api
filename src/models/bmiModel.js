import { pool } from "../config/db.js"

export const saveBMI = async (height, weigth, bmi, category) => {
  const result = await pool.query(
    "INSERT INTO bmi_records (height, weight, bmi, category) VALUES ($1, $2, $3, $4) RETURNING *",
    [height, weigth, bmi, category]
  )
  return result.rows[0]
}

export const getAllBMI = async () => {
  const result = await pool.query(
    "SELECT * FROM bmi_records ORDER BY id DESC"
  )
}