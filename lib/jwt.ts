'use server';

import { getCookieByKey } from '@/actions/cookie';
import * as jose from 'jose';
import { jwtDecode } from 'jwt-decode';

interface IProps {
  isAdmin: boolean;
  userId: string;
  mobile: string;
  role: 'ADMIN' | 'USER';
}

export const onCreateJWT = async ({ isAdmin, userId, role, mobile }: IProps) => {
  // Create JWT Token
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  if (!secret) throw new Error('JWT_SECRET is not defined');

  const alg = 'HS256';

  // Include additional information in the payload
  const payload = {
    userId,
    isAdmin,
    role,
    mobile,
  };

  const jwt = await new jose.SignJWT(payload)
    .setProtectedHeader({ alg })
    .setExpirationTime('240h')
    .sign(secret);

  return jwt;
};

export type IDecodedToken = {
  userId: string;
  mobile: string;
  isAdmin: boolean;
  role: 'ADMIN' | 'USER';
  exp: number;
};

export const JwtDecodedValue = async () => {
  const tokenValue = await getCookieByKey('token');

  if (!tokenValue) return null;

  const decoded: IDecodedToken = jwtDecode(tokenValue);

  return decoded;
};
