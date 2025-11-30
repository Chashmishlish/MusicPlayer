/* ==================== ELEMENTS ==================== */
const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const songTitleEl = document.getElementById('song-title');
const artistEl = document.getElementById('artist');
const albumArtVideoEl = document.getElementById('album-art-video');
const albumArtImageEl = document.getElementById('album-art-image');
const volumeControl = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');
const currentSongArtEl = document.getElementById('current-song-art');
const currentSongTitleEl = document.getElementById('current-song-title');
const currentArtistEl = document.getElementById('current-artist');
const autoplayToggle = document.getElementById('autoplay');
const artToggleBtn = document.getElementById('art-toggle');

/* ==================== PLAYLIST DATA ==================== */
const playlist = [
    { title: "We Don't Talk Anymore", artist: 'Charlie Puth', src: 'songs/We dont talk anymore.mp3',
      videoArt: 'https://videos.pexels.com/video-files/3195398/3195398-sd_640_360_30fps.mp4',
      imageArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzqtKDmlxxrsgog4pt3GL-oPavpitAoDug-A&s' },
    { title: 'Faded', artist: 'Alan Walker', src: 'songs/faded.mp3',
      videoArt: 'https://videos.pexels.com/video-files/3209827/3209827-sd_640_360_30fps.mp4',
      imageArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPMSA7hiHScjLCgV4pcrsFkf1KZUPYPU0N7Q&s' },
    { title: 'Something Just Like This', artist: 'Chainsmokers & Coldplay', src: 'songs/Something just like this.mp3',
      videoArt: 'https://videos.pexels.com/video-files/3209731/3209731-sd_640_360_30fps.mp4',
      imageArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc2f17RPpRaurfifTlOXpxUURilo4x140R9w&s' },
    { title: 'Something Different', artist: 'Gun Boi Kaz', src: 'songs/Gun Boi Kaz - something different (Official Lyric Video).mp3',
      videoArt: 'https://videos.pexels.com/video-files/3209731/3209731-sd_640_360_30fps.mp4',
      imageArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc2f17RPpRaurfifTlOXpxUURilo4x140R9w&s' },
    { title: 'My Passion', artist: 'Akcent', src: 'songs/My Passion.mp3',
      videoArt: 'https://videos.pexels.com/video-files/3209731/3209731-sd_640_360_30fps.mp4',
      imageArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc2f17RPpRaurfifTlOXpxUURilo4x140R9w&s' },
    { title: 'Señorita', artist: 'Camila Cabello and Shawn Mendes', src: 'songs/Senorita.mp3',
      videoArt: 'https://videos.pexels.com/video-files/3209731/3209731-sd_640_360_30fps.mp4',
      imageArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc2f17RPpRaurfifTlOXpxUURilo4x140R9w&s' },
    { title: 'Closer', artist: 'The Chainsmokers', src: 'songs/Closer.mp3',
      videoArt: 'https://videos.pexels.com/video-files/3209731/3209731-sd_640_360_30fps.mp4',
      imageArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc2f17RPpRaurfifTlOXpxUURilo4x140R9w&s' },
    { title: 'In the End', artist: 'Linkin Park', src: 'songs/Linkin Park - In The End (Mellen Gi & Tommee Profitt Remix).mp3',
      videoArt: 'https://videos.pexels.com/video-files/3209731/3209731-sd_640_360_30fps.mp4',
      imageArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc2f17RPpRaurfifTlOXpxUURilo4x140R9w&s' },
    { title: 'Beautiful', artist: 'Akon', src: 'songs/Akon - Beautiful (Official Music Video).mp3',
      videoArt: 'https://videos.pexels.com/video-files/3209731/3209731-sd_640_360_30fps.mp4',
      imageArt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc2f17RPpRaurfifTlOXpxUURilo4x140R9w&s' }
];

let currentSongIndex = 0;
let isPlaying = false;
let isVideoArt = true;

/* ==================== FUNCTIONS ==================== */
function loadPlaylist() {
    playlistEl.innerHTML = '';
    playlist.forEach((song, i) => {
        const li = document.createElement('li');
        li.innerHTML = `<img src="${song.imageArt}" alt="${song.title}">
                        <span>${song.title} - ${song.artist}</span>`;
        li.dataset.index = i;
        if (i === currentSongIndex) li.classList.add('active');
        li.addEventListener('click', () => playSong(i));
        playlistEl.appendChild(li);
    });
}

function loadSong(idx) {
    const s = playlist[idx];
    audio.src = s.src;
    songTitleEl.textContent = s.title;
    artistEl.textContent = s.artist;
    albumArtVideoEl.src = s.videoArt;
    albumArtImageEl.src = s.imageArt;
    currentSongArtEl.src = s.imageArt;
    currentSongTitleEl.textContent = s.title;
    currentArtistEl.textContent = s.artist;
    currentSongIndex = idx;
    updatePlaylistUI();
    progressBar.style.setProperty('--progress', '0%');
    updateAlbumArtDisplay();
}

function updatePlaylistUI() {
    const items = playlistEl.querySelectorAll('li');
    items.forEach((it, i) => it.classList.toggle('active', i === currentSongIndex));
    scrollToActive();
}

function scrollToActive() {
    const active = playlistEl.querySelector('li.active');
    if (active) {
        active.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function updateAlbumArtDisplay() {
    if (isVideoArt) {
        albumArtVideoEl.style.display = 'block';
        albumArtImageEl.style.display = 'none';
        albumArtVideoEl.play();
        artToggleBtn.textContent = 'Switch to Image';
    } else {
        albumArtVideoEl.style.display = 'none';
        albumArtImageEl.style.display = 'block';
        albumArtVideoEl.pause();
        artToggleBtn.textContent = 'Switch to Video';
    }
}

function playSong(idx) {
    loadSong(idx);
    audio.play();
    isPlaying = true;
    playPauseBtn.classList.add('playing');
    if (isVideoArt) albumArtVideoEl.play();
}

function togglePlayPause() {
    if (isPlaying) {
        audio.pause();
        if (isVideoArt) albumArtVideoEl.pause();
        isPlaying = false;
        playPauseBtn.classList.remove('playing');
    } else {
        audio.play();
        if (isVideoArt) albumArtVideoEl.play();
        isPlaying = true;
        playPauseBtn.classList.add('playing');
    }
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    playSong(currentSongIndex);
}
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    playSong(currentSongIndex);
}

function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

/* ==================== EVENT LISTENERS ==================== */
playPauseBtn.addEventListener('click', togglePlayPause);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

artToggleBtn.addEventListener('click', () => {
    isVideoArt = !isVideoArt;
    updateAlbumArtDisplay();
});

progressBar.addEventListener('input', () => {
    const dur = audio.duration;
    if (dur) audio.currentTime = (progressBar.value / 100) * dur;
});

volumeControl.addEventListener('input', () => {
    audio.volume = volumeControl.value;
});

audio.addEventListener('timeupdate', () => {
    const { currentTime, duration } = audio;
    if (duration) {
        const pct = (currentTime / duration) * 100;
        progressBar.value = pct;
        progressBar.style.setProperty('--progress', `${pct}%`);
        currentTimeEl.textContent = formatTime(currentTime);
        durationEl.textContent = formatTime(duration);
    }
});

audio.addEventListener('ended', () => {
    if (autoplayToggle.checked) nextSong();
    else {
        isPlaying = false;
        playPauseBtn.classList.remove('playing');
        if (isVideoArt) albumArtVideoEl.pause();
    }
});

/* ==================== INITIALIZE ==================== */
loadPlaylist();
loadSong(currentSongIndex);
audio.volume = volumeControl.value;
scrollToActive();