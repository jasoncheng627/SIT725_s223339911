const cardSection = document.querySelector('#card-section');
const statusMessage = document.querySelector('#status');
const categoryFilter = document.querySelector('#category-filter');
const itemForm = document.querySelector('#item-form');
const formMessage = document.querySelector('#form-message');

function addCards(items) {
  cardSection.replaceChildren();
  for (const item of items) {
    const column = document.createElement('div');
    column.className = 'col s12 m6 l4';
    column.innerHTML = `
      <article class="card">
        <div class="card-content">
          <h3 class="card-title"></h3>
          <p class="category"></p>
          <p class="description"></p>
          <p class="found"></p>
          <p class="desk"></p>
        </div>
      </article>
    `;

    // textContent keeps user-entered text from being run as HTML
    column.querySelector('h3').textContent = item.name;
    column.querySelector('.category').textContent = `Category: ${item.category}`;
    column.querySelector('.description').textContent = item.description;
    const date = new Date(item.dateFound).toLocaleDateString('en-AU');
    column.querySelector('.found').textContent = `Found at ${item.foundLocation} on ${date}`;
    column.querySelector('.desk').textContent = `Collect from: ${item.collectionDesk}`;

    if (item.image) {
      const photo = document.createElement('img');
      photo.src = item.image;
      photo.alt = item.name;
      const photoContainer = document.createElement('div');
      photoContainer.className = 'card-image';
      photoContainer.append(photo);
      column.querySelector('.card').prepend(photoContainer);
    }
    cardSection.append(column);
  }
}

async function loadItems() {
  statusMessage.textContent = 'Loading found items...';
  const category = categoryFilter.value;
  const url = category ? `/api/items?category=${encodeURIComponent(category)}` : '/api/items';
  try {
    const response = await fetch(url);
    const result = await response.json();
    if (result.statusCode !== 200) {
      throw new Error(result.message);
    }
    addCards(result.data);
    statusMessage.textContent = result.data.length ? '' : 'No found items match this category.';
  } catch (error) {
    statusMessage.textContent = 'Could not load found items. Please refresh to try again.';
    console.error(error);
  }
}

async function saveItem(event) {
  event.preventDefault();
  const newItem = Object.fromEntries(new FormData(itemForm));
  formMessage.textContent = 'Saving...';
  try {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem)
    });
    const result = await response.json();
    if (result.statusCode !== 201) {
      formMessage.textContent = result.message;
      return;
    }
    formMessage.textContent = `${result.data.name} was saved.`;
    itemForm.reset();
    loadItems();
  } catch (error) {
    formMessage.textContent = 'Could not save the item. Please try again.';
    console.error(error);
  }
}

categoryFilter.addEventListener('change', loadItems);
itemForm.addEventListener('submit', saveItem);
loadItems();
