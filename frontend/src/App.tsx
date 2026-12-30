import { useMemo, useState, type CSSProperties } from 'react'
import './App.css'

type Auction = {
  id: number
  title: string
  category: string
  currentBid: number
  bids: number
  timeLeft: string
  accent: string
  emblem: string
}

const auctions: Auction[] = [
  { id: 1, title: 'Charizard Base Set', category: 'Pokemon', currentBid: 820000, bids: 18, timeLeft: '02h 14m', accent: '#e6b8a2', emblem: 'CH' },
  { id: 2, title: 'Blue-Eyes White Dragon', category: 'Yu-Gi-Oh!', currentBid: 640000, bids: 12, timeLeft: '05h 42m', accent: '#b8c5d6', emblem: 'BE' },
  { id: 3, title: 'Michael Jordan Rookie', category: 'Sports', currentBid: 1250000, bids: 31, timeLeft: '08h 06m', accent: '#d9c7a9', emblem: 'MJ' },
  { id: 4, title: 'One Piece - Manga Promo', category: 'Manga', currentBid: 390000, bids: 9, timeLeft: '11h 28m', accent: '#c8cbbf', emblem: 'OP' },
]

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(value)

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filteredAuctions = useMemo(() => {
    const query = search.trim().toLowerCase()
    return auctions.filter((auction) => {
      const matchesSearch = !query || auction.title.toLowerCase().includes(query)
      const matchesCategory = category === 'All' || auction.category === category
      return matchesSearch && matchesCategory
    })
  }, [category, search])

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Artivo trang chu">
          <span className="brand-mark">A</span>
          <span>Artivo</span>
        </a>
        <nav className="main-nav" aria-label="Dieu huong chinh">
          <a className="active" href="#">Explore</a>
          <a href="#auctions">Live auctions</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label="Thong bao">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>
          </button>
          <button className="login-button" type="button">Sign in</button>
          <button className="primary-button" type="button">Sell an item</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">Curated collectibles marketplace</p>
            <h1>Discover your next<br /><em>great find.</em></h1>
            <p className="hero-copy">Bid on authentic, hand-selected collectibles from trusted sellers around the world.</p>
          </div>
          <div className="hero-art" aria-label="Featured collectible">
            <div className="art-frame">
              <span className="art-card">ART</span>
              <span className="art-sparkle">+ 1</span>
            </div>
          </div>
        </section>

        <section className="search-panel" aria-label="Tim kiem dau gia">
          <label className="search-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for cards, comics, sports..."
              aria-label="Tim kiem"
            />
          </label>
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Loc theo danh muc">
            <option>All</option>
            <option>Pokemon</option>
            <option>Yu-Gi-Oh!</option>
            <option>Sports</option>
            <option>Manga</option>
          </select>
        </section>

        <section className="auction-section" id="auctions">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Live now</p>
              <h2>Trending auctions</h2>
            </div>
            <a href="#">View all auctions <span aria-hidden="true">-&gt;</span></a>
          </div>

          {filteredAuctions.length > 0 ? (
            <div className="auction-grid">
              {filteredAuctions.map((auction) => (
                <article className="auction-card" key={auction.id}>
                  <div className="card-image" style={{ '--card-accent': auction.accent } as CSSProperties}>
                    <span className="category-tag">{auction.category}</span>
                    <button className="favorite-button" type="button" aria-label={`Luu ${auction.title}`}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg>
                    </button>
                    <div className="collectible-emblem">{auction.emblem}</div>
                  </div>
                  <div className="card-content">
                    <h3>{auction.title}</h3>
                    <div className="bid-row">
                      <div>
                        <span>Current bid</span>
                        <strong>{formatCurrency(auction.currentBid)}</strong>
                      </div>
                      <span className="bid-count">{auction.bids} bids</span>
                    </div>
                    <div className="time-row">
                      <span>Ends in</span>
                      <strong>{auction.timeLeft}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">No auctions match your search.</div>
          )}
        </section>

        <section className="how-it-works" id="how-it-works">
          <p className="eyebrow">Simple and transparent</p>
          <h2>Bid with confidence</h2>
          <div className="steps">
            <div><span>01</span><h3>Find a collectible</h3><p>Browse curated cards and collectibles.</p></div>
            <div><span>02</span><h3>Place your bid</h3><p>Use the server time and live auction price.</p></div>
            <div><span>03</span><h3>Follow the result</h3><p>Demo confirmations keep transactions risk-free.</p></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <p>Bid on your next remarkable collectible with Artivo.</p>
          <div className="footer-actions">
            <button className="footer-login" type="button">Log in</button>
            <button className="footer-join" type="button">Join</button>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h2>Company</h2>
            <a href="#">About Artivo</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#auctions">Live Auctions</a>
            <a href="#">Project Reviews</a>
          </div>

          <div className="footer-column">
            <h2>Bidding</h2>
            <a href="#auctions">Browse Auctions</a>
            <a href="#how-it-works">Bid Safely</a>
            <a href="#">Auction Calendar</a>
            <a href="#">Auction Results</a>
          </div>

          <div className="footer-column">
            <h2>Selling</h2>
            <a href="#">Seller Sign-In</a>
            <a href="#">Why Sell</a>
            <a href="#">Become a Seller</a>
            <a href="#">Seller Resource Center</a>
            <a href="#">Consign an Item</a>
          </div>

          <div className="footer-column">
            <h2>Help Center</h2>
            <a href="#">Get Help</a>
            <a href="#">Send Feedback</a>
          </div>

          <div className="footer-column footer-connect">
            <h2>FPT University</h2>
            <p>Cần Thơ Campus</p>
            <address>
              600 Nguyễn Văn Cừ (nối dài),<br />
              An Bình, Cần Thơ
            </address>
            <a className="footer-phone" href="tel:+842927303636">(0292) 730 3636</a>
            
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Artivo. All Rights Reserved.</p>
          
        </div>
      </footer>
    </div>
  )
}

export default App
