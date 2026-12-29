import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response, type NextFunction } from 'express';
import { createApiApp } from './api/_app.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = createApiApp();

  app.use(
    '/assets',
    express.static(path.resolve(__dirname, 'public/assets'))
  );
  app.use(express.static(path.resolve(__dirname, 'public')));

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get(['/admin', '/admin/*'], (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'admin.html'));
    });
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.get(
      ['/admin', '/admin/*'],
      async (req: Request, res: Response, next: NextFunction) => {
        try {
          const adminHtmlPath = path.resolve(__dirname, 'admin.html');
          const template = fs.readFileSync(adminHtmlPath, 'utf8');
          const html = await vite.transformIndexHtml(req.originalUrl, template);
          res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
        } catch (err) {
          next(err);
        }
      }
    );
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(
      `Royal Metropolis Academy server listening on http://0.0.0.0:${port}`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
