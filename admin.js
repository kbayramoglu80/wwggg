const loginView = document.getElementById('login-view');
const editorView = document.getElementById('editor-view');
const loginStatus = document.getElementById('login-status');
const articleStatus = document.getElementById('article-status');
const textStatus = document.getElementById('text-status');
const preview = document.getElementById('preview');
const pagePicker = document.getElementById('page-picker');
const textValue = document.getElementById('text-value');
const saveTextButton = document.getElementById('save-text');
const resetTextButton = document.getElementById('reset-text');
const articleList = document.getElementById('article-list');
let articles = [];
let mevzuatArticles = [];
let selectedText = null;
let editMode = true;

async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        credentials: 'same-origin',
        ...options,
        headers: {
            ...(options.body ? { 'Content-Type': 'application/json' } : {}),
            ...(options.headers || {})
        }
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `İstek başarısız (${response.status}).`);
    return result;
}

function showEditor(content) {
    articles = content.radarArticles || [];
    mevzuatArticles = content.mevzuatArticles || [];
    loginView.classList.add('hidden');
    editorView.classList.remove('hidden');
    document.getElementById('logout').classList.remove('hidden');
    renderArticles();
    renderMevzuatArticles();
    openPreview();
}

function openPreview() {
    const customUrl = document.getElementById('custom-url').value.trim();
    const target = customUrl || pagePicker.value;
    let pageUrl;
    try {
        pageUrl = new URL(target, window.location.origin);
    } catch (error) {
        textStatus.textContent = 'Geçerli bir sayfa adresi girin.';
        return;
    }
    if (!target.startsWith('/') || target.startsWith('//') || pageUrl.origin !== window.location.origin) {
        textStatus.textContent = 'Yalnızca bu sitedeki / ile başlayan sayfa adreslerini kullanın.';
        return;
    }
    selectedText = null;
    textValue.value = '';
    textValue.disabled = true;
    saveTextButton.disabled = true;
    resetTextButton.disabled = true;
    textStatus.textContent = 'Düzenlemek için önizlemede bir metne tıklayın.';
    preview.src = pageUrl.href;
}

function textNodeAtPoint(documentInFrame, event) {
    if (typeof documentInFrame.caretPositionFromPoint === 'function') {
        const position = documentInFrame.caretPositionFromPoint(event.clientX, event.clientY);
        if (position && position.offsetNode.nodeType === Node.TEXT_NODE) return position.offsetNode;
    }
    if (typeof documentInFrame.caretRangeFromPoint === 'function') {
        const range = documentInFrame.caretRangeFromPoint(event.clientX, event.clientY);
        if (range && range.startContainer.nodeType === Node.TEXT_NODE) return range.startContainer;
    }
    return null;
}

preview.addEventListener('load', () => {
    try {
        const frameDocument = preview.contentDocument;
        if (!frameDocument || !frameDocument.body) throw new Error('Sayfa önizlemesi yüklenemedi.');
        frameDocument.addEventListener('click', (event) => {
            if (!editMode) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            const node = textNodeAtPoint(frameDocument, event);
            const cms = preview.contentWindow.CLevelCms;
            const key = cms && node ? cms.getTextKey(node) : null;
            if (!key) {
                textStatus.textContent = 'Bu alandaki metin buradan düzenlenemez. Radar yazılarını blok editöründen yönetin.';
                return;
            }
            selectedText = { key, node };
            textValue.value = node.nodeValue;
            textValue.disabled = false;
            saveTextButton.disabled = false;
            resetTextButton.disabled = false;
            textStatus.textContent = 'Seçili metin kaydedilmeye hazır.';
        }, true);
    } catch (error) {
        textStatus.textContent = error.message;
    }
});

document.getElementById('open-page').addEventListener('click', openPreview);
document.getElementById('toggle-edit-mode').addEventListener('click', (event) => {
    editMode = !editMode;
    event.currentTarget.textContent = `Metin düzenleme: ${editMode ? 'Açık' : 'Kapalı'}`;
    event.currentTarget.setAttribute('aria-pressed', String(editMode));
    textStatus.textContent = editMode
        ? 'Düzenlemek için önizlemede bir metne tıklayın.'
        : 'Önizleme etkileşimleri açık. Metin düzenlemek için bu düğmeyi yeniden açın.';
});
pagePicker.addEventListener('change', () => {
    document.getElementById('custom-url').value = '';
    openPreview();
});

saveTextButton.addEventListener('click', async () => {
    if (!selectedText) return;
    saveTextButton.disabled = true;
    try {
        await apiRequest('/api/admin/texts', {
            method: 'PUT',
            headers: { 'X-Requested-With': 'CLevelAdmin' },
            body: JSON.stringify({ key: selectedText.key, value: textValue.value })
        });
        if (selectedText.node.isConnected) selectedText.node.nodeValue = textValue.value;
        textStatus.textContent = 'Metin kaydedildi.';
    } catch (error) {
        textStatus.textContent = error.message;
    } finally {
        saveTextButton.disabled = false;
    }
});

