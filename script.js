// example list of YouTube videos (public domain or Creative Commons)
const videos = [
    {
        id: 'dQw4w9WgXcQ',
        title: 'Sample Video 1',
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/0.jpg'
    },
    {
        id: '3JZ_D3ELwOQ',
        title: 'Sample Video 2',
        thumbnail: 'https://img.youtube.com/vi/3JZ_D3ELwOQ/0.jpg'
    }
];

function renderCards() {
    const container = document.getElementById('featured-row');
    videos.forEach(v => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => playMovie(v.id);

        const img = document.createElement('img');
        img.src = v.thumbnail;
        img.alt = v.title;
        card.appendChild(img);

        container.appendChild(card);
    });
}

function playMovie(videoId) {
    const modal = document.getElementById('player-modal');
    const container = document.getElementById('video-container');
    container.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1" frameborder="0" allowfullscreen></iframe>`;
    modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('player-modal');
    const container = document.getElementById('video-container');
    container.innerHTML = '';
    modal.classList.add('hidden');
}

document.getElementById('close-modal').addEventListener('click', closeModal);

renderCards();
