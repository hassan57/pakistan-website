// Dynamic Data Fetching and Rendering System

document.addEventListener('DOMContentLoaded', () => {
    // Navbar Menu Toggle for Mobile
    const menuBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });
    }

    // Load Data Based on Page
    const path = window.location.pathname;
    
    if (path.includes('history.html') || document.getElementById('events-preview')) {
        loadEvents();
    }
    
    if (path.includes('technology.html')) {
        loadTechnologies();
    }
});

// Load Events from JSON
async function loadEvents() {
    const previewContainer = document.getElementById('events-preview');
    const fullContainer = document.getElementById('timeline-list');
    const errorBox = document.getElementById('error-message');

    try {
        const response = await fetch('data/events.json');
        if (!response.ok) throw new Error('Failed to fetch events data');
        const data = await response.json();

        // Validate JSON data using validator.js
        const validation = validateEvents(data);
        if (!validation.isValid) {
            throw new Error(validation.error);
        }

        if (previewContainer) {
            renderEvents(data.slice(0, 3), previewContainer);
        }
        
        if (fullContainer) {
            renderEvents(data, fullContainer);
        }
    } catch (error) {
        console.error('Error loading events:', error);
        if (errorBox) {
            errorBox.textContent = `Error: ${error.message}`;
            errorBox.classList.remove('hidden');
        }
    }
}

// Load Technologies from JSON
async function loadTechnologies() {
    const container = document.getElementById('technologies-list');
    const errorBox = document.getElementById('error-message');

    try {
        const response = await fetch('data/technologies.json');
        if (!response.ok) throw new Error('Failed to fetch technologies data');
        const data = await response.json();

        // Validate JSON data using validator.js
        const validation = validateTechnologies(data);
        if (!validation.isValid) {
            throw new Error(validation.error);
        }

        renderTechnologies(data, container);
    } catch (error) {
        console.error('Error loading technologies:', error);
        if (errorBox) {
            errorBox.textContent = `Error: ${error.message}`;
            errorBox.classList.remove('hidden');
        }
    }
}

// Rendering Functions (Template System)
function renderEvents(events, container) {
    container.innerHTML = ''; // Clear loading
    events.forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <div class="year-badge">${event.year}</div>
            <h3>${event.title}</h3>
            <p>${event.description}</p>
        `;
        container.appendChild(card);
    });
}

function renderTechnologies(techs, container) {
    container.innerHTML = ''; // Clear loading
    techs.forEach(tech => {
        const card = document.createElement('div');
        card.className = 'tech-card';
        card.innerHTML = `
            <h3>${tech.name}</h3>
            <p>${tech.description}</p>
        `;
        container.appendChild(card);
    });
}
fetch("data/events.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("events");

    data.forEach(event => {
      container.innerHTML += eventTemplate(event);
    });
  });