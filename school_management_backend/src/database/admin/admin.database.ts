import db from "../../config/db.ts"
import type { QueryResult } from 'pg'


export const findAdminByEmail = async (email: string): Promise<number | null> => {
    const admin = await db.query('SELECT user_email from tb_users where user_email = $1 and user_role = $2', [email, 'admin']);
    return admin.rowCount;
}

export const insertAdmin = async (name: string, email: string, hash_password: string): Promise<QueryResult<any>> => {
    const result = await db.query('insert into tb_users(user_name,user_email,user_password_hash,user_role) values($1,$2,$3,$4)', [name, email, hash_password, 'admin']);
    return result;
}