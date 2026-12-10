import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  // Placeholder endpoint for discovery call & career application submissions
  app.post('/api/contact', (req, res) => {
    const { name, email, phone, lookingFor, requirement, resumeUrl } = req.body ?? {};

    if (
      typeof name !== 'string' ||
      name.trim().length < 2 ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof requirement !== 'string' ||
      requirement.trim().length < 5
    ) {
      res.status(400).json({
        ok: false,
        error: 'Please provide a valid name, email address, and project requirement.',
      });
      return;
    }

    const referenceId = `PT-${Date.now().toString(36).toUpperCase()}`;

    res.status(200).json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      summary: {
        name: name.trim(),
        lookingFor: typeof lookingFor === 'string' ? lookingFor : 'Service',
        hasPhone: Boolean(typeof phone === 'string' && phone.trim()),
        hasResumeUrl: Boolean(typeof resumeUrl === 'string' && resumeUrl.trim()),
      },
      message: 'Your submission has been logged for our PletraTech team.',
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PletraTech server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
