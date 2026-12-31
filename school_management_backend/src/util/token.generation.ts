import Jwt from "jsonwebtoken";
import { readFileSync } from "node:fs";
import { configuration } from "../config/config.ts";

const private_key = readFileSync(configuration.privat_key, "utf-8");
const public_key = readFileSync(configuration.public_key, "utf-8");

export const generat_token = (payload: object) => {
  const access_token = Jwt.sign(
    { ...payload, token_type: "access_token" },
    private_key,
    {
      algorithm: "RS256",
      expiresIn: "15m",
    },
  );
  const refresh_token = Jwt.sign(
    {
      ...payload,
      token_type: "refresh_token",
    },
    private_key,
    { algorithm: "RS256", expiresIn: "7d" },
  );
  return {
    access_token,
    refresh_token,
  };
};

export const verify_token = (token: string): null | Jwt.JwtPayload => {
  const playload = Jwt.verify(token, public_key, { algorithms: ["RS256"] });
  if (typeof playload === "string") return null;
  return playload;
};
