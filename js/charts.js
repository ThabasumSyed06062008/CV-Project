/**
 * CV IntegrityGuard - Chart.js Initializations & Cyber Theming
 * Renders Integrity Status Doughnut Chart and Multi-Contributor Activity Chart.
 */

const CyberCharts = {
  integrityChartInstance: null,
  contributorChartInstance: null,

  init() {
    this.initIntegrityStatusChart();
    this.initContributorActivityChart();
  },

  /**
   * Initializes the Integrity Status Doughnut Chart
   */
  initIntegrityStatusChart() {
    const canvas = document.getElementById('integrityStatusChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (this.integrityChartInstance) {
      this.integrityChartInstance.destroy();
    }

    this.integrityChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Verified Assets (99.4%)', 'Tampered / Compromised (0.4%)', 'Pending Consensus (0.2%)'],
        datasets: [{
          data: [99.4, 0.4, 0.2],
          backgroundColor: [
            '#10b981', // Emerald Verified
            '#f43f5e', // Crimson Tampered
            '#f59e0b'  // Amber Pending
          ],
          borderColor: '#0d1527',
          borderWidth: 3,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '76%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#94a3b8',
              font: {
                family: "'Rajdhani', sans-serif",
                size: 12,
                weight: '600'
              },
              padding: 16,
              usePointStyle: true,
              pointStyle: 'circle'
            }
          },
          tooltip: {
            backgroundColor: '#090e1a',
            borderColor: '#00f0ff',
            borderWidth: 1,
            titleFont: { family: "'Rajdhani', sans-serif", size: 13, weight: '700' },
            bodyFont: { family: "'JetBrains Mono', monospace", size: 12 },
            padding: 10,
            callbacks: {
              label: function(context) {
                return ` ${context.label}: ${context.raw}%`;
              }
            }
          }
        },
        animation: {
          animateScale: true,
          animateRotate: true,
          duration: 1200
        }
      }
    });
  },

  /**
   * Initializes the Contributor Activity Chart (Stacked Bar / Area)
   */
  initContributorActivityChart() {
    const canvas = document.getElementById('contributorActivityChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (this.contributorChartInstance) {
      this.contributorChartInstance.destroy();
    }

    // Create subtle gradient for bars
    const gradientCyan = ctx.createLinearGradient(0, 0, 0, 300);
    gradientCyan.addColorStop(0, 'rgba(0, 240, 255, 0.85)');
    gradientCyan.addColorStop(1, 'rgba(0, 240, 255, 0.1)');

    const gradientBlue = ctx.createLinearGradient(0, 0, 0, 300);
    gradientBlue.addColorStop(0, 'rgba(59, 130, 246, 0.85)');
    gradientBlue.addColorStop(1, 'rgba(59, 130, 246, 0.1)');

    this.contributorChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Apr 2026', 'May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026', 'Sep 2026 (Live)'],
        datasets: [
          {
            label: 'Verified Datasets',
            data: [18, 24, 29, 34, 41, 48],
            backgroundColor: gradientCyan,
            borderColor: '#00f0ff',
            borderWidth: 1.5,
            borderRadius: 4
          },
          {
            label: 'Sealed AI Models',
            data: [6, 9, 11, 14, 18, 22],
            backgroundColor: gradientBlue,
            borderColor: '#3b82f6',
            borderWidth: 1.5,
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: {
              color: '#94a3b8',
              font: { family: "'Rajdhani', sans-serif", size: 12, weight: '600' },
              usePointStyle: true,
              pointStyle: 'rectRounded'
            }
          },
          tooltip: {
            backgroundColor: '#090e1a',
            borderColor: '#38bdf8',
            borderWidth: 1,
            titleFont: { family: "'Rajdhani', sans-serif", size: 13, weight: '700' },
            bodyFont: { family: "'Inter', sans-serif", size: 12 },
            padding: 10
          }
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(56, 189, 248, 0.06)',
              drawBorder: false
            },
            ticks: {
              color: '#64748b',
              font: { family: "'Rajdhani', sans-serif", size: 11, weight: '600' }
            }
          },
          y: {
            grid: {
              color: 'rgba(56, 189, 248, 0.08)',
              drawBorder: false
            },
            ticks: {
              color: '#64748b',
              font: { family: "'JetBrains Mono', monospace", size: 11 },
              stepSize: 10
            }
          }
        },
        animation: {
          duration: 1000
        }
      }
    });
  }
};

window.CyberCharts = CyberCharts;
