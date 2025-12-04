// ALL SONGS STORED HERE (no JSON file needed)
let songs = [
    {
        title: "Popular",
        artist: "Mika",
        file: "assets/song1.mp3",
        image: "assets/img1.jpg"
    },
    {
        title: "Song Two",
        artist: "Artist B",
        file: "assets/song2.mp3",
        image: "assets/img2.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song3.mp3",
        image: "assets/img3.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song4.mp3",
        image: "assets/img4.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song5.mp3",
        image: "assets/img5.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song6.mp3",
        image: "assets/img6.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song7.mp3",
        image: "assets/img7.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song8.mp3",
        image: "assets/img8.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song9.mp3",
        image: "assets/img9.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song10.mp3",
        image: "assets/img10.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song11.mp3",
        image: "assets/img11.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song12.mp3",
        image: "assets/img12.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song13.mp3",
        image: "assets/img13.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song14.mp3",
        image: "assets/img14.jpg"
    },
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song15.mp3",
        image: "assets/img15.jpg"
    },
    
    {
        title: "Song Three",
        artist: "Artist C",
        file: "assets/song16.mp3",
        image: "assets/img16.jpg"
    },
    // Add more songs here
];

let audio = new Audio();
let index = 0;

// -------- Load Song ----------
function loadSong(i) {
    audio.src = songs[i].file;
    document.getElementById("title").innerText = songs[i].title;
    document.getElementById("artist").innerText = songs[i].artist;
    document.getElementById("albumArt").src = songs[i].image;
}

// Load first song
loadSong(index);
renderPlaylist();
loadFavorites();
loadRecent();

// -------- PLAY / PAUSE ----------
function playPause() {
    let btn = document.getElementById("playBtn");
    if (audio.paused) {
        audio.play();
        btn.innerText = "⏸";
    } else {
        audio.pause();
        btn.innerText = "▶";
    }
}

// -------- NEXT SONG ----------
function nextSong() {
    index = (index + 1) % songs.length;
    loadSong(index);
    audio.play();
    saveRecent(songs[index]);
}

// -------- PREVIOUS SONG ----------
function prevSong() {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    audio.play();
}

// -------- SEEK BAR ----------
audio.addEventListener("timeupdate", () => {
    let seek = document.getElementById("seekBar");
    seek.value = (audio.currentTime / audio.duration) * 100;

    document.getElementById("currentTime").innerText =
        formatTime(audio.currentTime);
    document.getElementById("duration").innerText =
        formatTime(audio.duration);
});

document.getElementById("seekBar").addEventListener("input", (e) => {
    audio.currentTime = (e.target.value / 100) * audio.duration;
});

// -------- VOLUME ----------
document.getElementById("volumeControl").addEventListener("input", (e) => {
    audio.volume = e.target.value;
});

// -------- FORMAT TIME ----------
function formatTime(sec) {
    if (isNaN(sec)) return "00:00";
    let m = Math.floor(sec / 60);
    let s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
}

// -------- PLAYLIST ----------
function renderPlaylist() {
    let list = document.getElementById("playlist");
    list.innerHTML = "";

    songs.forEach((s, i) => {
        let li = document.createElement("li");
        li.innerText = s.title;
        li.onclick = () => {
            index = i;
            loadSong(i);
            audio.play();
            saveRecent(songs[i]);
        };
        list.appendChild(li);
    });
}

// -------- FAVORITES (LocalStorage) ----------
function saveFavorite(song) {
    let fav = JSON.parse(localStorage.getItem("favorites")) || [];
    fav.push(song);
    localStorage.setItem("favorites", JSON.stringify(fav));
}

function loadFavorites() {
    let fav = JSON.parse(localStorage.getItem("favorites")) || [];
    let list = document.getElementById("favoritesList");
    list.innerHTML = "";

    fav.forEach(s => {
        let li = document.createElement("li");
        li.innerText = s.title;
        list.appendChild(li);
    });
}

// -------- RECENTLY PLAYED ----------
function saveRecent(song) {
    let recent = JSON.parse(localStorage.getItem("recent")) || [];
    recent.unshift(song);
    recent = recent.slice(0, 10);
    localStorage.setItem("recent", JSON.stringify(recent));
    loadRecent();
}

function loadRecent() {
    let recent = JSON.parse(localStorage.getItem("recent")) || [];
    let list = document.getElementById("recentList");
    list.innerHTML = "";

    recent.forEach(s => {
        let li = document.createElement("li");
        li.innerText = s.title;
        list.appendChild(li);
    });
}

// -------- SEARCH ----------
function searchSong() {
    let input = document.getElementById("searchBar").value.toLowerCase();
    let list = document.getElementById("playlist").getElementsByTagName("li");

    [...list].forEach(li => {
        li.style.display = li.innerText.toLowerCase().includes(input)
            ? "block"
            : "none";
    });
}

// -------- VOICE SEARCH ----------
const voiceBtn = document.getElementById("voiceBtn");
const recognition = new(window.SpeechRecognition || window.webkitSpeechRecognition)();

voiceBtn.onclick = () => {
    recognition.start();
};

recognition.onresult = (e) => {
    document.getElementById("searchBar").value = e.results[0][0].transcript;
    searchSong();
};
