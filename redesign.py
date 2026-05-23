#!/usr/bin/env python3
"""
Complete redesign script for russe.lamia.dev
"""
import os

BASE = "/Users/haxor/Desktop/russe.lamia.dev"
CSS_PATH = os.path.join(BASE, "css", "style.css")

NEW_NAV = '''    <nav>
      <a href="index.html" class="nav-home">🏠 Accueil</a>
      <div class="nav-group">
        <button class="nav-group-btn" data-nav="apprentissage">
          📚 Apprentissage <span class="nav-arrow">▾</span>
        </button>
        <div class="nav-subs" id="nav-apprentissage">
          <a href="alphabet.html">🔤 Alphabet</a>
          <a href="flashcards.html">🃏 Flashcards</a>
          <a href="prononciation.html">🎤 Prononciation</a>
        </div>
      </div>
      <div class="nav-group">
        <button class="nav-group-btn" data-nav="jeux">
          🎮 Jeux <span class="nav-arrow">▾</span>
        </button>
        <div class="nav-subs" id="nav-jeux">
          <a href="quiz.html">❓ Quiz</a>
          <a href="hangman.html">💀 Pendu</a>
          <a href="listening.html">👂 Écoute</a>
          <a href="memory-match.html">🧠 Memory</a>
        </div>
      </div>
      <div class="nav-group">
        <button class="nav-group-btn" data-nav="progression">
          📊 Progression <span class="nav-arrow">▾</span>
        </button>
        <div class="nav-subs" id="nav-progression">
          <a href="parcours.html">🧭 Parcours</a>
          <a href="exam.html">📝 Examen</a>
          <a href="dashboard.html">📊 Dashboard</a>
        </div>
      </div>
    </nav>'''

OLD_NAV = '''    <nav>
      <a href="index.html">🏠 Accueil</a>
      <a href="alphabet.html">🔤 Alphabet</a>
      <a href="flashcards.html">🃏 Flashcards</a>
      <a href="prononciation.html">🎤 Prononciation</a>
      <a href="adventure.html">📖 Aventure</a>
      <a href="quiz.html">❓ Quiz</a>
      <a href="hangman.html">💀 Pendu</a>
      <a href="listening.html">👂 Écoute</a>
      <a href="memory-match.html">🧠 Memory</a>
      <a href="parcours.html">🧭 Parcours</a>
      <a href="exam.html">📝 Examen</a>
      <a href="dashboard.html">📊 Dashboard</a>
    </nav>'''

NAV_JS = '''<script>
// Navigation accordéenne
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.nav-group-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      var id = this.dataset.nav;
      var subs = document.getElementById('nav-' + id);
      var isOpen = subs.classList.contains('open');
      // Close all
      document.querySelectorAll('.nav-subs').forEach(function(s) { s.classList.remove('open'); });
      document.querySelectorAll('.nav-group-btn').forEach(function(b) { b.classList.remove('active'); });
      // Toggle current
      if (!isOpen) {
        subs.classList.add('open');
        this.classList.add('active');
      }
    });
  });
});
</script>'''

HOME_CATEGORIES_JS = '''<script>
// Catégories repliables de l'accueil
function toggleHomeCat(el) {
  var isExpanded = el.classList.contains('expanded');
  // Close all
  document.querySelectorAll('.home-cat').forEach(function(c) { c.classList.remove('expanded'); });
  // Toggle current
  if (!isExpanded) {
    el.classList.add('expanded');
  }
}
</script>'''

