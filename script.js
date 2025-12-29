const ctx = document.getElementById('medChart');

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
        datasets: [{
            label: 'İlaç Alım Durumu',
            data: [1, 0, 1, 1, 0, 1, 1],
            backgroundColor: '#3b82f6'
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: value => value === 1 ? 'Alındı' : 'Alınmadı'
                }
            }
        }
    }
});