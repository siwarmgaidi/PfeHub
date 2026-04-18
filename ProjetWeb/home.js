var projects = [
  {
    id: 1,
    title: "Smart Campus IoT Monitoring System",
    author: "Yassine Brahim & Fatma Mrad",
    year: 2024,
    category: "IoT",
    pages: 87,
    description:
      "Real-time IoT platform to monitor energy, occupancy, and environment across a university campus using MQTT and Node-RED dashboards.",
    file: "pdfs/smart-campus-iot.pdf",
  },
  {
    id: 2,
    title: "Deep Learning for Arabic NLP",
    author: "Mariem Gharbi",
    year: 2024,
    category: "AI & ML",
    pages: 112,
    description:
      "A transformer model fine-tuned on Tunisian Arabic dialects for sentiment analysis and named entity recognition, achieving state-of-the-art results.",
    file: "pdfs/arabic-nlp.pdf",
  },
  {
    id: 3,
    title: "Intrusion Detection with Machine Learning",
    author: "Oussama Tlili",
    year: 2023,
    category: "Security",
    pages: 95,
    description:
      "Network intrusion detection system using random forests and neural networks trained on the NSL-KDD dataset to identify cyber attacks in real time.",
    file: "pdfs/intrusion-detection.pdf",
  },
  {
    id: 4,
    title: "Big Data Pipeline for E-Commerce Analytics",
    author: "Rayen Chebbi & Hana Slama",
    year: 2023,
    category: "Data Engineering",
    pages: 78,
    description:
      "End-to-end data engineering solution using Apache Spark, Kafka, and Airflow to process millions of transactions with a real-time analytics dashboard.",
    file: "pdfs/bigdata-ecommerce.pdf",
  },
  {
    id: 5,
    title: "SDN-Based Network Virtualization",
    author: "Ahmed Mansouri",
    year: 2022,
    category: "Networks",
    pages: 101,
    description:
      "Software-Defined Networking architecture using OpenFlow and Mininet for dynamic traffic management and network slicing in virtualized environments.",
    file: "pdfs/sdn-virtualization.pdf",
  },
  {
    id: 6,
    title: "Blockchain for Medical Records",
    author: "Nour Hamdi & Leila Ben Ali",
    year: 2022,
    category: "Computer Science",
    pages: 134,
    description:
      "Decentralized Ethereum application for secure medical record storage, access control, and audit logging while preserving patient privacy.",
    file: "pdfs/blockchain-medical.doc",
  },
  {
    id: 7,
    title: "Computer Vision for Quality Control",
    author: "Sami Dridi",
    year: 2021,
    category: "AI & ML",
    pages: 89,
    description:
      "Automated defect detection for manufacturing lines using convolutional neural networks, achieving 98.4% accuracy on 20,000 custom images.",
    file: "pdfs/cv-quality.pdf",
  },
  {
    id: 8,
    title: "Secure VoIP Communication Platform",
    author: "Ines Kaabi",
    year: 2021,
    category: "Security",
    pages: 76,
    description:
      "End-to-end encrypted VoIP system using WebRTC and DTLS-SRTP, resistant to man-in-the-middle and replay attacks.",
    file: "pdfs/secure-voip.pdf",
  },
  {
    id: 9,
    title: "Microservices Architecture with Kubernetes",
    author: "Bilel Saad & Meriem Jebali",
    year: 2020,
    category: "Computer Science",
    pages: 120,
    description:
      "Migration of a monolithic e-health app to cloud-native microservices on Kubernetes, improving scalability by 400% under load tests.",
    file: "pdfs/microservices-k8s.pdf",
  },
  {
    id: 10,
    title: "5G Network Simulation and Optimization",
    author: "Khalil Trabelsi",
    year: 2020,
    category: "Networks",
    pages: 93,
    description:
      "5G NR protocol simulation using NS-3 focusing on beamforming, MIMO optimization, and ultra-low latency for autonomous vehicle comms.",
    file: "pdfs/5g-simulation.pdf",
  },
];

var catCls = {
  "Computer Science": "cat-cs",
  Networks: "cat-net",
  "Data Engineering": "cat-data",
  Security: "cat-sec",
  "AI & ML": "cat-ai",
  IoT: "cat-iot",
};

var eyeSVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
var dlSVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';

function render() {
  var q = document.getElementById("q").value.toLowerCase();
  var cat = document.getElementById("cat").value;
  var yr = document.getElementById("yr").value;
  var sort = document.getElementById("sort").value;

  var list = projects.filter(function (p) {
    var matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q);
    var matchCat = !cat || p.category === cat;
    var matchYr = !yr || String(p.year) === yr;
    return matchQ && matchCat && matchYr;
  });

  if (sort === "az")
    list.sort(function (a, b) {
      return a.title.localeCompare(b.title);
    });
  if (sort === "za")
    list.sort(function (a, b) {
      return b.title.localeCompare(a.title);
    });
  if (sort === "yn")
    list.sort(function (a, b) {
      return b.year - a.year;
    });
  if (sort === "yo")
    list.sort(function (a, b) {
      return a.year - b.year;
    });

  document.getElementById("lbl").textContent =
    list.length === projects.length
      ? "All Projects"
      : list.length + " Result" + (list.length !== 1 ? "s" : "") + " Found";

  document.getElementById("cnt").textContent =
    list.length + " of " + projects.length;

  var grid = document.getElementById("grid");

  if (!list.length) {
    grid.innerHTML =
      '<div class="empty"><svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg><p>No projects match your search.</p></div>';
    return;
  }

  grid.innerHTML = list
    .map(function (p) {
      return (
        '<div class="card">' +
        '<div class="card-top">' +
        '<div class="pdf-icon">' +
        '<svg width="18" height="22" viewBox="0 0 20 24" fill="none"><rect x="1" y="1" width="18" height="22" rx="2" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.35)" stroke-width="1"/><path d="M4 8h12M4 11h8M4 14h10" stroke="rgba(255,255,255,.65)" stroke-width="1.2" stroke-linecap="round"/></svg>' +
        "<span>PDF</span>" +
        "</div>" +
        '<div class="card-meta">' +
        '<div class="card-cat ' +
        (catCls[p.category] || "cat-cs") +
        '">' +
        p.category +
        "</div>" +
        '<div class="card-title" title="' +
        p.title +
        '">' +
        p.title +
        "</div>" +
        '<div class="card-author">' +
        p.author +
        "</div>" +
        "</div>" +
        "</div>" +
        '<div class="card-body">' +
        '<p class="card-desc">' +
        p.description +
        "</p>" +
        '<div class="card-yr-row">' +
        '<span class="year-badge">&#128197; ' +
        p.year +
        "</span>" +
        '<span class="pages-b">' +
        p.pages +
        " pages</span>" +
        "</div>" +
        "</div>" +
        '<div class="card-actions">' +
        '<a class="btn btn-view" href="' +
        p.file +
        '" target="_blank">' +
        eyeSVG +
        " View</a>" +
        '<a class="btn btn-dl" href="' +
        p.file +
        '" download>' +
        dlSVG +
        " Download</a>" +
        "</div>" +
        "</div>"
      );
    })
    .join("");
}

document.getElementById("q").addEventListener("input", render);
document.getElementById("sort").addEventListener("change", render);
document.getElementById("cat").addEventListener("change", render);
document.getElementById("yr").addEventListener("change", render);

render();