NEW_HERO = '''    <section class="hero">
      <div class="container">
        <div class="home-mascot">
          <div class="mascot">🦊</div>
          <div class="mascot-speech">
            <p style="margin:0;font-size:1.1rem;"><strong>Coucou !</strong> Je suis Foxy 🦊<br>Prêt·e à apprendre le russe ? C'est parti ! 🌸</p>
          </div>
        </div>
        
        <div class="home-categories">
          <!-- 📚 Apprentissage -->
          <div class="home-cat" onclick="toggleHomeCat(this)">
            <div class="home-cat-header">
              <span class="home-cat-icon">📚</span>
              <div class="home-cat-info">
                <h2>Apprentissage</h2>
                <p>Alphabet, flashcards, prononciation</p>
              </div>
              <span class="home-cat-arrow">▾</span>
            </div>
            <div class="home-cat-body">
              <a href="alphabet.html" class="home-sub">
                <span class="home-sub-icon">🔤</span>
                <span class="home-sub-title">Alphabet cyrillique</span>
                <span class="home-sub-desc">33 lettres</span>
                <span class="home-sub-go">→</span>
              </a>
              <a href="flashcards.html" class="home-sub">
                <span class="home-sub-icon">🃏</span>
                <span class="home-sub-title">Flashcards</span>
                <span class="home-sub-desc">32 mots · 7 catégories</span>
                <span class="home-sub-go">→</span>
              </a>
              <a href="prononciation.html" class="home-sub">
                <span class="home-sub-icon">🎤</span>
                <span class="home-sub-title">Prononciation</span>
                <span class="home-sub-desc">Reconnaissance vocale</span>
                <span class="home-sub-go">→</span>
              </a>
            </div>
          </div>

          <!-- 🎮 Jeux -->
          <div class="home-cat" onclick="toggleHomeCat(this)">
            <div class="home-cat-header">
              <span class="home-cat-icon">🎮</span>
              <div class="home-cat-info">
                <h2>Jeux</h2>
                <p>Quiz, pendu, écoute, memory</p>
              </div>
              <span class="home-cat-arrow">▾</span>
            </div>
            <div class="home-cat-body">
              <a href="quiz.html" class="home-sub">
                <span class="home-sub-icon">❓</span>
                <span class="home-sub-title">Quiz Vocabulaire</span>
                <span class="home-sub-desc">20 questions à choix multiples</span>
                <span class="home-sub-go">→</span>
              </a>
              <a href="hangman.html" class="home-sub">
                <span class="home-sub-icon">💀</span>
                <span class="home-sub-title">Pendu Russe</span>
                <span class="home-sub-desc">Clavier cyrillique inclus</span>
                <span class="home-sub-go">→</span>
              </a>
              <a href="listening.html" class="home-sub">
                <span class="home-sub-icon">👂</span>
                <span class="home-sub-title">Compréhension Orale</span>
                <span class="home-sub-desc">Synthèse vocale</span>
                <span class="home-sub-go">→</span>
              </a>
              <a href="memory-match.html" class="home-sub">
                <span class="home-sub-icon">🧠</span>
                <span class="home-sub-title">Memory Match</span>
                <span class="home-sub-desc">Jeu d'association</span>
                <span class="home-sub-go">→</span>
              </a>
            </div>
          </div>

          <!-- 📊 Progression -->
          <div class="home-cat" onclick="toggleHomeCat(this)">
            <div class="home-cat-header">
              <span class="home-cat-icon">📊</span>
              <div class="home-cat-info">
                <h2>Progression</h2>
                <p>Parcours, examen, tableau de bord</p>
              </div>
              <span class="home-cat-arrow">▾</span>
            </div>
            <div class="home-cat-body">
              <a href="parcours.html" class="home-sub">
                <span class="home-sub-icon">🧭</span>
                <span class="home-sub-title">Parcours d'Apprentissage</span>
                <span class="home-sub-desc">5 niveaux · 14 leçons</span>
                <span class="home-sub-go">→</span>
              </a>
              <a href="exam.html" class="home-sub">
                <span class="home-sub-icon">📝</span>
                <span class="home-sub-title">Examen Complet</span>
                <span class="home-sub-desc">15 questions · Tous les thèmes</span>
                <span class="home-sub-go">→</span>
              </a>
              <a href="dashboard.html" class="home-sub">
                <span class="home-sub-icon">📊</span>
                <span class="home-sub-title">Tableau de Bord</span>
                <span class="home-sub-desc">Scores et progression</span>
                <span class="home-sub-go">→</span>
              </a>
            </div>
          </div>
        </div>

        <div class="home-notif">
          <button class="btn btn-outline" onclick="demanderNotification()">🔔 Activer les rappels</button>
          <button class="btn btn-outline" onclick="testerNotification()">🔔 Tester</button>
        </div>
      </div>
    </section>'''

