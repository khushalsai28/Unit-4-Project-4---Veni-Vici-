const discoverBtn = document.getElementById('discover-btn');
const clearBtn = document.getElementById('clear-btn');
const statusEl = document.getElementById('status');
const photoContainer = document.getElementById('photo-container');
const banListEl = document.getElementById('ban-list');
const historyListEl = document.getElementById('history-list');

const API_BASE_URL = 'https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos';

let currentPhoto = null;
let banList = [];
let history = [];

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getBanKey(label, value) {
  return `${label}:${value}`;
}

function isPhotoAllowed(photo) {
  const attributes = [
    { label: 'Rover', value: photo.rover.name },
    { label: 'Camera', value: photo.camera.full_name },
    { label: 'Earth Date', value: photo.earth_date },
  ];

  return attributes.every((attribute) => !banList.includes(getBanKey(attribute.label, attribute.value)));
}

function renderBanList() {
  if (banList.length === 0) {
    banListEl.innerHTML = '<li>No banned attributes yet.</li>';
    return;
  }

  banListEl.innerHTML = '';
  banList.forEach((item) => {
    const [label, value] = item.split(':');
    const li = document.createElement('li');
    li.textContent = `${label}: ${value}`;
    banListEl.appendChild(li);
  });
}

function renderHistory() {
  if (history.length === 0) {
    historyListEl.innerHTML = '<li>No discoveries yet.</li>';
    return;
  }

  historyListEl.innerHTML = '';
  history.slice(0, 6).forEach((item) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${item.title}</strong>${item.subtitle}`;
    historyListEl.appendChild(li);
  });
}

function renderPhoto(photo) {
  currentPhoto = photo;
  statusEl.textContent = 'Click any attribute to add or remove it from your ban list.';

  const details = [
    { label: 'Rover', value: photo.rover.name },
    { label: 'Camera', value: photo.camera.full_name },
    { label: 'Earth Date', value: photo.earth_date },
    { label: 'Sol', value: photo.sol },
  ];

  photoContainer.innerHTML = `
    <div class="photo-box">
      <img src="${photo.img_src}" alt="Mars photo from the ${photo.camera.full_name} camera" />
    </div>
    <div class="photo-info">
      <h2 class="photo-title">${photo.camera.full_name}</h2>
      <p class="hero-copy">A ${photo.rover.name} image captured on ${photo.earth_date}.</p>
      <div class="photo-meta"></div>
    </div>
  `;

  const metaContainer = photoContainer.querySelector('.photo-meta');
  details.forEach(({ label, value }) => {
    const button = document.createElement('button');
    button.className = 'attribute-pill';
    button.textContent = `${label}: ${value}`;
    button.type = 'button';

    const key = getBanKey(label, value);
    if (banList.includes(key)) {
      button.classList.add('banned');
    }

    button.addEventListener('click', () => toggleBan(label, value));
    metaContainer.appendChild(button);
  });
}

function addToHistory(photo) {
  history.unshift({
    title: photo.camera.full_name,
    subtitle: `${photo.rover.name} • ${photo.earth_date}`,
  });

  history = history.slice(0, 6);
  renderHistory();
}

async function fetchPhoto() {
  statusEl.textContent = 'Searching for a fresh photo...';
  photoContainer.innerHTML = '<p class="hero-copy">Loading your next discovery…</p>';

  for (let attempt = 0; attempt < 8; attempt += 1) {
    try {
      const sol = getRandomInt(100, 2000);
      const page = getRandomInt(1, 3);
      const response = await fetch(`${API_BASE_URL}?sol=${sol}&page=${page}&api_key=DEMO_KEY`);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      const photos = data.photos || [];
      const allowedPhotos = photos.filter((photo) => isPhotoAllowed(photo));

      if (allowedPhotos.length > 0) {
        const randomPhoto = allowedPhotos[getRandomInt(0, allowedPhotos.length - 1)];
        renderPhoto(randomPhoto);
        addToHistory(randomPhoto);
        return;
      }
    } catch (error) {
      console.error(error);
    }
  }

  statusEl.textContent = 'No matching photos are available right now. Try clearing some bans.';
  photoContainer.innerHTML = '<p class="hero-copy">No matching photos were found. Try clearing some bans.</p>';
}

function toggleBan(label, value) {
  const key = getBanKey(label, value);
  if (banList.includes(key)) {
    banList = banList.filter((item) => item !== key);
  } else {
    banList.push(key);
  }

  renderBanList();

  if (currentPhoto && !isPhotoAllowed(currentPhoto)) {
    fetchPhoto();
  } else if (currentPhoto) {
    renderPhoto(currentPhoto);
  }
}

function clearBans() {
  banList = [];
  renderBanList();
  if (currentPhoto) {
    renderPhoto(currentPhoto);
  }
}

discoverBtn.addEventListener('click', () => fetchPhoto());
clearBtn.addEventListener('click', clearBans);

renderBanList();
renderHistory();
fetchPhoto();
