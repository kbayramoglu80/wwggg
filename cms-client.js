(() => {
    const excludedSelector = 'script,style,noscript,textarea,input,select,option,[contenteditable="true"],[data-cms-ignore]';
    const pageKey = `${window.location.pathname}${window.location.search}${window.location.pathname.endsWith('/index.html') || window.location.pathname === '/' ? window.location.hash : ''}`;
    let textOverrides = {};

    function selectorFor(element) {
        if (element.id) return `#${CSS.escape(element.id)}`;
        const parts = [];
        let current = element;
        while (current && current !== document.body) {
            const tag = current.tagName.toLowerCase();
            const siblings = Array.from(current.parentElement ? current.parentElement.children : [])
                .filter((sibling) => sibling.tagName === current.tagName);
            parts.unshift(`${tag}:nth-of-type(${siblings.indexOf(current) + 1})`);
            current = current.parentElement;
            if (current && current.id) {
                parts.unshift(`#${CSS.escape(current.id)}`);
                break;
            }
        }
        return parts.join(' > ') || 'body';
    }

    function textNodesWithin(element) {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const nodes = [];
        let current;
        while ((current = walker.nextNode())) {
            if (current.nodeValue.trim() && !current.parentElement.closest(excludedSelector)) nodes.push(current);
        }
        return nodes;
    }

    function keyFor(node) {
        if (!node || node.nodeType !== Node.TEXT_NODE || !node.parentElement) return null;
        if (node.parentElement.closest(excludedSelector)) return null;
        const selector = selectorFor(node.parentElement);
        const index = textNodesWithin(node.parentElement).indexOf(node);
        if (index < 0) return null;
        const slot = node.parentElement.closest('[data-cms-slot]')?.dataset.cmsSlot || '';
        return `${pageKey}::${slot}::${selector}::${index}`;
    }

    function applyOverrides() {
        for (const [key, value] of Object.entries(textOverrides)) {
            const parts = key.split('::');
            if (parts.length !== 4 || parts[0] !== pageKey) continue;
            let element;
            try {
                element = document.querySelector(parts[2]);
            } catch (error) {
                console.error('İçerik seçicisi çözümlenemedi:', error);
                continue;
            }
            if (!element) continue;
            const slot = element.closest('[data-cms-slot]')?.dataset.cmsSlot || '';
            if (slot !== parts[1]) continue;
            const node = textNodesWithin(element)[Number(parts[3])];
            if (node && node.nodeValue !== value) node.nodeValue = value;
        }
    }

    function renderHomeFeaturedArticles(articles) {
        const container = document.getElementById('homepage-featured-articles');
        if (!container) return;
        const featured = articles.filter((article) => article.homeFeatured);
        container.replaceChildren(...featured.map((article) => {
            const card = document.createElement('article');
            card.className = 'flex items-center gap-3';
            const image = document.createElement('div');
            image.className = 'h-[68px] w-[95px] shrink-0 rounded-lg bg-cover bg-center';
            image.style.backgroundImage = `url("https://images.unsplash.com/${encodeURIComponent(article.photo)}?auto=format&fit=crop&w=300&q=80")`;
            const details = document.createElement('div');
            const title = document.createElement('h3');
            title.className = 'text-[13.5px] font-bold leading-tight';
            title.textContent = article.title;
            const date = document.createElement('p');
            date.className = 'mt-2 text-[11.5px] text-slate-500';
            date.textContent = `▣ ${article.date}`;
            details.append(title, date);
            card.append(image, details);
            return card;
        }));
    }

    window.CLevelCms = {
        getTextKey: keyFor,
        getPageKey: () => pageKey
    };

    fetch('/api/content')
        .then((response) => {
            if (!response.ok) throw new Error(`İçerikler yüklenemedi (${response.status}).`);
            return response.json();
        })
        .then((content) => {
            textOverrides = content.texts || {};
            applyOverrides();
            renderHomeFeaturedArticles(content.radarArticles || []);
            const observer = new MutationObserver(applyOverrides);
            observer.observe(document.body, { childList: true, characterData: true, subtree: true });
        })
        .catch((error) => console.error('Yönetilen içerik yüklenemedi:', error));
})();
