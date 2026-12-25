
import { useState } from "react";
import "./index.css";

const songs = [
  { id: 1, title: "Starboy", artist: "The Weeknd", album: "Starboy", duration: "3:50", color: "cover1", emoji: "🌌" },
  { id: 2, title: "FE!N", artist: "Travis Scott", album: "UTOPIA", duration: "3:11", color: "cover2", emoji: "🔥" },
  { id: 3, title: "One Of The Girls", artist: "The Weeknd, JENNIE", album: "The Idol", duration: "4:04", color: "cover3", emoji: "🌹" },
  { id: 4, title: "Sweater Weather", artist: "The Neighbourhood", album: "I Love You.", duration: "4:00", color: "cover4", emoji: "🌫️" },
  { id: 5, title: "After Hours", artist: "The Weeknd", album: "After Hours", duration: "6:01", color: "cover5", emoji: "🌃" },
  { id: 6, title: "505", artist: "Arctic Monkeys", album: "Favourite Worst Nightmare", duration: "4:13", color: "cover6", emoji: "🌙" },
];

const playlists = [
  { title: "Daily Mix 1", desc: "The Weeknd, Travis Scott and more", emoji: "🎧", color: "cover1" },
  { title: "Late Night Vibes", desc: "Music for late night drives.", emoji: "🌃", color: "cover5" },
  { title: "Chill Hits", desc: "Relax and enjoy the moment.", emoji: "☁️", color: "cover4" },
  { title: "My Favorites", desc: "Your favorite tracks.", emoji: "❤️", color: "cover3" },
];

