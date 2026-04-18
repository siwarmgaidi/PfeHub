<?php
require 'db.php';
// On compte les projets
$totalProjects = $pdo->query("SELECT COUNT(*) FROM projects")->fetchColumn();
// On compte les catégories
$totalCategories = $pdo->query("SELECT COUNT(*) FROM categories")->fetchColumn();
?>
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PfeHub — Library</title>
    <link rel="stylesheet" href="home.css" />
  </head>
  <body>
    <nav class="topnav">
      <div class="topnav-inner">
        <a class="logo" href="index.html">Pfe<span>Hub</span></a>
        <div class="nav-right">
          <div class="avatar">IS</div>
          <a class="nav-logout" href="auth.html">Log out</a>
        </div>
      </div>
    </nav>

    <div class="hero-strip">
      <div class="hero-inner">
        <div class="hero-text">
          <h1>PFE <em>Project Library</em></h1>
          <p>
            Browse, preview and download end-of-study engineering project
            reports.
          </p>
        </div>
        <div class="hero-stats">
          <div class="hstat">
            <div class="hstat-n" id="total-n">10</div>
            <div class="hstat-l">Projects</div>
          </div>
          <div class="hstat">
            <div class="hstat-n">6</div>
            <div class="hstat-l">Categories</div>
          </div>
          <div class="hstat">
            <div class="hstat-n">5</div>
            <div class="hstat-l">Years</div>
          </div>
        </div>
      </div>
    </div>

    <div class="toolbar">
      <div class="toolbar-inner">
        <div class="search-wrap">
          <svg
            class="s-icon"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" id="q" placeholder="Search by title or author…" />
        </div>
        <span class="sort-label">Sort:</span>
        <select id="sort">
          <option value="">Default</option>
          <option value="az">Name A–Z</option>
          <option value="za">Name Z–A</option>
          <option value="yn">Year (Newest)</option>
          <option value="yo">Year (Oldest)</option>
        </select>
        <select id="cat">
          <option value="">All Categories</option>
          <option>Computer Science</option>
          <option>Networks</option>
          <option>Data Engineering</option>
          <option>Security</option>
          <option>AI &amp; ML</option>
          <option>IoT</option>
        </select>
        <select id="yr">
          <option value="">All Years</option>
          <option>2024</option>
          <option>2023</option>
          <option>2022</option>
          <option>2021</option>
          <option>2020</option>
        </select>
      </div>
    </div>

    <main class="main">
      <div class="results-bar">
        <div class="results-label" id="lbl">All Projects</div>
        <div class="results-count" id="cnt"></div>
      </div>
      <div class="grid" id="grid"></div>
    </main>

    <footer>
      &copy; 2026 <strong>PfeHub</strong> — Tunisia's PFE Repository
    </footer>

    <script src="home.js"></script>
  </body>
</html>