resetTextButton.addEventListener('click', async () => {
    if (!selectedText) return;
    resetTextButton.disabled = true;
    try {
        await apiRequest(`/api/admin/texts/${encodeURIComponent(selectedText.key)}`, {
            method: 'DELETE',
            headers: { 'X-Requested-With': 'CLevelAdmin' }
        });
        textStatus.textContent = 'Varsayılan metin geri yüklendi.';
        openPreview();
    } catch (error) {
        textStatus.textContent = error.message;
        resetTextButton.disabled = false;
    }
});

function createField(labelText, value, field, articleIndex, options = {}) {
    const wrapper = document.createElement('div');
    if (options.wide) wrapper.className = 'wide';
    const label = document.createElement('label');
    label.textContent = labelText;
    const input = document.createElement(options.multiline ? 'textarea' : 'input');
    if (!options.multiline) input.type = options.checkbox ? 'checkbox' : 'text';
    if (options.checkbox) {
        input.checked = Boolean(value);
        label.prepend(input);
        label.append(` ${labelText}`);
    } else {
        input.value = value || '';
        wrapper.append(label, input);
    }
    input.dataset.articleIndex = String(articleIndex);
    input.dataset.field = field;
    input.addEventListener('input', updateArticleField);
    input.addEventListener('change', updateArticleField);
    if (options.checkbox) return input;
    return wrapper;
}

function renderArticles() {
    articleList.replaceChildren();
    articles.forEach((article, articleIndex) => {
        const card = document.createElement('article');
        card.className = 'article';
        const header = document.createElement('div');
        header.className = 'article-head';
        const title = document.createElement('h3');
        title.textContent = article.title || `Yeni yazı ${articleIndex + 1}`;
        const remove = document.createElement('button');
        remove.className = 'danger';
        remove.type = 'button';
        remove.textContent = 'Yazıyı sil';
        remove.addEventListener('click', () => {
            articles.splice(articleIndex, 1);
            renderArticles();
        });
        header.append(title, remove);

        const fields = document.createElement('div');
        fields.className = 'article-fields';
        const categoryLabel = document.createElement('label');
        categoryLabel.textContent = 'Radar kategorisi';
        const categorySelect = document.createElement('select');
        categorySelect.dataset.articleIndex = String(articleIndex);
        categorySelect.dataset.field = 'categoryKey';
        [
            ['risk', 'Risk ve Hata Serisi'],
            ['gundem', 'Güncel İK Gündemi'],
            ['rehber', 'İK Rehberi'],
            ['icgoruler', 'C Level İçgörüleri']
        ].forEach(([value, label]) => {
            const option = document.createElement('option');
            option.value = value;
            option.textContent = label;
            categorySelect.append(option);
        });
        categorySelect.value = article.categoryKey;
        categorySelect.addEventListener('change', updateArticleField);
        categoryLabel.append(categorySelect);
        fields.append(categoryLabel, createField('Yazı başlığı', article.title, 'title', articleIndex));
        fields.append(createField('Kart etiketi', article.category, 'category', articleIndex));
        fields.append(createField('Tarih', article.date, 'date', articleIndex));
        fields.append(createField('Okuma süresi', article.read, 'read', articleIndex));
        fields.append(createField('Görsel kimliği (Unsplash)', article.photo, 'photo', articleIndex));
        fields.append(createField('Görüntülenme', article.views, 'views', articleIndex));
        const featuredLabel = document.createElement('label');
        const featured = createField('Öne çıkan yazı', article.featured, 'featured', articleIndex, { checkbox: true });
        featuredLabel.append(featured, ' Öne çıkan yazı');
        fields.append(featuredLabel);
        const homeFeaturedLabel = document.createElement('label');
        const homeFeatured = createField('Ana sayfada göster', article.homeFeatured, 'homeFeatured', articleIndex, { checkbox: true });
        homeFeaturedLabel.append(homeFeatured, ' Ana sayfada göster');
        fields.append(homeFeaturedLabel);
        const wideBlocks = document.createElement('div');
        wideBlocks.className = 'wide';
        const blocksTitle = document.createElement('label');
        blocksTitle.textContent = 'İçerik blokları';
        wideBlocks.append(blocksTitle);
        (article.blocks || []).forEach((block, blockIndex) => {
            const blockWrap = document.createElement('div');
            blockWrap.className = 'block';
            const blockHead = document.createElement('div');
            blockHead.className = 'block-head';
            const blockType = document.createElement('select');
            blockType.dataset.articleIndex = String(articleIndex);
            blockType.dataset.blockIndex = String(blockIndex);
            blockType.dataset.field = 'type';
            [
                ['heading', 'Başlık'],
                ['paragraph', 'Paragraf'],
                ['list', 'Liste (satır başına madde)'],
                ['quote', 'Alıntı']
            ].forEach(([value, label]) => {
                const option = document.createElement('option');
                option.value = value;
                option.textContent = label;
                blockType.append(option);
            });
            blockType.value = block.type;
            blockType.addEventListener('change', updateBlockField);
            const removeBlock = document.createElement('button');
            removeBlock.className = 'danger';
            removeBlock.type = 'button';
            removeBlock.textContent = 'Bloğu sil';
            removeBlock.addEventListener('click', () => {
                article.blocks.splice(blockIndex, 1);
                renderArticles();
            });
            blockHead.append(blockType, removeBlock);
            const blockContent = document.createElement('textarea');
            blockContent.value = block.content;
            blockContent.setAttribute('aria-label', 'Blok içeriği');
            blockContent.dataset.articleIndex = String(articleIndex);
            blockContent.dataset.blockIndex = String(blockIndex);
            blockContent.dataset.field = 'content';
            blockContent.addEventListener('input', updateBlockField);
            blockWrap.append(blockHead, blockContent);
            wideBlocks.append(blockWrap);
        });
        const addBlock = document.createElement('button');
        addBlock.className = 'secondary';
        addBlock.type = 'button';
        addBlock.textContent = '+ İçerik bloğu ekle';
        addBlock.addEventListener('click', () => {
            article.blocks.push({ type: 'paragraph', content: '' });
            renderArticles();
        });
        wideBlocks.append(addBlock);
        fields.append(wideBlocks);
        card.append(header, fields);
        articleList.append(card);
    });
}

