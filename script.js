
const titleInput = document.getElementById('artifact-title');
const categoryInput = document.getElementById('artifact-category');
const imageInput = document.getElementById('artifact-image');
const addBtn = document.getElementById('add-btn');
const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('search');
const favoriteFilter = document.getElementById('favorite-filter');

const tabs = document.getElementById('tabs');
const allTab = document.getElementById('all-tab');
const counter = document.getElementById('counter');
const banner = document.getElementById('banner');
const themeBtn = document.getElementById('theme-btn');

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalCategory = document.getElementById('modal-category');
const closeModal = document.getElementById('close-modal');

const categoryList = [];
let selectedCategory = '';

function updateCounter() {
    const count = gallery.querySelectorAll('.card').length;
    counter.textContent = 'Артефактов: ' + count;
}

function filterCards() {
    const value = searchInput.value.toLowerCase();
    const cards = gallery.querySelectorAll('.card');

    cards.forEach(function (card) {
        const category = card.querySelector('.card-category').textContent;

        if (
            category.toLowerCase().includes(value) &&
            (selectedCategory === '' || category === selectedCategory) &&
            (!favoriteFilter.checked || card.classList.contains('favorite'))
        ) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

addBtn.addEventListener('click', function () {
    if (
        !titleInput.value.trim() ||
        !categoryInput.value.trim() ||
        !imageInput.value.trim()
    ) {
        banner.textContent = 'Заполните все поля!';
        banner.hidden = false;
        return;
    }

    banner.hidden = true;

    const titleValue = titleInput.value.trim();
    const categoryValue = categoryInput.value.trim();
    const imageValue = imageInput.value.trim();

    const card = document.createElement('div');
    card.classList.add('card');

    const image = document.createElement('img');
    image.setAttribute('src', imageValue);
    image.setAttribute('alt', titleValue);

    const title = document.createElement('h3');
    title.textContent = titleValue;

    const category = document.createElement('p');
    category.classList.add('card-category');
    category.textContent = categoryValue;

    const favoriteBtn = document.createElement('button');
    favoriteBtn.textContent = 'Избранное';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';

    card.append(image, title, category, favoriteBtn, deleteBtn);
    gallery.append(card);

    if (!categoryList.includes(categoryValue)) {
        categoryList.push(categoryValue);

        const tab = document.createElement('button');
        tab.textContent = categoryValue;

        tab.addEventListener('click', function () {
            selectedCategory = categoryValue;
            filterCards();
        });

        tabs.append(tab);
    }

    card.addEventListener('click', function () {
        modalTitle.textContent = titleValue;
        modalImage.setAttribute('src', imageValue);
        modalCategory.textContent = categoryValue;
        modal.hidden = false;
    });

    deleteBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        card.remove();
        updateCounter();
    });

    favoriteBtn.addEventListener('click', function (event) {
        event.stopPropagation();

        if (card.classList.contains('favorite')) {
            card.classList.remove('favorite');
        } else {
            card.classList.add('favorite');
        }

        filterCards();
    });

    card.addEventListener('mouseover', function () {
        card.classList.add('hovered');
    });

    card.addEventListener('mouseleave', function () {
        card.classList.remove('hovered');
    });

    titleInput.value = '';
    categoryInput.value = '';
    imageInput.value = '';

    updateCounter();
    filterCards();
});

searchInput.addEventListener('input', function () {
    filterCards();
});

favoriteFilter.addEventListener('change', function () {
    filterCards();
});

allTab.addEventListener('click', function () {
    selectedCategory = '';
    filterCards();
});

closeModal.addEventListener('click', function () {
    modal.hidden = true;
});

themeBtn.addEventListener('click', function () {
    document.body.classList.toggle('dark-theme');
});
