// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Subtle hover feedback on service-map nodes: highlight the connecting line
const nodes = document.querySelectorAll('.service-map .node:not(.node--core)');
const links = document.querySelectorAll('.service-map .links line');

nodes.forEach((node, i) => {
  const line = links[i];
  if (!line) return;

  node.addEventListener('mouseenter', () => {
    line.style.stroke = 'var(--accent)';
    line.style.strokeDasharray = 'none';
  });
  node.addEventListener('mouseleave', () => {
    line.style.stroke = 'var(--line)';
    line.style.strokeDasharray = '4 4';
  });
});