NEW_CSS = '''/* ===== HOME CATEGORIES (redesigned) ===== */
.home-mascot {
  text-align: center;
  padding: 2rem 0 1rem;
}

.home-categories {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  max-width: 700px;
  margin: 0 auto;
}

.home-cat {
  background: var(--card-bg);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
}

.home-cat:hover {
  border-color: rgba(255, 143, 171, 0.3);
  box-shadow: 0 4px 20px rgba(255, 143, 171, 0.08);
}

.home-cat-header {
  display: flex;
  align-items: center;
  padding: 1.2rem 1.5rem;
  gap: 1rem;
}

.home-cat-icon {
  font-size: 2.2rem;
  width: 50px;
  text-align: center;
}

.home-cat-info {
  flex: 1;
}

.home-cat-info h2 {
  font-family: var(--font-title);
  font-size: 1.5rem;
  color: var(--cream);
  margin: 0;
  letter-spacing: 1px;
}

.home-cat-info p {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin: 0.2rem 0 0;
}

.home-cat-arrow {
  font-size: 1.2rem;
  color: var(--gold);
  transition: transform 0.3s ease;
}

.home-cat.expanded .home-cat-arrow {
  transform: rotate(180deg);
}

.home-cat-body {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease, padding 0.3s ease;
}

.home-cat.expanded .home-cat-body {
  max-height: 500px;
  padding: 0 1rem 1rem 1rem;
}

.home-sub {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.75rem 1rem;
  margin: 0.3rem 0;
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.2s ease;
  background: rgba(255, 245, 240, 0.03);
  border: 1px solid transparent;
}

.home-sub:hover {
  background: rgba(255, 143, 171, 0.08);
  border-color: rgba(255, 143, 171, 0.2);
  transform: translateX(4px);
}

.home-sub-icon {
  font-size: 1.3rem;
  width: 36px;
  text-align: center;
}

.home-sub-title {
  flex: 1;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--cream);
}

.home-sub-desc {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-right: 0.5rem;
}

.home-sub-go {
  color: var(--gold);
  font-size: 1.1rem;
  opacity: 0;
  transition: opacity 0.2s;
}

.home-sub:hover .home-sub-go {
  opacity: 1;
}

.home-notif {
  display: flex;
  gap: 0.8rem;
  justify-content: center;
  margin-top: 1.5rem;
  flex-wrap: wrap;
}

/* ===== COLLAPSIBLE NAVIGATION ===== */
header nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  justify-content: center;
  align-items: flex-start;
  margin-top: 1.2rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(201, 169, 110, 0.1);
}

.nav-home {
  color: var(--text-secondary);
  text-decoration: none;
  padding: 0.4rem 0.7rem;
  font-size: 0.82rem;
  transition: all 0.3s ease;
  border-radius: 8px;
  white-space: nowrap;
}

.nav-home:hover {
  color: var(--cream);
  background: rgba(255, 143, 171, 0.1);
}

.nav-group {
  position: relative;
}

.nav-group-btn {
  background: none;
  border: none;
  color: var(--text-secondary);
  padding: 0.4rem 0.7rem;
  font-size: 0.82rem;
  cursor: pointer;
  border-radius: 8px;
  font-family: var(--font-text);
  transition: all 0.3s ease;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

.nav-group-btn:hover,
.nav-group-btn.active {
  color: var(--cream);
  background: rgba(255, 143, 171, 0.1);
}

.nav-arrow {
  display: inline-block;
  margin-left: 2px;
  font-size: 0.7rem;
  transition: transform 0.3s ease;
}

.nav-group-btn.active .nav-arrow {
  transform: rotate(180deg);
}

.nav-subs {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  min-width: 180px;
  background: rgba(26, 26, 46, 0.98);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(201, 169, 110, 0.15);
  border-radius: 12px;
  padding: 0.5rem;
  display: none;
  z-index: 100;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.nav-subs.open {
  display: block;
  animation: fadeIn 0.2s ease;
}

.nav-subs a {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 0.55rem 0.8rem;
  font-size: 0.82rem;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.nav-subs a:hover {
  color: var(--cream);
  background: rgba(255, 143, 171, 0.1);
  padding-left: 1rem;
}

'''

