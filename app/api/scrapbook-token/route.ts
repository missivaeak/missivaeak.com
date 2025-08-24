import { JWT_SECRET } from '@/scrapbook/envVars';
import jwt from 'jsonwebtoken';

export async function GET() {
  const token = jwt.sign({ access: "granted" }, JWT_SECRET)

  return Response.json({ token })
}