function Icon({ name, size = 21 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-8h6v8" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    library: <><path d="M4 4v16M9 4v16M14 5l4 14" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    play: <path d="m8 5 12 7-12 7z" fill="currentColor" />,
    pause: <><path d="M8 5h3v14H8z" fill="currentColor" /><path d="M15 5h3v14h-3z" fill="currentColor" /></>,
    next: <><path d="m5 5 11 7-11 7z" fill="currentColor" /><path d="M19 5v14" /></>,
    prev: <><path d="m19 5-11 7 11 7z" fill="currentColor" /><path d="M5 5v14" /></>,
    shuffle: <><path d="m18 14 4 4-4 4M18 2l4 4-4 4M2 18h2c5 0 7-12 12-12h6M2 6h2c2 0 3 2 4 4M14 18c1-1 2-2 4-2h4" /></>,
    repeat: <><path d="m17 2 4 4-4 4" /><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4" /><path d="M21 13v2a3 3 0 0 1-3 3H3" /></>,
    volume: <><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15 9a5 5 0 0 1 0 6M18 5a10 10 0 0 1 0 14" /></>,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="19" cy="12" r="1" fill="currentColor" /></>,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export default function App() {
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState([]);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Home");
  const [progress, setProgress] = useState(35);

  const filteredSongs = songs.filter(song =>
    `${song.title} ${song.artist}`.toLowerCase().includes(query.toLowerCase())
  );

  function playSong(song) {
    setCurrentSong(song);
    setPlaying(true);
    setProgress(0);
  }

  function toggleLike(id) {
    setLiked(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }

  function nextSong() {
    const index = songs.findIndex(s => s.id === currentSong.id);
    playSong(songs[(index + 1) % songs.length]);
  }

  function previousSong() {
    const index = songs.findIndex(s => s.id === currentSong.id);
    playSong(songs[(index - 1 + songs.length) % songs.length]);
  }

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          <span className="spotify-icon">◉</span>
          spotify
        </div>

        <nav className="main-nav">
          <button className={activeTab === "Home" ? "active" : ""}
            onClick={() => setActiveTab("Home")}>
            <Icon name="home" /> Home
          </button>
          <button className={activeTab === "Search" ? "active" : ""}
            onClick={() => setActiveTab("Search")}>
            <Icon name="search" /> Search
          </button>
        </nav>

        <div className="library-heading">
          <button className="library-title" onClick={() => setActiveTab("Your Library")}>
            <Icon name="library" /> Your Library
          </button>
          <button className="icon-button" aria-label="Add playlist">
            <Icon name="plus" />
          </button>
        </div>

        <div className="library-filters">
          <span>Playlists</span>
          <span>Artists</span>
        </div>

        <div className="sidebar-playlists">
          {playlists.map((p, i) => (
            <div className="sidebar-item" key={p.title}>
              <div className={`mini-cover ${p.color}`}>{p.emoji}</div>
              <div>
                <p>{p.title}</p>
                <small>{i === 3 ? "Playlist" : "Playlist • Spotify"}</small>
              </div>
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <a href="#legal">Legal</a>
          <a href="#privacy">Privacy</a>
          <a href="#cookies">Cookies</a>
          <p>© 2026 Spotify UI Concept</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <header className="topbar">
          <div className="navigation-buttons">
            <button className="round-button">‹</button>
            <button className="round-button">›</button>
          </div>

          <div className="top-actions">
            <button className="premium-btn">Explore Premium</button>
            <button className="install-btn">↓ Install App</button>
            <div className="avatar">B</div>
          </div>
        </header>

        <div className="content-scroll">

          {activeTab === "Home" || activeTab === "Your Library" ? (
            <>
              <section className="greeting">
                <p className="eyebrow">YOUR MUSIC. YOUR WORLD.</p>
                <h1>Good afternoon.</h1>
                <p>Here's something you'll love today.</p>
              </section>

              <section className="quick-grid">
                {playlists.map((p) => (
                  <div className="quick-card" key={p.title}
                    onClick={() => playSong(songs[0])}>
                    <div className={`quick-image ${p.color}`}>{p.emoji}</div>
                    <span>{p.title}</span>
                    <button className="quick-play">
                      <Icon name="play" size={19} />
                    </button>
                  </div>
                ))}
              </section>

              <section className="section">
                <div className="section-header">
                  <div>
                    <p className="eyebrow">MADE FOR YOU</p>
                    <h2>Discover something new</h2>
                  </div>
                  <button className="show-all">Show all</button>
                </div>

                <div className="album-grid">
                  {playlists.map((p) => (
                    <div className="album-card" key={p.title}
                      onClick={() => playSong(songs[0])}>
                      <div className={`album-art ${p.color}`}>
                        <span>{p.emoji}</span>
                        <button className="album-play">
                          <Icon name="play" size={22} />
                        </button>
                      </div>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <section className="search-section">
              <p className="eyebrow">FIND YOUR SOUND</p>
              <h1>{activeTab === "Search" ? "Search" : "Your Library"}</h1>
              <div className="search-box">
                <Icon name="search" size={23} />
                <input value={query} onChange={e => setQuery(e.target.value)}
                  placeholder="What do you want to listen to?" />
              </div>
              <h2>Search results</h2>
              {filteredSongs.map((song, i) => (
                <div className="track-row" key={song.id} onClick={() => playSong(song)}>
                  <span className="track-number">{i + 1}</span>
                  <div className={`track-cover ${song.color}`}>{song.emoji}</div>
                  <div className="track-info">
                    <h4>{song.title}</h4>
                    <p>{song.artist}</p>
                  </div>
                  <span className="track-album">{song.album}</span>
                  <button className="like-button" onClick={e => {
                    e.stopPropagation();
                    toggleLike(song.id);
                  }}>
                    <Icon name="heart" size={18} />
                  </button>
                  <span className="track-duration">{song.duration}</span>
                </div>
              ))}
            </section>
          )}

          <section className="section popular-section">
            <div className="section-header">
              <div>
                <p className="eyebrow">YOUR ROTATION</p>
                <h2>Popular tracks</h2>
              </div>
              <button className="show-all" onClick={() => setActiveTab("Search")}>See all</button>
            </div>

            <div className="track-list">
              {songs.map((song, i) => (
                <div className="track-row" key={song.id}
                  onClick={() => playSong(song)}>
                  <span className="track-number">
                    {currentSong.id === song.id && playing
                      ? <span className="playing-indicator">♫</span> : i + 1}
                  </span>
                  <div className={`track-cover ${song.color}`}>{song.emoji}</div>
                  <div className="track-info">
                    <h4 className={currentSong.id === song.id ? "green-text" : ""}>{song.title}</h4>
                    <p>{song.artist}</p>
                  </div>
                  <span className="track-album">{song.album}</span>
                  <button className={`like-button ${liked.includes(song.id) ? "liked" : ""}`}
                    onClick={e => {
                      e.stopPropagation();
                      toggleLike(song.id);
                    }}>
                    <Icon name="heart" size={18} />
                  </button>
                  <span className="track-duration">{song.duration}</span>
                </div>
              ))}
            </div>
          </section>

          <footer className="main-footer">
            <div><h3>Spotify</h3><p>Music for every moment.</p></div>
            <p>Made with React & CSS · 2026</p>
          </footer>
        </div>
      </main>

      {/* MUSIC PLAYER */}
      <footer className="player">
        <div className="now-playing">
          <div className={`player-cover ${currentSong.color}`}>
            {currentSong.emoji}
          </div>
          <div className="now-info">
            <h4>{currentSong.title}</h4>
            <p>{currentSong.artist}</p>
          </div>
          <button className={`like-button ${liked.includes(currentSong.id) ? "liked" : ""}`}
            onClick={() => toggleLike(currentSong.id)}>
            <Icon name="heart" size={19} />
          </button>
        </div>

        <div className="player-center">
          <div className="player-controls">
            <button><Icon name="shuffle" size={17} /></button>
            <button onClick={previousSong}><Icon name="prev" size={20} /></button>
            <button className="main-play" onClick={() => setPlaying(!playing)}>
              <Icon name={playing ? "pause" : "play"} size={20} />
            </button>
            <button onClick={nextSong}><Icon name="next" size={20} /></button>
            <button><Icon name="repeat" size={17} /></button>
          </div>
          <div className="progress-container">
            <span>1:24</span>
            <input type="range" min="0" max="100" value={progress}
              onChange={e => setProgress(Number(e.target.value))} />
            <span>{currentSong.duration}</span>
          </div>
        </div>

        <div className="player-extra">
          <Icon name="volume" size={19} />
          <input type="range" min="0" max="100" defaultValue="70" />
          <Icon name="more" size={21} />
        </div>
      </footer>
    </div>
  );
}