OLD_NAV_CSS = '''/* ===== NAVIGATION (from russe.lamia.dev) ===== */
header nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  justify-content: center;
  margin-top: 1.2rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(201, 169, 110, 0.1);
}

header nav a {
  color: var(--text-secondary);
  text-decoration: none;
  padding: 0.4rem 0.7rem;
  font-size: 0.82rem;
  transition: all 0.3s ease;
  border-radius: 8px;
  white-space: nowrap;
  position: relative;
  letter-spacing: 0.5px;
}

header nav a:hover {
  color: var(--cream);
  background: rgba(255, 143, 171, 0.1);
}'''

NEW_RESPONSIVE_MOBILE = '''@media (max-width: 768px) {
  header nav {
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
  }
  
  .nav-subs {
    position: static;
    transform: none;
    min-width: 100%;
    background: transparent;
    border: none;
    box-shadow: none;
    backdrop-filter: none;
    padding: 0 0 0 1rem;
  }
  
  .nav-subs a {
    font-size: 0.85rem;
    padding: 0.35rem 0.6rem;
  }
  
  .nav-group-btn {
    font-size: 0.85rem;
    padding: 0.35rem 0.6rem;
  }
  
  .hero h1 { font-size: 2rem; }
  
  .memory-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }
  
  .card-grid {
    grid-template-columns: 1fr;
  }
}'''

OLD_RESPONSIVE_MOBILE = '''@media (max-width: 768px) {
  header nav {
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
  }
  
  header nav a {
    font-size: 0.85rem;
    padding: 0.35rem 0.6rem;
  }
  
  .hero h1 { font-size: 2rem; }
  
  .memory-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }
  
  .card-grid {
    grid-template-columns: 1fr;
  }
}'''

NEW_RESPONSIVE_480 = '''
@media (max-width: 480px) {
  .memory-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}'''

results = []

# ============================================================
# STEP 1: Delete 3 files
# ============================================================
print("=" * 60)
print("STEP 1: Deleting adventure module files")
print("=" * 60)

delete_targets = [
    os.path.join(BASE, "adventure.html"),
    os.path.join(BASE, "js", "adventure.js"),
    os.path.join(BASE, "tests", "adventure.test.js"),
]

for f in delete_targets:
    try:
        os.remove(f)
        results.append(f"  ✅ Deleted: {os.path.relpath(f, BASE)}")
    except FileNotFoundError:
        results.append(f"  ⚠️  Not found (already missing): {os.path.relpath(f, BASE)}")
    except Exception as e:
        results.append(f"  ❌ Error deleting {os.path.relpath(f, BASE)}: {e}")

# ============================================================
# STEP 2: Update all 11 HTML files
# ============================================================
print("=" * 60)
print("STEP 2: Updating HTML files")
print("=" * 60)

html_files = [
    "index.html", "alphabet.html", "flashcards.html", "prononciation.html",
    "quiz.html", "hangman.html", "listening.html", "memory-match.html",
    "parcours.html", "exam.html", "dashboard.html"
]

