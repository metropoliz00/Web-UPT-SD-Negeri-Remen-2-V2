import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handleDownloadProxy } from '../src/server/download-logic';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  return handleDownloadProxy(req, res);
}
