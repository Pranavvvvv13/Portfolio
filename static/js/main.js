/**
 * Main Application Logic (Organic Earthtone Theme)
 * Integrates dynamic Flask API endpoints, project category filtering,
 * modal manager, skill matrix, and Currently Learning cards.
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    let allProjects = [];

    // DOM Elements
    const projectsGrid = document.getElementById('projects-grid');
    const skillsGrid = document.getElementById('skills-grid');
    const learningGrid = document.getElementById('learning-grid');
    const projectFilters = document.getElementById('project-filters');
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const projectModal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');

    // Mobile Navigation Toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-open');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('mobile-open')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            if (typeof lucide !== 'undefined') lucide.createIcons();
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('mobile-open');
            });
        });
    }

    // Scroll active link observer
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    }, { passive: true });

    // Fetch & Render Projects
    async function fetchProjects() {
        try {
            const response = await fetch('/api/projects');
            const result = await response.json();

            if (result.success) {
                allProjects = result.data;
                renderProjects(allProjects);
            } else {
                projectsGrid.innerHTML = `<p class="error-msg">Failed to load projects data.</p>`;
            }
        } catch (err) {
            console.error('Error fetching projects:', err);
            if (projectsGrid) {
                projectsGrid.innerHTML = `<p class="error-msg">Server communication error.</p>`;
            }
        }
    }

    function renderProjects(projects) {
        if (!projectsGrid) return;

        if (projects.length === 0) {
            projectsGrid.innerHTML = `<div class="grid-loading"><p>No projects found in this category.</p></div>`;
            return;
        }

        projectsGrid.innerHTML = projects.map(p => `
            <article class="project-card beige-card hover-glow" data-category="${p.category}">
                <div class="project-card-header" style="background: ${p.image_accent};">
                    <span class="project-category-badge">${p.category_label}</span>
                    <span class="project-metrics">${p.metrics}</span>
                </div>
                <div class="project-card-body">
                    <h3 class="project-title">${p.title}</h3>
                    <p class="project-desc">${p.description}</p>
                    <div class="project-tags">
                        ${p.tags.map(tag => `<span class="tag-chip">${tag}</span>`).join('')}
                    </div>
                    <div class="project-footer">
                        <button class="btn btn-secondary btn-sm view-details-btn" data-id="${p.id}">
                            <span>Details</span>
                            <i data-lucide="arrow-right" class="arrow-icon"></i>
                        </button>
                    </div>
                </div>
            </article>
        `).join('');

        if (typeof lucide !== 'undefined') lucide.createIcons();

        document.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const projectId = parseInt(e.currentTarget.getAttribute('data-id'));
                openProjectModal(projectId);
            });
        });
    }

    if (projectFilters) {
        projectFilters.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');

                const filter = e.target.getAttribute('data-filter');
                if (filter === 'all') {
                    renderProjects(allProjects);
                } else {
                    const filtered = allProjects.filter(p => p.category === filter);
                    renderProjects(filtered);
                }
            }
        });
    }

    // Fetch & Render Currently Learning Section
    async function fetchLearning() {
        try {
            const response = await fetch('/api/learning');
            const result = await response.json();

            if (result.success) {
                renderLearning(result.data);
            }
        } catch (err) {
            console.error('Error fetching learning topics:', err);
        }
    }

    function renderLearning(items) {
        if (!learningGrid) return;

        learningGrid.innerHTML = items.map(item => `
            <div class="learning-card beige-card hover-glow">
                <div>
                    <div class="learning-header">
                        <div class="earth-icon" style="margin-bottom: 0;">
                            <i data-lucide="${item.icon}"></i>
                        </div>
                        <span class="learning-badge">${item.badge}</span>
                    </div>
                    <h3 class="learning-title">${item.topic}</h3>
                    <p class="learning-desc">${item.description}</p>
                </div>
                <div class="learning-footer">
                    <i data-lucide="check-circle-2"></i>
                    <span>${item.progress_label}</span>
                </div>
            </div>
        `).join('');

        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    // Fetch & Render Skills Matrix
    async function fetchSkills() {
        try {
            const response = await fetch('/api/skills');
            const result = await response.json();

            if (result.success) {
                renderSkills(result.data);
            }
        } catch (err) {
            console.error('Error fetching skills:', err);
        }
    }

    function renderSkills(skillCategories) {
        if (!skillsGrid) return;

        skillsGrid.innerHTML = skillCategories.map(cat => `
            <div class="skill-category-card beige-card hover-glow">
                <div class="skill-category-header">
                    <div class="earth-icon">
                        <i data-lucide="${cat.icon}"></i>
                    </div>
                    <h3>${cat.category}</h3>
                </div>
                <div class="skill-list">
                    ${cat.skills.map(s => `
                        <div class="skill-item">
                            <div class="skill-item-header">
                                <span class="skill-name">${s.name}</span>
                                <span class="skill-level">${s.level}%</span>
                            </div>
                            <div class="skill-bar-bg">
                                <div class="skill-bar-fill" style="width: ${s.level}%;"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');

        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    // Modal Dialog Manager
    function openProjectModal(id) {
        const project = allProjects.find(p => p.id === id);
        if (!project || !projectModal || !modalBody) return;

        modalBody.innerHTML = `
            <div class="modal-project-header" style="background: ${project.image_accent}; padding: 2rem; border-radius: var(--radius-md); margin-bottom: 1.5rem;">
                <span class="project-category-badge">${project.category_label}</span>
                <h2 style="font-size: 1.8rem; margin-top: 0.5rem; color: #FFFFFF;">${project.title}</h2>
            </div>
            <div class="modal-project-content">
                <h4 style="color: var(--brand-coral); margin-bottom: 0.5rem;">Project Overview</h4>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">${project.description}</p>
                
                <h4 style="color: var(--brand-coral); margin-bottom: 0.5rem;">Key Feature & Metric</h4>
                <div style="background: var(--bg-surface); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-light); font-family: var(--font-code); color: var(--text-primary); margin-bottom: 1.5rem;">
                    ⚙️ Key Highlight: <strong>${project.metrics}</strong>
                </div>

                <h4 style="color: var(--brand-coral); margin-bottom: 0.5rem;">Technologies Used</h4>
                <div class="project-tags" style="margin-bottom: 2rem;">
                    ${project.tags.map(t => `<span class="tag-chip">${t}</span>`).join('')}
                </div>


            </div>
        `;

        if (typeof lucide !== 'undefined') lucide.createIcons();

        projectModal.classList.add('active');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    if (modalClose && projectModal) {
        modalClose.addEventListener('click', () => {
            projectModal.classList.remove('active');
            projectModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = 'auto';
        });

        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                projectModal.classList.remove('active');
                projectModal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Contact Form AJAX Handler
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            submitBtn.disabled = true;
            submitBtn.querySelector('.btn-text').textContent = 'Sending...';
            formStatus.className = 'form-status';
            formStatus.style.display = 'none';

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (result.success) {
                    formStatus.textContent = result.message;
                    formStatus.className = 'form-status success';
                    contactForm.reset();
                } else {
                    formStatus.textContent = result.message || 'Error sending message.';
                    formStatus.className = 'form-status error';
                }
            } catch (err) {
                formStatus.textContent = 'Server connection error. Please try again.';
                formStatus.className = 'form-status error';
            } finally {
                submitBtn.disabled = false;
                submitBtn.querySelector('.btn-text').textContent = 'Send Message';
            }
        });
    }

    // Initialize API Data Fetches
    fetchProjects();
    fetchLearning();
    fetchSkills();
});
