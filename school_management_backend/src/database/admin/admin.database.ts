import db from "../../config/db.ts";
import type { QueryResult } from "pg";
import { UserModel } from "../../util/models/user.model.ts";

export const checkAdminExists = async (email: string): Promise<boolean> => {
  const admin = await db.query(
    "SELECT user_email from tb_users where user_email = $1 and user_role = $2",
    [email, "admin"],
  );
  return admin.rowCount != null && admin.rowCount > 0;
};

export const insertAdmin = async (
  name: string,
  email: string,
  hash_password: string,
): Promise<QueryResult<any>> => {
  const result = await db.query(
    "insert into tb_users(user_name,user_email,user_password_hash,user_role) values($1,$2,$3,$4)",
    [name, email, hash_password, "admin"],
  );
  return result;
};

export const findAdminByEmail = async (
  email: string,
): Promise<UserModel | null> => {
  const admin = await db.query(
    "select user_id , user_role , user_is_active ,user_password_hash from tb_users where user_email = $1 and user_role = $2",
    [email, "admin"],
  );
  if (!admin || !admin.rowCount || admin.rowCount < 1) return null;
  const { user_id, user_role, user_is_active, user_password_hash } =
    admin.rows[0];
  return new UserModel(
    user_id,
    user_role,
    user_is_active,
    null,
    user_password_hash,
    null,
    null,
  );
};

export const findAdminById = async (
  userId: number,
): Promise<UserModel | null> => {
  const admin = await db.query(
    "select user_id , user_name ,user_email,user_role,user_role,user_is_active,created_at from tb_users where user_id = $1",
    [userId],
  );
  if (!admin || !admin.rowCount || admin.rowCount < 1) return null;
  const { user_id, user_name, user_role, user_is_active, user_email, created_at } =
    admin.rows[0];
  return new UserModel(
    user_id,
    user_role,
    user_is_active,
    user_name,
    null,
    user_email,
    created_at,
  );
};
