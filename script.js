const trendCtx = document.getElementById('trendChart');
new Chart(trendCtx, {
  type: 'line',
  data: {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [{
      label: 'ROAS',
      data: [3.1, 3.6, 4.2, 4.0, 4.8, 5.1, 4.9],
      borderColor: '#7c5cff',
      backgroundColor: 'rgba(124,92,255,.2)',
      tension: 0.4,
      fill: true
    }]
  },
  options: {
    plugins: { legend: { labels: { color: '#e8ecff' } } },
    scales: {
      x: { ticks: { color: '#b7bfdc' }, grid: { color: 'rgba(255,255,255,.06)' } },
      y: { ticks: { color: '#b7bfdc' }, grid: { color: 'rgba(255,255,255,.06)' } }
    }
  }
});

function scrollToSection(id){ document.getElementById(id).scrollIntoView({behavior:'smooth'}); }

document.getElementById('countryFilter').addEventListener('change', (e) => {
  const rows = document.querySelectorAll('#campaignTable tr');
  rows.forEach(row => {
    row.style.display = (e.target.value === 'all' || row.dataset.country === e.target.value) ? '' : 'none';
  });
});

document.getElementById('loginBtn').addEventListener('click', () => {
  alert('Connexion demo — branchez ici votre backend Node.js/JWT.');
});