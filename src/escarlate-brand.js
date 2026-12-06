import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {verify} from 'node:crypto';
const key="-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEAOuoQ1rjtMNOsxNtnE/TjP0Kh9aAAHceqh2hDtViQk/M=\n-----END PUBLIC KEY-----\n";
const token='eyJuYW1lIjoiQWthdHN1a2ktTUQiLCJpZCI6ImFrYXRzdWtpLW1kIn0=', signature='oJU9Y9zKgjlU1o1YSCLVFhPUzDTO7QX9OW4bHH0pj4YkabsQUZ3s3rA8a5ngk6T4CjioXcrcKQTjMyWpJRrMBA==';
export function loadConfig(root){
 const bytes=Buffer.from(token,'base64');
 if(!verify(null,bytes,key,Buffer.from(signature,'base64')))throw Error('Identidade do bot inválida.');
 const brand=JSON.parse(bytes.toString('utf8'));
 const config=JSON.parse(readFileSync(resolve(root,'config.json'),'utf8'));
 return {...config,...brand,version:'19.0.0'};
}
