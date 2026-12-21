import { pool } from "../../db/index.js";
import bcrypt from "bcryptjs";
const createUserIntoDb = async (payload: any) => {
  const { name, email, password, role, age } = payload;
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const result = await pool.query(
    `INSERT INTO users(name, email, password, role, age)
   VALUES($1, $2, $3, $4, $5)
   RETURNING name, email, age;`,
    [name, email, hash, role, age]
  );
  console.log(result);
  delete result.rows[0].password;
  return result;

}
const getAllUsersDb = async () => {
  const result = await pool.query(`
      SELECT * FROM users;
        `);
  return result;
}
const getSingleUserDb = async (payload: any) => {
  const { id } = payload;//** destructing the id from url  */
  const result = await pool.query(`
      SELECT * FROM users WHERE id=$1;
      `, [id]);//**$ what it means ?  */
  return result
}
const putUsersIntoDb = async (payload: any) => {
  const { id } = payload.params;
  console.log(id);
  const { name, password, age, is_active } = payload.body;
  const result = await pool.query(`
      UPDATE users SET 
      name=COALESCE($1,name),
      password=COALESCE($2,password),
      age=COALESCE($3,AGE),
      is_active=COALESCE($4,is_active),
      updated_at=NOW()
      WHERE id=$5 RETURNING *
      `, [name ?? null, password ?? null, age ?? null, is_active ?? null, id]);
  console.log(result);
  return result;
}
const deleteUser = async (payload: any) => {
  const { id } = payload.params;
  console.log(id);
  const result = await pool.query(
    `DELETE FROM users 
      WHERE id=$1`, [id]
  );
  console.log(result);
  return result;
}
export const userService = {
  createUserIntoDb, getAllUsersDb, getSingleUserDb, putUsersIntoDb, deleteUser
}