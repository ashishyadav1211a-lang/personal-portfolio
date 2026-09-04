const projectGrid = document.querySelector('#project-grid');
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

function projectCard(project) {
  const tags = project.tags.map((tag) => `<span>${tag}</span>`).join('');
  return `<article class="project-card"><a href="${project.url || '#'}" aria-label="View ${project.title} project"><div class="project-visual ${project.accent || 'coral'}"><span class="visual-label">${project.title}</span></div><div class="project-meta"><div><h3>${project.title}</h3><div class="project-tags">${tags}</div></div><p>${project.description}</p></div></a></article>`;
}

async function loadProjects() {
  try {
    const response = await fetch('/api/projects');
    if (!response.ok) throw new Error('Project request failed');
    const projects = await response.json();
    projectGrid.innerHTML = projects.map(projectCard).join('');
  } catch (error) {
    projectGrid.innerHTML = '<p class="loading">Projects are taking a moment to arrive. Please refresh shortly.</p>';
  }
}

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = contactForm.querySelector('button');
  button.disabled = true;
  button.textContent = 'Sending...';
  formStatus.textContent = '';
  try {
    const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(contactForm))) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    formStatus.textContent = result.message;
    contactForm.reset();
  } catch (error) {
    formStatus.textContent = error.message || 'Something went wrong. Please email me directly.';
  } finally {
    button.disabled = false;
    button.innerHTML = 'Send message <span aria-hidden="true">↗</span>';
  }
});

loadProjects();