function updateArticleField(event) {
    const control = event.currentTarget;
    const article = articles[Number(control.dataset.articleIndex)];
    article[control.dataset.field] = control.type === 'checkbox' ? control.checked : control.value;
    if (control.dataset.field === 'title') {
        control.closest('.article').querySelector('.article-head h3').textContent = control.value || 'Yeni yazı';
    }
}

function updateBlockField(event) {
    const control = event.currentTarget;
    const article = articles[Number(control.dataset.articleIndex)];
    article.blocks[Number(control.dataset.blockIndex)][control.dataset.field] = control.value;
}

function renderMevzuatArticles() {
    const list = document.getElementById('mevzuat-article-list');
    const selectedCategory = document.getElementById('mevzuat-category-picker').value;
    list.replaceChildren();
    mevzuatArticles.forEach((article, articleIndex) => {
        if (article.categoryKey !== selectedCategory) return;
        const card = document.createElement('article');
        card.className = 'article';
        const header = document.createElement('div');
        header.className = 'article-head';
        const title = document.createElement('h3');
        title.textContent = article.title || `Yeni yazı ${articleIndex + 1}`;
        const remove = document.createElement('button');
        remove.className = 'danger';
        remove.type = 'button';
        remove.textContent = 'Yazıyı sil';
        remove.addEventListener('click', () => {
            mevzuatArticles.splice(articleIndex, 1);
            renderMevzuatArticles();
        });
        header.append(title, remove);

        const fields = document.createElement('div');
        fields.className = 'article-fields';
        [
            ['Yazı başlığı', 'title', false],
            ['Etiket', 'label', false],
            ['Kısa açıklama', 'summary', true],
            ['Tarih', 'date', false],
            ['Kart etiketi', 'tag', false],
            ['Görsel kimliği (Unsplash)', 'image', false],
            ['Görüntülenme', 'views', false]
        ].forEach(([label, field, multiline]) => {
            const wrapper = document.createElement('div');
            if (multiline) wrapper.className = 'wide';
            const fieldLabel = document.createElement('label');
            fieldLabel.textContent = label;
            const input = document.createElement(multiline ? 'textarea' : 'input');
            if (field === 'date' && article.placement === 'recent') input.type = 'date';
            input.value = article[field] || '';
            input.addEventListener('input', () => {
                article[field] = input.value;
                if (field === 'title') title.textContent = input.value || `Yeni yazı ${articleIndex + 1}`;
            });
            wrapper.append(fieldLabel, input);
            fields.append(wrapper);
        });

        const categoryWrap = document.createElement('div');
        const categoryLabel = document.createElement('label');
        categoryLabel.textContent = 'Mevzuat kategorisi';
        const categorySelect = document.createElement('select');
        [
            ['tum', 'Tüm Mevzuat'],
            ['is-kanunu', 'İş Kanunu'],
            ['sgk', 'SGK ve Sosyal Güvenlik'],
            ['ucret-bordro', 'Ücret ve Bordro'],
            ['calisma-izinler', 'Çalışma Süreleri ve İzinler'],
            ['isg', 'İSG'],
            ['guncel-degisiklikler', 'Güncel Mevzuat Değişiklikleri']
        ].forEach(([value, label]) => {
            const option = document.createElement('option');
            option.value = value;
            option.textContent = label;
            categorySelect.append(option);
        });
        categorySelect.value = article.categoryKey;
        categorySelect.addEventListener('change', () => {
            article.categoryKey = categorySelect.value;
            renderMevzuatArticles();
        });
        categoryWrap.append(categoryLabel, categorySelect);
        fields.append(categoryWrap);

        const placementWrap = document.createElement('div');
        const placementLabel = document.createElement('label');
        placementLabel.textContent = 'Sayfadaki bölüm';
        const placementSelect = document.createElement('select');
        [
            ['featured', 'Öne çıkan yazı'],
            ['recent', 'Güncel yazılar'],
            ['popular', 'Popüler yazılar']
        ].forEach(([value, label]) => {
            const option = document.createElement('option');
            option.value = value;
            option.textContent = label;
            placementSelect.append(option);
        });
        placementSelect.value = article.placement;
        placementSelect.addEventListener('change', () => {
            article.placement = placementSelect.value;
            renderMevzuatArticles();
        });
        placementWrap.append(placementLabel, placementSelect);
        fields.append(placementWrap);
        card.append(header, fields);
        list.append(card);
    });
}

