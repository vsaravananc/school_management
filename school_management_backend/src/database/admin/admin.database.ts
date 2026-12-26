import db from "../../config/db.ts"



export const findAdminByEmail = async (email: string): Promise<number | null> => {
    const admin = await db.query('SELECT user_email from tb_users where user_email = $1', [email]);
    return admin.rowCount;
}