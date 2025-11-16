import jwt, { SignOptions} from 'jsonwebtoken';
import {StringValue} from "ms";
const SECRET = process.env.JWT_SECRET ?? " ";
const EXPIRES_IN:StringValue = process.env.JWT_EXPIRES_IN as StringValue ?? "1h";

if (!SECRET) {
  throw new Error('JWT_SECRET is not defined in environment variables');
}
export function signJwt(payload:object){
    const options:SignOptions={
        expiresIn: EXPIRES_IN,
    };
    return jwt.sign(payload, SECRET, options);
}

export function verifyJwt(token:string){
    return jwt.verify(token, SECRET) as object;
}