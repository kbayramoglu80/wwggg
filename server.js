require('dotenv').config();

const crypto = require('node:crypto');
const path = require('node:path');
const express = require('express');
const mongoose = require('mongoose');
const defaultArticles = require('./radar-articles.json');
const defaultMevzuatArticles = require('./mevzuat-articles.json');

const app = express();
const root = __dirname;
const port = Number(process.env.PORT || 3000);
const cookieName = 'clevel_admin';
const allowedCategories = new Set(['risk', 'gundem', 'rehber', 'icgoruler']);
const allowedBlockTypes = new Set(['heading', 'paragraph', 'list', 'quote']);
const loginAttempts = new Map();

const articleSchema = new mongoose.Schema({
    categoryKey: { type: String, required: true },
    featured: { type: Boolean, default: false },
    title: { type: String, required: true },
    category: { type: String, default: '' },
    date: { type: String, default: '' },
    read: { type: String, default: '' },
    photo: { type: String, default: '' },
    views: { type: String, default: '' },
    homeFeatured: { type: Boolean, default: false },
    blocks: [{ type: { type: String, required: true }, content: { type: String, required: true } }]
}, { _id: true });

const mevzuatArticleSchema = new mongoose.Schema({
    categoryKey: { type: String, required: true },
    placement: { type: String, required: true },
    label: { type: String, default: '' },
    title: { type: String, required: true },
    summary: { type: String, default: '' },
    date: { type: String, default: '' },
    tag: { type: String, default: '' },
    image: { type: String, default: '' },
    views: { type: String, default: '' }
}, { _id: true });

const contentSchema = new mongoose.Schema({
    textOverrides: [{ key: { type: String, required: true }, value: { type: String, required: true } }],
    radarArticles: { type: [articleSchema], default: undefined },
    mevzuatArticles: { type: [mevzuatArticleSchema], default: undefined }
}, { timestamps: true });

const SiteContent = mongoose.model('SiteContent', contentSchema);
const allowedMevzuatCategories = new Set([
    'tum', 'is-kanunu', 'sgk', 'ucret-bordro', 'calisma-izinler', 'isg', 'guncel-degisiklikler'
]);
const allowedMevzuatPlacements = new Set(['featured', 'recent', 'popular']);

