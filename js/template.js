function eventTemplate(event) {
  return `
    <div class="card">
      <h3>${event.year} - ${event.title}</h3>
      <p>${event.description}</p>
    </div>
  `;
}

function techTemplate(tech) {
  return `
    <div class="card">
      <h3>${tech.name}123</h3>
      <p>${tech.description}</p>
    </div>
  `;
}