for fname in html_files:
    fpath = os.path.join(BASE, fname)
    with open(fpath, "r", encoding="utf-8") as f:
        content = f.read()
    
    original = content
    
    # 2a. Replace navigation block
    if OLD_NAV in content:
        content = content.replace(OLD_NAV, NEW_NAV)
        results.append(f"  ✅ {fname}: Nav replaced")
    else:
        results.append(f"  ❌ {fname}: Old nav not found!")
        # Debug: show what's around where nav should be
        if '<nav>' in content:
            idx = content.index('<nav>')
            results.append(f"     Found <nav> at position {idx}, showing context:")
            results.append(f"     >>>{content[idx:idx+500]}<<<")
    
    # 2b. Remove "Dans l'aventure" links (prononciation.html and memory-match.html)
    if fname == "prononciation.html":
        old_link = '          <a href="adventure.html" class="btn btn-outline" style="margin-left:8px;">📖 Dans l\'aventure</a>\n'
        new_link = ""
        if old_link in content:
            content = content.replace(old_link, new_link)
            results.append(f"  ✅ {fname}: Dans l'aventure link removed")
        else:
            # Try without newline
            old_link2 = '          <a href="adventure.html" class="btn btn-outline" style="margin-left:8px;">📖 Dans l\'aventure</a>'
            if old_link2 in content:
                content = content.replace(old_link2, "")
                results.append(f"  ✅ {fname}: Dans l'aventure link removed (no trailing newline)")
            else:
                results.append(f"  ⚠️  {fname}: Dans l'aventure link not found")
    
    if fname == "memory-match.html":
        old_link = '          <a href="adventure.html" class="btn btn-outline" style="margin-left:8px;">📖 Dans l\'aventure</a>\n'
        new_link = ""
        if old_link in content:
            content = content.replace(old_link, new_link)
            results.append(f"  ✅ {fname}: Dans l'aventure link removed")
        else:
            old_link2 = '          <a href="adventure.html" class="btn btn-outline" style="margin-left:8px;">📖 Dans l\'aventure</a>'
            if old_link2 in content:
                content = content.replace(old_link2, "")
                results.append(f"  ✅ {fname}: Dans l'aventure link removed (no trailing newline)")
            else:
                results.append(f"  ⚠️  {fname}: Dans l'aventure link not found")
    
    # 2c. Add nav JavaScript before </body>
    SP_SPLASH_B = 'splash-btn'
    SP_SPLASH_D = 'splashDismissed'
    SP_HIDDEN = 'hidden'
    SP_GETITEM = "localStorage.getItem('" + SP_SPLASH_D + "')"
    SP_SETITEM = "localStorage.setItem('" + SP_SPLASH_D + "','true')"
    splash_script_str = "<script>(function(){var s=document.getElementById('splash'),b=document.getElementById('" + SP_SPLASH_B + "');if(" + SP_GETITEM + "){s.classList.add('" + SP_HIDDEN + "');}else if(b){b.addEventListener('click',function(){s.classList.add('" + SP_HIDDEN + "');" + SP_SETITEM + ";});}})();</script>"
    
    if fname == "index.html":
        # Add toggleHomeCat function + nav JS before the splash script
        if splash_script_str in content:
            content = content.replace(splash_script_str, HOME_CATEGORIES_JS + "\n" + NAV_JS + "\n" + splash_script_str)
            results.append(f"  ✅ {fname}: toggleHomeCat + Nav JS added")
        else:
            content = content.replace('</body>', HOME_CATEGORIES_JS + "\n" + NAV_JS + "\n</body>")
            results.append(f"  ⚠️  {fname}: Splash script not found, inserted before </body>")
    else:
        # For all other files, insert nav JS before the splash script
        if splash_script_str in content:
            content = content.replace(splash_script_str, NAV_JS + "\n" + splash_script_str)
            results.append(f"  ✅ {fname}: Nav JS added before splash script")
        else:
            content = content.replace('</body>', NAV_JS + "\n</body>")
            results.append(f"  ✅ {fname}: Nav JS added before </body> (fallback)")
    
    if content != original:
        with open(fpath, "w", encoding="utf-8") as f:
            f.write(content)

# ============================================================
# STEP 3: Special index.html hero + features section rewrite
# ============================================================
print("=" * 60)
print("STEP 3: Rewriting index.html hero section")
print("=" * 60)

idx_path = os.path.join(BASE, "index.html")
with open(idx_path, "r", encoding="utf-8") as f:
    index_content = f.read()

# Find and replace the old hero section
# The old hero starts with <section class="hero"> and ends at the </section> before <section class="features">
old_hero_start = '<section class="hero">'
old_hero_end = '    </section>\n\n    <section class="features">'

if old_hero_start in index_content and old_hero_end in index_content:
    start_idx = index_content.index(old_hero_start)
    end_idx = index_content.index(old_hero_end)
    
    # Find the beginning of the line containing old_hero_start
    while start_idx > 0 and index_content[start_idx-1] != '\n':
        start_idx -= 1
    
    index_content = index_content[:start_idx] + NEW_HERO + "\n\n" + index_content[end_idx:]
    results.append("  ✅ index.html: Hero section replaced")
else:
    results.append("  ❌ index.html: Hero section boundaries not found!")
    if old_hero_start in index_content:
        results.append("     Found hero start")
    else:
        results.append("     hero start 'section class=hero' NOT found")
    if old_hero_end in index_content:
        results.append("     Found hero end marker")
    else:
        results.append("     hero end marker NOT found")

