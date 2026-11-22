
const storyList = document.getElementById('stories-list');
const storySearch = document.getElementById('story-search');

function storyLang(s) {
    const l = lang();
    return l === 'ar' ? s[1] : l === 'fr' ? s[3] : s[2];
}

function storyIntro(s) {
    return s[lang() === 'ar' ? 7 : lang() === 'fr' ? 6 : 5];
}

// Golden open-book icon
const storyBookIcon = `
<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    width="34"
    height="34"
    fill="none"
    stroke="#D6AD60"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
>
    <path d="M24 14 C18 9 10 9 5 12 V34 C12 31 19 32 24 37"/>
    <path d="M24 14 C30 9 38 9 43 12 V34 C36 31 29 32 24 37"/>
    <path d="M24 14 V37"/>
    <path d="M10 18 C14 17 18 18 20 20"/>
    <path d="M28 20 C31 18 35 17 39 18"/>
    <path d="M10 25 C14 24 18 25 20 27"/>
    <path d="M28 27 C31 25 35 24 39 25"/>
</svg>
`;

function renderStories() {
    const q = storySearch.value.toLowerCase();

    const rows = QURAN_STORIES.filter(s =>
        [s[1], s[2], s[3], s[4]]
            .join(' ')
            .toLowerCase()
            .includes(q)
    );

    storyList.innerHTML = rows.map(s => `
        <a
            class="story-card"
            href="story.html?id=${encodeURIComponent(s[0])}"
        >
            <span class="story-symbol">
                ${storyBookIcon}
            </span>

            <strong>${safeText(storyLang(s))}</strong>

            <span>${safeText(storyIntro(s))}</span>

            <span class="story-open">
                ${
                    lang() === 'ar'
                        ? 'افتح القصة ←'
                        : lang() === 'fr'
                            ? 'Ouvrir le récit →'
                            : 'Open story →'
                }
            </span>
        </a>
    `).join('') || `
        <div class="status">${tr('noResults')}</div>
    `;
}

storySearch.addEventListener('input', renderStories);

document.addEventListener('ayahbloom:language', renderStories);

renderStories();
