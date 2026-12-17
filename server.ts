import express from 'express';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { INITIAL_PROJECTS } from './src/data/projects.ts';
import { BRAND } from './src/data/brand.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getAppOrigin(req: express.Request): string {
  const envUrl = process.env.APP_URL;
  if (envUrl && /^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string) || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resolveRouteSeo(pathname: string): { title: string; description: string } {
  if (pathname === '/about') {
    return {
      title: `About Surya Kanta Dasgupta | ${BRAND.brandName} (2016–2026)`,
      description:
        'Learn about Surya Kanta Dasgupta (SEO Expert Surya) — 10 years of SEO experience at Induji Technologies across healthcare, dental, local services, and UK markets.',
    };
  }
  if (pathname === '/services') {
    return {
      title: `SEO Services | Technical SEO, Local SEO, Healthcare, Dental, AEO & GEO`,
      description:
        'Explore Technical SEO, On-Page, Off-Page, Local SEO, Google Business Profile, Healthcare & Dental SEO, AEO, and GEO services by Surya Kanta Dasgupta.',
    };
  }
  if (pathname === '/portfolio') {
    return {
      title: `SEO Portfolio (${INITIAL_PROJECTS.length} Websites) | ${BRAND.brandName}`,
      description: `Explore ${INITIAL_PROJECTS.length} real-world SEO projects across healthcare, dental, medical clinics, local services, and international websites (2016–2026).`,
    };
  }
  if (pathname === '/case-studies') {
    return {
      title: `SEO Case Studies | ${BRAND.brandName}`,
      description:
        'Browse structured SEO case studies across healthcare, dental, home service, and international business websites.',
    };
  }
  if (pathname.startsWith('/case-studies/')) {
    const slug = pathname.replace('/case-studies/', '').replace(/\/+$/, '');
    const proj = INITIAL_PROJECTS.find((p) => p.slug === slug);
    if (proj) {
      return {
        title: `${proj.title} (${proj.domain}) SEO Case Study | ${BRAND.brandName}`,
        description: proj.description,
      };
    }
  }
  if (pathname === '/contact') {
    return {
      title: `Contact Surya Kanta Dasgupta | ${BRAND.brandName}`,
      description:
        'Discuss SEO, Local SEO, Healthcare & Dental SEO, AEO, or GEO with Surya Kanta Dasgupta via enquiry form, WhatsApp, or phone.',
    };
  }
  if (pathname === '/privacy-policy') {
    return {
      title: `Privacy Policy | ${BRAND.brandName}`,
      description: `Privacy policy for ${BRAND.brandName} personal website and SEO enquiry portal.`,
    };
  }
  if (pathname === '/terms') {
    return {
      title: `Terms & Conditions | ${BRAND.brandName}`,
      description: `Terms and conditions for ${BRAND.brandName} personal portfolio and consultation website.`,
    };
  }
  return {
    title: `${BRAND.brandName} | ${BRAND.fullName} — SEO, AEO & AI Search Strategist`,
    description:
      'Surya Kanta Dasgupta (SEO Expert Surya) — 10 years of SEO experience (2016–2026) across healthcare, dental, local services, and UK & international markets.',
  };
}

function injectRouteSeo(html: string, req: express.Request): string {
  const origin = getAppOrigin(req);
  const { title, description } = resolveRouteSeo(req.path);
  const canonical = `${origin}${req.path}`;
  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);
  const safeCanonical = escapeHtmlAttr(canonical);

  let updated = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  updated = updated.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    '</head>',
    `  <link rel="canonical" href="${safeCanonical}" />\n    <meta property="og:url" content="${safeCanonical}" />\n  </head>`
  );
  return updated;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'seo-expert-surya' });
  });

  // Robots.txt
  app.get('/robots.txt', (req, res) => {
    const origin = getAppOrigin(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        '',
        `Sitemap: ${origin}/sitemap.xml`,
      ].join('\n')
    );
  });

  // Dynamic XML Sitemap covering all core pages + 39 case studies
  app.get('/sitemap.xml', (req, res) => {
    const origin = getAppOrigin(req);
    const today = new Date().toISOString().slice(0, 10);
    const staticRoutes = [
      { path: '/', priority: '1.0' },
      { path: '/about', priority: '0.8' },
      { path: '/services', priority: '0.9' },
      { path: '/portfolio', priority: '0.9' },
      { path: '/case-studies', priority: '0.8' },
      { path: '/contact', priority: '0.9' },
      { path: '/privacy-policy', priority: '0.3' },
      { path: '/terms', priority: '0.3' },
    ];

    const projectRoutes = INITIAL_PROJECTS.map((p) => ({
      path: `/case-studies/${p.slug}`,
      priority: '0.7',
    }));

    const urlsXml = [...staticRoutes, ...projectRoutes]
      .map(
        (r) =>
          `  <url>\n    <loc>${escapeHtmlAttr(origin + r.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`
      )
      .join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>`
    );
  });

  // Contact notification workflow (truthfully reports email provider configuration status)
  app.post('/api/contact', async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const country = typeof body.country === 'string' ? body.country.trim() : '';
    const serviceRequired =
      typeof body.serviceRequired === 'string' ? body.serviceRequired.trim() : '';
    const projectDescription =
      typeof body.projectDescription === 'string' ? body.projectDescription.trim() : '';
    const submissionId = typeof body.submissionId === 'string' ? body.submissionId.trim() : '';

    if (
      fullName.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length < 6 ||
      country.length < 2 ||
      projectDescription.length < 10
    ) {
      res.status(400).json({
        ok: false,
        emailNotificationSent: false,
        message: 'Invalid contact enquiry payload.',
      });
      return;
    }

    const resendKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.CONTACT_NOTIFY_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

    if (resendKey && notifyEmail) {
      try {
        const resp = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [notifyEmail],
            reply_to: email,
            subject: `New SEO Enquiry from ${fullName} (${serviceRequired})`,
            text: [
              `Submission ID: ${submissionId}`,
              `Name: ${fullName}`,
              `Business: ${typeof body.businessName === 'string' ? body.businessName : ''}`,
              `Email: ${email}`,
              `Phone: ${phone}`,
              `Website: ${typeof body.websiteUrl === 'string' ? body.websiteUrl : ''}`,
              `Country: ${country}`,
              `Service: ${serviceRequired}`,
              `Budget: ${typeof body.monthlyBudget === 'string' ? body.monthlyBudget : ''}`,
              '',
              'Project Description:',
              projectDescription,
            ].join('\n'),
          }),
        });

        if (resp.ok) {
          res.json({
            ok: true,
            emailNotificationSent: true,
            message: 'Your enquiry has been saved and an email notification was sent.',
          });
          return;
        }
      } catch (err) {
        console.error('Resend notification failed:', err);
      }
    }

    res.json({
      ok: true,
      emailNotificationSent: false,
      message:
        'Your enquiry has been saved securely in the database. Automated email alerts require RESEND_API_KEY and CONTACT_NOTIFY_EMAIL in environment secrets.',
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const templatePath = path.resolve(process.cwd(), 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        template = injectRouteSeo(template, req);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.use('*', (req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      const html = fs.readFileSync(indexPath, 'utf-8');
      res.status(200).set({ 'Content-Type': 'text/html' }).end(injectRouteSeo(html, req));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SEO Expert Surya server listening on port ${PORT}`);
  });
}

void startServer();
