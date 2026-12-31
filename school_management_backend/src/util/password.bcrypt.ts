import hash from "bcrypt";
import { configuration } from "../config/config.ts";

export const hashPassword = async (password: string): Promise<string> => {
  return await hash.hash(password, Number(configuration.hash_count));
};

export const compareHashPassword = async (
  hashPassword: string,
  password: string,
): Promise<boolean> => {
  return await hash.compare(password, hashPassword);
};