function safeEqual(left, right) {
    const leftBuffer = Buffer.from(left);
    const rightBuffer = Buffer.from(right);
    return leftBuffer.length === rightBuffer.length && crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function makeToken() {
    const expiresAt = String(Date.now() + 8 * 60 * 60 * 1000);
    const signature = crypto.createHmac('sha256', process.env.AUTH_SECRET).update(expiresAt).digest('hex');
    return `${expiresAt}.${signature}`;
}

function validToken(token) {
    if (typeof token !== 'string') return false;
    const [expiresAt, signature, extra] = token.split('.');
    if (!expiresAt || !signature || extra || !/^\d+$/.test(expiresAt) || Number(expiresAt) < Date.now()) return false;
    const expected = crypto.createHmac('sha256', process.env.AUTH_SECRET).update(expiresAt).digest('hex');
    return safeEqual(signature, expected);
}

function getCookie(request, name) {
    const cookies = (request.headers.cookie || '').split(';');
    const item = cookies.find((cookie) => cookie.trim().startsWith(`${name}=`));
    return item ? item.trim().slice(name.length + 1) : '';
}

function requireAdmin(request, response, next) {
    if (!validToken(getCookie(request, cookieName))) {
        return response.status(401).json({ error: 'Yönetici oturumu gerekli.' });
    }
    return next();
}

function requireSameOrigin(request, response, next) {
    if (request.get('X-Requested-With') !== 'CLevelAdmin') {
        return response.status(403).json({ error: 'İstek doğrulanamadı.' });
    }
    return next();
}

function articlePayloadIsValid(articles) {
    if (!Array.isArray(articles) || articles.length > 500) return false;
    const featuredCounts = new Map();
    let homeFeaturedCount = 0;
    const valid = articles.every((article) => {
        if (!article || !allowedCategories.has(article.categoryKey) || typeof article.featured !== 'boolean') return false;
        if (article.homeFeatured !== undefined && typeof article.homeFeatured !== 'boolean') return false;
        if (article.homeFeatured && ++homeFeaturedCount > 3) return false;
        if (article.featured) {
            featuredCounts.set(article.categoryKey, (featuredCounts.get(article.categoryKey) || 0) + 1);
            if (featuredCounts.get(article.categoryKey) > 1) return false;
        }
        if (typeof article.title !== 'string' || !article.title.trim() || article.title.length > 300) return false;
        for (const field of ['category', 'date', 'read', 'photo', 'views']) {
            if (typeof article[field] !== 'string' || article[field].length > 500) return false;
        }
        if (!/^[a-zA-Z0-9_-]+$/.test(article.photo)) return false;
        return Array.isArray(article.blocks) && article.blocks.length <= 100 && article.blocks.every((block) =>
            block && allowedBlockTypes.has(block.type) && typeof block.content === 'string' && block.content.length <= 10000
        );
    });
    return valid;
}

function mevzuatArticlePayloadIsValid(articles) {
    if (!Array.isArray(articles) || articles.length > 1000) return false;
    const featuredCounts = new Map();
    return articles.every((article) => {
        if (!article || !allowedMevzuatCategories.has(article.categoryKey) ||
            !allowedMevzuatPlacements.has(article.placement)) return false;
        if (article.placement === 'featured') {
            featuredCounts.set(article.categoryKey, (featuredCounts.get(article.categoryKey) || 0) + 1);
            if (featuredCounts.get(article.categoryKey) > 1) return false;
        }
        if (typeof article.title !== 'string' || !article.title.trim() || article.title.length > 300) return false;
        for (const field of ['label', 'summary', 'date', 'tag', 'image', 'views']) {
            if (typeof article[field] !== 'string' || article[field].length > 10000) return false;
        }
        if (article.placement === 'recent' && !/^\d{4}-\d{2}-\d{2}$/.test(article.date)) return false;
        return /^photo-[a-zA-Z0-9_-]+$/.test(article.image);
    });
}

function radarArticlesForResponse(articles) {
    if (!Array.isArray(articles)) return defaultArticles;
    const plainArticles = articles.map((article) =>
        typeof article.toObject === 'function' ? article.toObject() : article
    );
    if (plainArticles.some((article) => typeof article.homeFeatured === 'boolean')) return plainArticles;
    let featuredCount = 0;
    return plainArticles.map((article) => {
        const homeFeatured = Boolean(article.featured && featuredCount < 3);
        if (homeFeatured) featuredCount += 1;
        return { ...article, homeFeatured };
    });
}

function contentResponse(content) {
    return {
        texts: content && content.textOverrides
            ? Object.fromEntries(content.textOverrides.map((entry) => [entry.key, entry.value]))
            : {},
        radarArticles: radarArticlesForResponse(content && content.radarArticles),
        mevzuatArticles: content && Array.isArray(content.mevzuatArticles)
            ? content.mevzuatArticles
            : defaultMevzuatArticles
    };
}

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (request, response) => {
    response.json({ status: mongoose.connection.readyState === 1 ? 'ok' : 'starting' });
});

app.get('/api/content', async (request, response, next) => {
    try {
        const content = await SiteContent.findOne().lean();
        const texts = content && content.textOverrides
            ? Object.fromEntries(content.textOverrides.map((entry) => [entry.key, entry.value]))
            : {};
        response.json({
            texts,
            radarArticles: radarArticlesForResponse(content && content.radarArticles),
            mevzuatArticles: content && Array.isArray(content.mevzuatArticles)
                ? content.mevzuatArticles
                : defaultMevzuatArticles
        });
    } catch (error) {
        next(error);
    }
});

app.post('/api/admin/login', requireSameOrigin, (request, response) => {
    const now = Date.now();
    const address = request.ip;
    const attempt = loginAttempts.get(address) || { count: 0, resetAt: now + 15 * 60 * 1000 };
    if (attempt.resetAt <= now) {
        attempt.count = 0;
        attempt.resetAt = now + 15 * 60 * 1000;
    }
    if (attempt.count >= 10) {
        return response.status(429).json({ error: 'Çok fazla giriş denemesi. Lütfen daha sonra tekrar deneyin.' });
    }
    attempt.count += 1;
    loginAttempts.set(address, attempt);
    if (loginAttempts.size > 1000) {
        for (const [key, value] of loginAttempts) {
            if (value.resetAt <= now) loginAttempts.delete(key);
        }
    }

    const suppliedPassword = typeof request.body.password === 'string' ? request.body.password : '';
    if (!safeEqual(suppliedPassword, process.env.ADMIN_PASSWORD)) {
        return response.status(401).json({ error: 'Yönetici parolası hatalı.' });
    }

    loginAttempts.delete(address);
    response.cookie(cookieName, makeToken(), {
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 8 * 60 * 60 * 1000,
        path: '/'
    });
    return response.json({ authenticated: true });
});

