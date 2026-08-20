import {cookies} from 'next/headers'; import {jwtVerify,SignJWT} from 'jose';
const secret=new TextEncoder().encode(process.env.JWT_SECRET||'development-secret-change-me');
export async function signIn(email:string){return new SignJWT({email,role:'admin'}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(secret)}
export async function isAdmin(){try{const c=await cookies();const token=c.get('admin_session')?.value;if(!token)return false;await jwtVerify(token,secret);return true}catch{return false}}
