// HTML for each screen. These functions only build markup; app.js handles behaviour.
import { isFirebaseConfigured } from './firebase-config.js';
import { products } from './products.js';

// Brand mark and name, used on every screen
const logo = (light = false) => `
  <a class="brand ${light ? 'brand-light' : ''}" href="#home" aria-label="LOTA home">
    <svg class="brand-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="21" cy="21" r="16" stroke="currentColor" stroke-width="2.2" stroke-dasharray="2.3 2.1"/>
      <circle cx="21" cy="21" r="10.5" stroke="currentColor" stroke-width="1.7"/>
      <path d="M21 5v32M5 21h32M10 10l22 22M32 10 10 32M21 37c4 5 10 6 17 4" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>
      <path d="M37 41c3-1 5-3 7-6" stroke="#E3A72F" stroke-width="2" stroke-linecap="round"/>
    </svg>
    <span>LOTA<span class="brand-dot">.</span></span>
  </a>`;

// Makes error text safe to place inside HTML
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
}

export function splashMarkup() {
  return `
    <div class="splash" id="splash">
      <div class="splash-orb orb-one">
      </div>
      <div class="splash-orb orb-two">
      </div>
      <div class="splash-content">${logo(true)}
        <p class="eyebrow splash-eyebrow">HANDMADE WITH LOVE</p>
        <h1>made loop<br><em>by loop</em></h1><span class="splash-thread"></span>
        <p class="splash-note">A little art, a lot of love.</p>
      </div>
    </div>
  `;
}

export function authMarkup({ authMode, authBusy, authError }) {
  const isSignup = authMode === 'signup';
  return `
    <main class="auth-screen">
      <div class="auth-art">
        <div class="auth-art-wash">
        </div>
        <div class="auth-art-copy">
          <p class="eyebrow">A LITTLE SOMETHING HANDMADE</p>
          <h1>Every loop<br>holds a <em>little love.</em></h1>
          <p>Thoughtful pieces, made slowly and made with heart.</p><span class="auth-doodle">♡</span>
        </div>
        <div class="auth-art-caption">MADE LOOP BY LOOP · LOTA
        </div>
      </div>
      <section class="auth-panel">
        <a class="back-link" href="#" id="welcome-link">← <span>Welcome</span></a>
        <div class="auth-box">${logo()}
          <p class="eyebrow auth-kicker">YOUR LITTLE CORNER OF LOTA</p>
          <h2>${isSignup ? 'Create your account' : 'Welcome back'}</h2>
          <p class="muted">${isSignup ? 'Make yourself at home.' : 'Come on in. There’s something lovely to see.'}</p>
          <form class="auth-form" id="auth-form">
            <label>Email address<input id="email" type="email" placeholder="you@example.com" autocomplete="email" required></label>
            <label>Password<input id="password" type="password" placeholder="At least 6 characters" minlength="6" autocomplete="${isSignup ? 'new-password' : 'current-password'}" required></label>
            <button class="button button-primary full" type="submit" ${authBusy ? 'disabled' : ''}>${authBusy ? 'Please wait…' : isSignup ? 'Create account' : 'Sign in'} <span>→</span></button>
          </form>
          <div class="auth-switch">${isSignup ? 'Already have an account?' : 'New around here?'}
            <button id="switch-auth">${isSignup ? 'Sign in' : 'Create an account'}</button>
          </div>
          <div class="or-line"><span></span>or continue with<span></span>
          </div>
          <button class="button button-outline full" id="google-button" type="button" ${authBusy ? 'disabled' : ''}><span class="google-g">G</span> Continue with Google</button>
          <button class="guest-button" id="guest-button" type="button">Continue as guest <span>→</span></button> ${
            authError
              ? `
          <p class="auth-error" role="alert">${escapeHTML(authError)}</p>`
              : ''
          } ${!isFirebaseConfigured ? '<p class="demo-note">Demo preview is ready. Add your Firebase web configuration when you want to activate real sign-in.</p>' : ''}
          <p class="auth-legal">By continuing, you agree to keep things kind and lovely.</p>
        </div>
        <p class="auth-bottom">© LOTA · MADE LOOP BY LOOP</p>
      </section>
    </main>
  `;
}

export function productMarkup(p, i) {
  return `
    <article class="product-card product-${p.tone}">
      <div class="product-art art-${p.shape}">
        <img class="product-photo" src="public/images/products/${p.image}" alt="${p.name}"><span class="product-index">0${i + 1}</span><span class="product-art-shape"></span>
      </div>
      <div class="product-info">
        <div>
          <h3>${p.name}</h3>
          <p>${p.note}</p>
        </div><strong>${p.price}</strong>
      </div>
    </article>
  `;
}