app.post('/api/admin/logout', requireSameOrigin, requireAdmin, (request, response) => {
    response.clearCookie(cookieName, { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/' });
    response.json({ authenticated: false });
});

app.get('/api/admin/content', requireAdmin, async (request, response, next) => {
    try {
        response.json(contentResponse(await SiteContent.findOne().lean()));
    } catch (error) {
        next(error);
    }
});

app.put('/api/admin/texts', requireSameOrigin, requireAdmin, async (request, response, next) => {
    try {
        const { key, value } = request.body;
        if (typeof key !== 'string' || !key || key.length > 2000 || typeof value !== 'string' || value.length > 10000) {
            return response.status(400).json({ error: 'Metin anahtarı veya içerik geçersiz.' });
        }
        const content = await SiteContent.findOne() || new SiteContent();
        const existing = content.textOverrides.find((entry) => entry.key === key);
        if (existing) existing.value = value;
        else content.textOverrides.push({ key, value });
        await content.save();
        return response.json({ saved: true });
    } catch (error) {
        return next(error);
    }
});

app.delete('/api/admin/texts/:key', requireSameOrigin, requireAdmin, async (request, response, next) => {
    try {
        const content = await SiteContent.findOne();
        if (content) {
            content.textOverrides = content.textOverrides.filter((entry) => entry.key !== request.params.key);
            await content.save();
        }
        return response.json({ deleted: true });
    } catch (error) {
        return next(error);
    }
});

app.put('/api/admin/radar-articles', requireSameOrigin, requireAdmin, async (request, response, next) => {
    try {
        if (!articlePayloadIsValid(request.body.articles)) {
            return response.status(400).json({ error: 'Radar yazı blokları geçersiz veya izin verilen sınırı aşıyor.' });
        }
        const content = await SiteContent.findOne() || new SiteContent();
        content.radarArticles = request.body.articles;
        await content.save();
        return response.json({ saved: true, count: content.radarArticles.length });
    } catch (error) {
        return next(error);
    }
});

app.put('/api/admin/mevzuat-articles', requireSameOrigin, requireAdmin, async (request, response, next) => {
    try {
        if (!mevzuatArticlePayloadIsValid(request.body.articles)) {
            return response.status(400).json({ error: 'Mevzuat yazı bilgileri geçersiz veya izin verilen sınırı aşıyor.' });
        }
        const content = await SiteContent.findOne() || new SiteContent();
        content.mevzuatArticles = request.body.articles;
        await content.save();
        return response.json({ saved: true, count: content.mevzuatArticles.length });
    } catch (error) {
        return next(error);
    }
});

app.get('/admin', (request, response) => response.sendFile(path.join(root, 'admin.html')));
const publicFiles = new Set([
    'calisma-modelimiz.html',
    'cms-client.js',
    'hizmetler.html',
    'hizmetler.js',
    'ik-radar.html',
    'ik-radar.js',
    'image-Photoroom (4).png',
    'index.html',
    'mevzuat.html',
    'mevzuat.js',
    'admin.html',
    'admin.js'
]);
app.get('/', (request, response) => response.sendFile(path.join(root, 'index.html')));
app.get('/:file', (request, response, next) => {
    if (!publicFiles.has(request.params.file)) return next();
    return response.sendFile(path.join(root, request.params.file));
});
app.use((request, response) => response.status(404).json({ error: 'İstenen kaynak bulunamadı.' }));
app.use((error, request, response, next) => {
    console.error('İstek işlenemedi:', error);
    if (response.headersSent) return next(error);
    const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 500 ? error.status : 500;
    return response.status(status).json({
        error: status < 500 ? 'İstek verisi geçersiz.' : 'Sunucu isteği işlerken bir hata oluştu.'
    });
});

async function start() {
    if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12) {
        throw new Error('ADMIN_PASSWORD en az 12 karakter olmalıdır.');
    }
    if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) {
        throw new Error('AUTH_SECRET en az 32 karakter olmalıdır.');
    }
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/clevel_cms';
    await mongoose.connect(mongoUri);
    app.listen(port, () => console.log(`C Level içerik sunucusu http://localhost:${port} adresinde çalışıyor.`));
}

if (require.main === module) {
    start().catch((error) => {
        console.error('Sunucu başlatılamadı:', error.message);
        process.exitCode = 1;
    });
}

module.exports = { app, articlePayloadIsValid, mevzuatArticlePayloadIsValid, radarArticlesForResponse };