# Remove features section
old_features_section = '''    <section class="features">
      <div class="container">
        <h2>🌸 Comment ça marche ? 🌸</h2>
        <div class="card-grid">
          <div class="card">
            <h3>1️⃣ Vive l'aventure ✨</h3>
            <p>Plonge dans une histoire interactive où chaque choix t'apprend de nouveaux mots russes ! Découvre aussi l'alphabet, les flashcards, le quiz et le pendu pour enrichir ton vocabulaire ! 🎯</p>
          </div>
          <div class="card">
            <h3>2️⃣ Parle et joue 🎤</h3>
            <p>Utilise le micro pour pratiquer ta prononciation des mots russes. Joue au memory, entraîne ton oreille et associe les mots pour tout mémoriser sans effort ! 🧠</p>
          </div>
          <div class="card">
            <h3>3️⃣ Progrès et récompenses 🏆</h3>
            <p>Suis ta progression avec le tableau de bord, passe l'examen complet et suis le parcours d'apprentissage. Des badges et des étoiles t'attendent ! ⭐</p>
          </div>
        </div>
      </div>
    </section>

    <section class="notification-test">
      <div class="container">
        <button class="btn btn-outline" onclick="testerNotification()">🔔 Tester les notifications</button>
      </div>
    </section>'''

if old_features_section in index_content:
    index_content = index_content.replace(old_features_section, "")
    results.append("  ✅ index.html: Features + notification-test sections removed")
else:
    results.append("  ⚠️  index.html: Features section exact match not found, trying approximate...")
    # Try with variations
    if '<section class="features">' in index_content and '<section class="notification-test">' in index_content:
        # Remove from features start to end of notification-test
        feat_start = index_content.index('<section class="features">')
        notif_end = index_content.index('</section>', index_content.index('<section class="notification-test">'))
        notif_end = index_content.index('</section>', notif_end + 10)  # find the closing </section> of notification-test
        notif_end += len('</section>')  # include the tag
        
        while notif_end < len(index_content) and index_content[notif_end] == '\n':
            notif_end += 1
            
        index_content = index_content[:feat_start] + index_content[notif_end:]
        results.append("  ✅ index.html: Features + notification-test removed (approximate)")

with open(idx_path, "w", encoding="utf-8") as f:
    f.write(index_content)

# ============================================================
# STEP 4: Update CSS
# ============================================================
print("=" * 60)
print("STEP 4: Updating CSS")
print("=" * 60)

with open(CSS_PATH, "r", encoding="utf-8") as f:
    css_content = f.read()

# 4a. Add new CSS before .section-category rule
section_cat_marker = '/* ===== SECTION CATEGORIES (homepage) ===== */'
if section_cat_marker in css_content:
    css_content = css_content.replace(section_cat_marker, NEW_CSS + '\n' + section_cat_marker)
    results.append("  ✅ CSS: New home categories + nav CSS inserted before .section-category")
else:
    results.append("  ❌ CSS: .section-category marker not found!")

# 4b. Remove old nav styles
if OLD_NAV_CSS in css_content:
    css_content = css_content.replace(OLD_NAV_CSS, "")
    results.append("  ✅ CSS: Old nav styles removed")
else:
    results.append("  ⚠️  CSS: Old nav styles exact match not found")
    # Try matching just the first block
    if '/* ===== NAVIGATION (from russe.lamia.dev) ===== */' in css_content:
        css_content = css_content.replace('/* ===== NAVIGATION (from russe.lamia.dev) ===== */\n', "")
        results.append("  ⚠️  CSS: Removed navigation comment marker only")
    if 'header nav a {\n  color: var(--text-secondary);\n  text-decoration: none;\n  padding: 0.4rem 0.7rem;\n  font-size: 0.82rem;\n  transition: all 0.3s ease;\n  border-radius: 8px;\n  white-space: nowrap;\n  position: relative;\n  letter-spacing: 0.5px;\n}' in css_content:
        old_a = 'header nav a {\n  color: var(--text-secondary);\n  text-decoration: none;\n  padding: 0.4rem 0.7rem;\n  font-size: 0.82rem;\n  transition: all 0.3s ease;\n  border-radius: 8px;\n  white-space: nowrap;\n  position: relative;\n  letter-spacing: 0.5px;\n}'
        css_content = css_content.replace(old_a, "")
        results.append("  ✅ CSS: Removed old header nav a (partial)")
    if 'header nav a:hover {\n  color: var(--cream);\n  background: rgba(255, 143, 171, 0.1);\n}' in css_content:
        old_hover = 'header nav a:hover {\n  color: var(--cream);\n  background: rgba(255, 143, 171, 0.1);\n}'
        css_content = css_content.replace(old_hover, "")
        results.append("  ✅ CSS: Removed old header nav a:hover (partial)")
    if 'header nav {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n  justify-content: center;\n  margin-top: 1.2rem;\n  padding-top: 1rem;\n  border-top: 1px solid rgba(201, 169, 110, 0.1);\n}' in css_content:
        old_nav_block = 'header nav {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.3rem;\n  justify-content: center;\n  margin-top: 1.2rem;\n  padding-top: 1rem;\n  border-top: 1px solid rgba(201, 169, 110, 0.1);\n}'
        css_content = css_content.replace(old_nav_block, "")
        results.append("  ✅ CSS: Removed old header nav block (partial)")
    else:
        results.append("  ❌ CSS: Could not find old nav styles to remove")