export function siteMarkup({ menuOpen, currentUser }) {
  return `
    <div class="site-shell">
      <header class="site-header">${logo()}
        <nav class="${menuOpen ? 'nav-open' : ''}" id="main-nav">
          <button class="nav-active" data-go="home">Home</button>
          <button data-go="shop">Shop</button>
          <button data-go="story">Our story</button>
        </nav>
        <div class="header-actions">
          <button class="header-order" data-go="shop">Explore pieces <span>↗</span></button>
          <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation">${menuOpen ? '×' : '☰'}</button>
        </div>
      </header>
      <main>
        <section id="home" class="hero-section">
          <div class="hero-background">
          </div>
          <div class="hero-overlay">
          </div>
          <div class="hero-content"><span class="eyebrow hero-eyebrow"><span></span> HANDMADE WITH LOVE <span></span></span>
            <p class="hero-pretitle">A little art, a lot of heart.</p>
            <h1>Little loops,<br><em>big feelings.</em></h1>
            <p class="hero-description">Thoughtfully handmade, one loop at a time. Find something lovely to keep close.</p>
            <button class="button button-primary" data-go="shop">Explore the collection <span>→</span></button>
            <div class="hero-note"><span class="note-line"></span> made loop by loop <span class="note-heart">♡</span>
            </div>
          </div>
          <div class="hero-stamp"><span>MADE WITH</span><span>♡</span><span>CARE</span>
          </div>
          <div class="hero-scroll">SCROLL TO EXPLORE <span></span>
          </div>
          <div class="hero-float hero-float-one">✳
          </div>
          <div class="hero-float hero-float-two">♡
          </div>
        </section>
        <section class="intro-strip">
          <p>Small stitches. <em>Big stories.</em> Pieces made to make you feel something.</p><span>✳</span>
        </section>
        <section id="shop" class="shop-section section-pad">
          <div class="section-heading">
            <div>
              <p class="eyebrow">A FEW LOVELY THINGS</p>
              <h2>Made to be <em>kept.</em></h2>
            </div>
            <p class="section-aside">A little collection of handmade favourites, each with its own personality.</p>
          </div>
          <div class="product-grid">${products.map(productMarkup).join('')}
          </div>
          <p class="placeholder-hint"><span></span> Sample products and prices for the website preview. Replace these with your real product details.</p>
        </section>
        <section class="story-section" id="story">
          <div class="story-art">
            <div class="story-arch">
              <img class="story-photo" src="public/images/story/crochet-hooks.png" alt="Colourful crochet hooks arranged with yarn">
            </div>
            <img class="story-yarn-photo" src="public/images/story/yarn-balls.png" alt="Purple and multicoloured yarn balls"><span class="story-scribble">made<br>with love ♡</span><span class="story-flower">✿</span>
          </div>
          <div class="story-copy">
            <p class="eyebrow">A NOTE FROM LOTA</p>
            <h2>There’s beauty<br>in the <em>little things.</em></h2>
            <p>Every piece begins with a simple loop and grows into something special. LOTA celebrates the time, care and creativity tucked into handmade things.</p>
            <p>Made slowly. Made thoughtfully. Made loop by loop.</p>
            <button class="text-link" data-go="footer">A little more about us <span>↗</span></button>
          </div>
        </section>
        <section class="closing-section">
          <div class="closing-yarn">〰
          </div>
          <p class="eyebrow">THANK YOU FOR STOPPING BY</p>
          <h2>Keep a little<br><em>handmade joy.</em></h2>
          <button class="button button-light" data-go="shop">Wander through the shop <span>→</span></button><span class="closing-flower">✿</span>
        </section>
      </main>
      <footer id="footer" class="site-footer">
        <div class="footer-main">
          <div>${logo(true)}
            <p>Handmade with love.<br>Made loop by loop.</p>
          </div>
          <div class="footer-links"><span class="eyebrow">EXPLORE</span>
            <button data-go="home">Home</button>
            <button data-go="shop">Shop</button>
            <button data-go="story">Our story</button>
          </div>
          <div class="footer-links"><span class="eyebrow">SAY HELLO</span>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">◎ Instagram</a>
            <button id="sign-out">Sign out</button>
          </div>
          <div class="footer-mark">LOTA<span>.</span>
          </div>
        </div>
        <div class="footer-bottom"><span>© ${new Date().getFullYear()} LOTA · MADE LOOP BY LOOP</span><span>CRAFTED WITH CARE ♡</span>
        </div>
      </footer>
      <button class="back-top" aria-label="Back to top" data-go="home">↑</button> ${currentUser?.demo ? '<div class="demo-pill">DEMO PREVIEW · GUEST</div>' : ''}
    </div>
  `;
}
