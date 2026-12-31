import { AppError } from "../../config/error.ts";
import {
  checkAdminExists,
  insertAdmin,
  findAdminByEmail,
  findAdminById
} from "../../database/admin/admin.database.ts";
import type { UserModel } from "../../util/models/user.model.ts";
import {
  compareHashPassword,
  hashPassword,
} from "../../util/password.bcrypt.ts";
import { generat_token } from "../../util/token.generation.ts";

export const registerServices = async (
  name: string,
  email: string,
  password: string,
) => {
  let trimEmail = email.toLowerCase().trim();
  const adminIsExists = await checkAdminExists(trimEmail);
  if (adminIsExists) {
    throw new AppError("User already exist", 409);
  }
  const hash_password = await hashPassword(password);
  const insert = await insertAdmin(name, trimEmail, hash_password);
  if (insert.rowCount == null || insert.rowCount === 0) {
    throw new AppError("Unable to create a account", 500);
  }
  return "Successfully added the user";
};

export const loginServices = async (email: string, password: string) => {
  let trimEmail = email.toLowerCase().trim();
  const appError: AppError = new AppError(
    "No user found on this email or password",
    401,
  );
  const admin = await findAdminByEmail(trimEmail);
  if (!admin || !admin.userPasswordHash) {
    throw appError;
  }
  const isPasswordMatched = await compareHashPassword(
    admin.userPasswordHash,
    password,
  );
  if (!isPasswordMatched) {
    throw appError;
  }
  if (!admin.userIsActive) {
    throw new AppError("Your account is susspended. Contact the admin", 403);
  }
  const token = generat_token({ ...admin, userPasswordHash: undefined });
  return token;
};

export const fetchUserServices = async (userId: number): Promise<UserModel> => {
  const admin = await findAdminById(userId);
  if (!admin) {
    throw new AppError("No user found", 403);
  }
  if (!admin.userIsActive) {
    throw new AppError("Your account is susspended. Contact the admin", 403);
  }
  return admin;
};