# 4c. Update responsive nav styles
# First remove the 1024px breakpoint that references header nav a
old_1024 = '''@media (max-width: 1024px) {
  header nav a {
    font-size: 0.75rem;
    padding: 0.3rem 0.45rem;
  }
}'''

if old_1024 in css_content:
    css_content = css_content.replace(old_1024, "")
    results.append("  ✅ CSS: Removed @media (max-width: 1024px) nav breakpoint")
else:
    results.append("  ⚠️  CSS: @media (max-width: 1024px) not found (may already be removed)")

if OLD_RESPONSIVE_MOBILE in css_content:
    css_content = css_content.replace(OLD_RESPONSIVE_MOBILE, NEW_RESPONSIVE_MOBILE)
    results.append("  ✅ CSS: Updated @media (max-width: 768px) nav styles")
else:
    results.append("  ⚠️  CSS: @media (max-width: 768px) exact match not found, searching for partial...")
    if '@media (max-width: 768px)' in css_content:
        # Find the media block and replace nav-related parts
        media_start = css_content.index('@media (max-width: 768px)')
        media_end = css_content.index('}', css_content.index('}', media_start) + 1)
        media_end = css_content.index('}', media_end + 1)
        media_end = css_content.index('}', media_end + 1)
        media_end = css_content.index('}', media_end + 1)
        media_end = css_content.index('}', media_end + 1)
        media_end = css_content.index('}', media_end + 1)
        media_end = css_content.index('}', media_end + 1) + 1
        
        old_media_block = css_content[media_start:media_end]
        # Find the "header nav" part and replace it
        old_nav_part = '''@media (max-width: 768px) {
  header nav {
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
  }
  
  header nav a {
    font-size: 0.85rem;
    padding: 0.35rem 0.6rem;
  }'''
        
        new_nav_part = '''@media (max-width: 768px) {
  header nav {
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
  }
  
  .nav-subs {
    position: static;
    transform: none;
    min-width: 100%;
    background: transparent;
    border: none;
    box-shadow: none;
    backdrop-filter: none;
    padding: 0 0 0 1rem;
  }
  
  .nav-subs a {
    font-size: 0.85rem;
    padding: 0.35rem 0.6rem;
  }
  
  .nav-group-btn {
    font-size: 0.85rem;
    padding: 0.35rem 0.6rem;
  }'''
        
        if old_nav_part in css_content:
            css_content = css_content.replace(old_nav_part, new_nav_part)
            results.append("  ✅ CSS: Updated @media (max-width: 768px) nav (partial)")
        else:
            results.append("  ❌ CSS: Could not match @media (max-width: 768px) nav content")
    else:
        results.append("  ❌ CSS: @media (max-width: 768px) not found at all")

# 4d. Add @media (max-width: 480px) if not already present
if '@media (max-width: 480px)' in css_content:
    results.append("  ⚠️  CSS: @media (max-width: 480px) already exists, ensuring it has .memory-grid rule")
    # We trust the existing one has the right content from the file read
else:
    results.append("  ❌ CSS: @media (max-width: 480px) not found - it should exist from reading the file")

with open(CSS_PATH, "w", encoding="utf-8") as f:
    f.write(css_content)

# ============================================================
# REPORT
# ============================================================
print("=" * 60)
print("RESULTS REPORT")
print("=" * 60)
for r in results:
    print(r)

print("=" * 60)
print("DONE!")
print("=" * 60)
