import { AppError } from "../../config/error.ts";
import { findAdminByEmail, insertAdmin } from "../../database/admin/admin.database.ts"
import { hashPassword } from "../../util/password.bcrypt.ts";


export const registerServices = async (
    name: string,
    email: string,
    password: string
) => {
    const haveAdmin = await findAdminByEmail(email);
    if (haveAdmin != null && haveAdmin > 0) {
        throw new AppError("User already exist", 409)
    }
    const hash_password = await hashPassword(password);
    const insert = await insertAdmin(name, email, hash_password);
    if (insert.rowCount == null || insert.rowCount < 0) {
        throw new AppError("Unable to create a account", 500)
    }
    return "Successfully added the user";
}

