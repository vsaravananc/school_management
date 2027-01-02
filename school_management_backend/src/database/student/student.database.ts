import db from "../../config/db.ts";


export const findStudentByEmail = async (email: string) => {
    const student = await db.query('select 1 from tb_users where user_email = $1', [email]);
    return student && student.rowCount && student.rowCount > 0;
}

export const insertStudent = async (
    name: string,
    eamil: string,
    password: string
) => {
    const result = await db.query('insert into tb_users(user_name,user_email,user_password_hash,user_role) values($1,$2,$3,$4)', [name, eamil, password, 'student']);
    return result;
}

export const fetchListOfStuden = async (
    limit: number,
    offset: number,
    search: string
) => {
    const result = await db.query('select user_id , user_name , user_email , user_role , user_is_active ,created_at from tb_users where user_role = $1 and user_name ilike $2 order by user_id limit $3 offset $4', ['student', `%${search}%`, limit, offset]);
    return result;
}
