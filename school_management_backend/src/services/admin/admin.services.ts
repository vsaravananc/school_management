import { AppError } from "../../config/error.ts";
import {
    checkAdminExists,
    insertAdmin,
    findAdminByEmail
} from "../../database/admin/admin.database.ts"
import {
    compareHashPassword,
    hashPassword
} from "../../util/password.bcrypt.ts";


export const registerServices = async (
    name: string,
    email: string,
    password: string
) => {
    const adminIsExists = await checkAdminExists(email);
    if (adminIsExists) {
        throw new AppError("User already exist", 409)
    }
    const hash_password = await hashPassword(password);
    const insert = await insertAdmin(name, email, hash_password);
    if (insert.rowCount == null || insert.rowCount === 0) {
        throw new AppError("Unable to create a account", 500)
    }
    return "Successfully added the user";
}

export const loginServices = async (
    email: string,
    password: string
) => {
    const appError: AppError = new AppError('No user found on this email or password', 401);
    const admin = await findAdminByEmail(email);
    if (!admin) {
        throw appError;
    }
    const isPasswordMatched = await compareHashPassword(admin.userPasswordHash, password);
    if (!isPasswordMatched) {
        throw appError;
    }
    if (!admin.userIsActive) {
        throw new AppError("You'r account is susspended contact the admin", 403);
    }
    return { ...admin, userPasswordHash: undefined };
}
