const galleries = {
    goals: {
        title: 'Our 3 Chosen Goals',
        description: 'Introducing our three goals and why we chose them.',
        slides: [
            { number: 2, title: 'Our 3 Chosen Goals' },
            { number: 3, title: 'Why We Chose Them' },
            { number: 4, title: 'Clean Water and Sanitation' },
            { number: 5, title: 'Life Below Water' },
            { number: 6, title: 'Climate Action' }
        ]
    },
    'layout-tree': {
        title: 'Layout Tree',
        description: 'The website layout tree.',
        slides: [{ number: 8, title: 'Website Layout Tree Diagram' }]
    },
    'homepage-wireframe': {
        title: 'Homepage Wireframe',
        description: 'The homepage wireframe.',
        slides: [{ number: 9, title: 'Homepage Wireframe' }]
    },
    'goal-page-wireframe': {
        title: 'Goal Page Wireframe',
        description: 'The goal page wireframe.',
        slides: [{ number: 10, title: 'Goal Page Wireframe' }]
    },
    'mood-board': {
        title: 'Mood Board',
        description: 'The sustainability visual mood board.',
        slides: [{ number: 11, title: 'Sustainability Visual Mood Board' }]
    },
    'clean-water': {
        title: 'Clean Water Research',
        description: 'The presentation slide covering clean water and sanitation.',
        slides: [{ number: 4, title: 'Clean Water and Sanitation' }]
    }
};

const collection = new URLSearchParams(window.location.search).get('collection');
const gallery = Object.prototype.hasOwnProperty.call(galleries, collection)
    ? galleries[collection]
    : undefined;
const title = document.querySelector('#gallery-title');
const description = document.querySelector('#gallery-description');
const status = document.querySelector('#gallery-status');
const grid = document.querySelector('#gallery-grid');

if (!gallery) {
    title.textContent = 'Gallery not found';
    description.textContent = 'That presentation gallery is not available.';
    status.textContent = 'Choose a gallery from the Design Process section.';
} else {
    document.title = `${gallery.title} | Group C12 Presentation Gallery`;
    title.textContent = gallery.title;
    description.textContent = gallery.description;
    status.textContent = `${gallery.slides.length} ${gallery.slides.length === 1 ? 'slide' : 'slides'}`;

    gallery.slides.forEach(slide => {
        const card = document.createElement('a');
        card.className = 'presentation-slide';
        card.href = `assets/PresentationSlides/Slide${slide.number}.jpg`;
        card.target = '_blank';
        card.rel = 'noopener';
        card.setAttribute('aria-label', `Open slide ${slide.number}: ${slide.title} in a new tab`);

        const image = document.createElement('img');
        image.src = `assets/PresentationSlides/Slide${slide.number}.jpg`;
        image.alt = slide.title;
        image.loading = 'lazy';

        const caption = document.createElement('span');
        caption.className = 'presentation-slide-caption';
        caption.textContent = `Slide ${slide.number} - ${slide.title}`;

        card.append(image, caption);
        grid.append(card);
    });
}