document.getElementById('add-article').addEventListener('click', () => {
    articles.push({
        categoryKey: 'risk',
        featured: false,
        title: '',
        category: '',
        date: '',
        read: '5 dk okuma',
        photo: 'photo-1497366754035-f200968a6e72',
        views: '',
        homeFeatured: false,
        blocks: [{ type: 'paragraph', content: '' }]
    });
    renderArticles();
    articleList.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.getElementById('add-mevzuat-article').addEventListener('click', () => {
    mevzuatArticles.push({
        categoryKey: document.getElementById('mevzuat-category-picker').value,
        placement: 'recent',
        label: '',
        title: '',
        summary: '',
        date: new Date().toISOString().slice(0, 10),
        tag: '',
        image: 'photo-1589829545856-d10d557cf95f',
        views: ''
    });
    renderMevzuatArticles();
    document.getElementById('mevzuat-article-list').lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.getElementById('save-mevzuat-articles').addEventListener('click', async (event) => {
    const button = event.currentTarget;
    const status = document.getElementById('mevzuat-article-status');
    button.disabled = true;
    try {
        await apiRequest('/api/admin/mevzuat-articles', {
            method: 'PUT',
            headers: { 'X-Requested-With': 'CLevelAdmin' },
            body: JSON.stringify({ articles: mevzuatArticles })
        });
        status.textContent = 'Mevzuat yazıları MongoDB’ye kaydedildi.';
        preview.contentWindow.location.reload();
    } catch (error) {
        status.textContent = error.message;
    } finally {
        button.disabled = false;
    }
});

document.getElementById('mevzuat-category-picker').addEventListener('change', () => {
    document.getElementById('mevzuat-article-status').textContent = '';
    renderMevzuatArticles();
});

document.getElementById('save-articles').addEventListener('click', async (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    try {
        await apiRequest('/api/admin/radar-articles', {
            method: 'PUT',
            headers: { 'X-Requested-With': 'CLevelAdmin' },
            body: JSON.stringify({ articles })
        });
        articleStatus.textContent = 'Radar yazı blokları kaydedildi.';
        preview.contentWindow.location.reload();
    } catch (error) {
        articleStatus.textContent = error.message;
    } finally {
        button.disabled = false;
    }
});

document.getElementById('login-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    loginStatus.textContent = 'Giriş yapılıyor…';
    try {
        await apiRequest('/api/admin/login', {
            method: 'POST',
            headers: { 'X-Requested-With': 'CLevelAdmin' },
            body: JSON.stringify({ password: document.getElementById('password').value })
        });
        showEditor(await apiRequest('/api/admin/content'));
    } catch (error) {
        loginStatus.textContent = error.message;
    }
});

document.getElementById('logout').addEventListener('click', async () => {
    try {
        await apiRequest('/api/admin/logout', { method: 'POST', headers: { 'X-Requested-With': 'CLevelAdmin' } });
        window.location.reload();
    } catch (error) {
        articleStatus.textContent = error.message;
    }
});

apiRequest('/api/admin/content')
    .then(showEditor)
    .catch((error) => {
        if (!error.message.includes('oturumu')) loginStatus.textContent = error.message;
    });
