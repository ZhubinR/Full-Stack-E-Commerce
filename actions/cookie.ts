'use server';

import { cookies } from 'next/headers';

export async function getCookieByKey(name: string): Promise<string | undefined> {
  return (await cookies()).get(name)?.value;
}

export async function getAllCookies() {
  return (await cookies()).getAll();
}

interface IKeyAndValue {
  key: string;
  value: string;
  expireTime?: number;
}
export async function setCookieByKeyAndValue({
  key,
  value,
  expireTime,
}: IKeyAndValue): Promise<void> {
  // (await cookies()).set(key, value);
  (await cookies()).set({
    name: key,
    value: value,
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: expireTime || 24 * 60 * 60, // 1 day
  });
}

export async function deleteCookieByKey(key: string): Promise<void> {
  (await cookies()).delete(key);
}
