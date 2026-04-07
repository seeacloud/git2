const getCpus = () => window.electronAPI.cpus();
const charts = [];
const lastMeasureTimes = [];

const COLORS = {
  user: '#4285F4',
  system: '#EA4335',
  idle: '#E8EAED'
};

function getCpuTimes(cpu) {
  return [cpu.times.user, cpu.times.sys, cpu.times.idle];
}

function initCharts() {
  const cpus = getCpus();
  const grid = document.getElementById('chart-grid');
  const info = document.getElementById('cpu-info');

  info.textContent = cpus[0].model + ' \u2014 ' + cpus.length + ' Cores';

  cpus.forEach((cpu, i) => {
    lastMeasureTimes[i] = getCpuTimes(cpu);

    const cell = document.createElement('div');
    cell.className = 'chart-cell';

    const canvas = document.createElement('canvas');
    canvas.width = 80;
    canvas.height = 80;

    const label = document.createElement('span');
    label.className = 'core-label';
    label.textContent = 'Core ' + (i + 1);

    cell.appendChild(canvas);
    cell.appendChild(label);
    grid.appendChild(cell);

    charts[i] = new Chart(canvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['User', 'System', 'Idle'],
        datasets: [{
          data: [1, 1, 1],
          backgroundColor: [COLORS.user, COLORS.system, COLORS.idle],
          borderWidth: 2,
          borderColor: '#ffffff',
          hoverBorderWidth: 2,
          hoverBorderColor: '#ffffff'
        }]
      },
      options: {
        cutoutPercentage: 60,
        responsive: false,
        maintainAspectRatio: true,
        animation: {
          duration: 300,
          easing: 'easeInOutCubic'
        },
        legend: { display: false },
        title: { display: false },
        tooltips: { enabled: false },
        elements: { arc: { borderWidth: 2 } }
      }
    });
  });

  setInterval(updateCharts, 1000);
}

function updateCharts() {
  const cpus = getCpus();
  cpus.forEach((cpu, i) => {
    const times = getCpuTimes(cpu);
    const delta = [
      times[0] - lastMeasureTimes[i][0],
      times[1] - lastMeasureTimes[i][1],
      times[2] - lastMeasureTimes[i][2]
    ];
    charts[i].data.datasets[0].data = delta;
    charts[i].update();
    lastMeasureTimes[i] = times;
  });
}

document.addEventListener('DOMContentLoaded', initCharts);