const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { after, before, test } = require('node:test');
const defaultArticles = require('./radar-articles.json');
const defaultMevzuatArticles = require('./mevzuat-articles.json');

process.env.ADMIN_PASSWORD = 'test-password-123';
process.env.AUTH_SECRET = 'test-auth-secret-that-is-long-enough-for-tests';
const {
    app,
    articlePayloadIsValid,
    mevzuatArticlePayloadIsValid,
    radarArticlesForResponse
} = require('./server');
const SiteContent = require('mongoose').model('SiteContent');

let server;
let origin;

before(async () => {
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    origin = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    if (server) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test('serves site and admin files without exposing server files', async () => {
    const home = await fetch(origin);
    assert.equal(home.status, 200);
    assert.match(await home.text(), /C Level/);

    const admin = await fetch(`${origin}/admin`);
    assert.equal(admin.status, 200);
    assert.match(await admin.text(), /Yönetici Girişi/);

    for (const file of ['calisma-modelimiz.html', 'hizmetler.html', 'ik-radar.html', 'mevzuat.html', 'cms-client.js', 'ik-radar.js', 'mevzuat.js']) {
        const page = await fetch(`${origin}/${file}`);
        assert.equal(page.status, 200, `${file} should be served`);
    }

    const serverSource = await fetch(`${origin}/server.js`);
    assert.equal(serverSource.status, 404);
});

test('requires a same-site request header and a valid admin password', async () => {
    const missingHeader = await fetch(`${origin}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: process.env.ADMIN_PASSWORD })
    });
    assert.equal(missingHeader.status, 403);

    const invalidPassword = await fetch(`${origin}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'CLevelAdmin' },
        body: JSON.stringify({ password: 'wrong-password' })
    });
    assert.equal(invalidPassword.status, 401);

    const login = await fetch(`${origin}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'CLevelAdmin' },
        body: JSON.stringify({ password: process.env.ADMIN_PASSWORD })
    });
    assert.equal(login.status, 200);
    assert.match(login.headers.get('set-cookie'), /HttpOnly/);
    assert.match(login.headers.get('set-cookie'), /SameSite=Strict/);

    const cookie = login.headers.get('set-cookie').split(';')[0];
    const logout = await fetch(`${origin}/api/admin/logout`, {
        method: 'POST',
        headers: { 'X-Requested-With': 'CLevelAdmin', Cookie: cookie }
    });
    assert.equal(logout.status, 200);
});

test('validates radar article blocks and category constraints', () => {
    assert.equal(articlePayloadIsValid(defaultArticles), true);
    assert.equal(articlePayloadIsValid([{ categoryKey: 'unknown', title: 'Bad', featured: false, blocks: [] }]), false);
    assert.equal(articlePayloadIsValid([
        { categoryKey: 'risk', title: 'One', featured: true, blocks: [] },
        { categoryKey: 'risk', title: 'Two', featured: true, blocks: [] }
    ]), false);
    const tooManyHomeFeatured = defaultArticles.map((article) => ({ ...article }));
    tooManyHomeFeatured[3].homeFeatured = true;
    assert.equal(articlePayloadIsValid(tooManyHomeFeatured), false);
});

test('validates Mevzuat article sections, categories, and featured uniqueness', () => {
    assert.equal(mevzuatArticlePayloadIsValid(defaultMevzuatArticles), true);
    assert.equal(mevzuatArticlePayloadIsValid([
        ...defaultMevzuatArticles,
        { ...defaultMevzuatArticles[0], title: 'Duplicate featured item' }
    ]), false);
    assert.equal(mevzuatArticlePayloadIsValid([
        { ...defaultMevzuatArticles[0], categoryKey: 'unknown' }
    ]), false);
    assert.equal(mevzuatArticlePayloadIsValid([
        { ...defaultMevzuatArticles[0], image: 'https://example.invalid/image.jpg' }
    ]), false);
});

test('marks up to three Radar featured articles for the homepage when migrating old records', () => {
    const legacyArticles = defaultArticles.map(({ homeFeatured, ...article }) => article);
    const migratedArticles = radarArticlesForResponse(legacyArticles);
    assert.equal(migratedArticles.filter((article) => article.homeFeatured).length, 3);
    assert.equal(migratedArticles[0].homeFeatured, true);
    assert.equal(migratedArticles[5].homeFeatured, true);
    assert.equal(migratedArticles[9].homeFeatured, true);
});

test('MongoDB schema accepts the default article blocks and text keys', () => {
    const content = new SiteContent({
        textOverrides: [{ key: '/index.html#anasayfa::slide-0-title::#hero-title::0', value: 'Düzenlenen başlık' }],
        radarArticles: defaultArticles,
        mevzuatArticles: defaultMevzuatArticles
    });
    assert.equal(content.validateSync(), undefined);
});

test('CMS client applies text overrides using the stored slot and selector', async () => {
    const textNode = { nodeType: 3, nodeValue: 'Varsayılan başlık', parentElement: null };
    const target = {
        closest(selector) {
            return selector === '[data-cms-slot]' ? { dataset: { cmsSlot: 'slide-0-title' } } : null;
        }
    };
    textNode.parentElement = target;
    let nodeVisited = false;
    const document = {
        body: {},
        querySelector(selector) {
            assert.equal(selector, '#hero-title');
            return target;
        },
        createTreeWalker() {
            return {
                nextNode() {
                    if (nodeVisited) return null;
                    nodeVisited = true;
                    return textNode;
                }
            };
        },
        getElementById() {
            return null;
        }
    };
    class MutationObserver {
        observe() {}
    }
    const source = fs.readFileSync(require.resolve('./cms-client.js'), 'utf8');
    const context = {
        document,
        window: { location: { pathname: '/index.html', search: '', hash: '#anasayfa' } },
        NodeFilter: { SHOW_TEXT: 4 },
        MutationObserver,
        fetch: async () => ({
            ok: true,
            json: async () => ({
                texts: { '/index.html#anasayfa::slide-0-title::#hero-title::0': 'Yönetilen başlık' },
                radarArticles: []
            })
        }),
        console
    };

    vm.runInNewContext(source, context);
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(textNode.nodeValue, 'Yönetilen başlık');
});
