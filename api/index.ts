import type { IncomingMessage, ServerResponse } from 'node:http';
import { createApiApp } from './_app.ts';

const app = createApiApp();

export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.url) {
    const parsed = new URL(req.url, 'http://localhost');
    const apiPath = parsed.searchParams.get('__api_path');
    if (apiPath !== null) {
      parsed.searchParams.delete('__api_path');
      const qs = parsed.searchParams.toString();
      req.url = `/api/${apiPath}${qs ? `?${qs}` : ''}`;
    }
  }
  return app(req, res);
}

