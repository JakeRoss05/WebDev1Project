const main = document.getElementById('main');

function goalName(goals, id) {
    for (let i = 0; i < goals.length; i++) {
        if (goals[i].id === id) {
            return goals[i].label;
        }
    }
    return id;
}

function showPage(data) {
    document.title = data.title;
    const goals = data.filter.goals;

    // Hero
    let html = heroHtml(data.hero.eyebrow, data.hero.heading, data.hero.intro);

    // Filter buttons
    html += '<section class="filter-section"><div class="container filter-bar">';
    html += '<h2 class="filter-label">' + data.filter.label + '</h2>';
    html += '<div class="filter-buttons">';
    html += '<button class="filter-btn active" data-goal="all">' + data.filter.allLabel + '</button>';
    for (let i = 0; i < goals.length; i++) {
        html += '<button class="filter-btn" data-goal="' + goals[i].id + '">' + goals[i].label + '</button>';
    }
    html += '</div>';
    html += '<p class="filter-count" id="filter-count"></p>';
    html += '<p class="filter-empty hide" id="filter-empty">' + data.filter.empty + '</p>';
    html += '</div></section>';

    // Action sections
    let total = 0;
    for (let i = 0; i < data.sections.length; i++) {
        const section = data.sections[i];
        let background = '';
        if (i % 2 === 0) {
            background = ' alt';
        }
        html += '<section class="goal-detail-section action-section' + background + '">';
        html += '<div class="container">';
        html += '<h2 class="section-title">' + section.heading + '</h2>';
        html += '<p class="section-intro">' + section.intro + '</p>';
        html += '<div class="goals-grid">';
        for (let j = 0; j < section.items.length; j++) {
            const item = section.items[j];
            total++;
            html += '<article class="goal-card" data-goals="' + item.goals.join(' ') + '">';
            html += '<h3>' + item.title + '</h3>';
            html += '<p>' + item.text + '</p>';
            html += '<ul class="tags">';
            for (let k = 0; k < item.goals.length; k++) {
                html += '<li class="tag">' + goalName(goals, item.goals[k]) + '</li>';
            }
            html += '</ul></article>';
        }
        html += '</div></div></section>';
    }

    // Call to action
    html += '<section class="cta-section"><div class="container">';
    html += '<h2>' + data.cta.heading + '</h2>';
    html += '<p>' + data.cta.text + '</p>';
    html += '<a class="btn btn-primary" href="' + data.cta.href + '">' + data.cta.buttonLabel + '</a>';
    html += '</div></section>';

    main.innerHTML = html;

    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', () => {
            filterCards(button.getAttribute('data-goal'), data.filter.countTemplate, total);
        });
    });
    filterCards('all', data.filter.countTemplate, total);
}

function filterCards(goal, countTemplate, total) {
    let shown = 0;

    document.querySelectorAll('.action-section').forEach(section => {
        let shownInSection = 0;
        section.querySelectorAll('.goal-card').forEach(card => {
            const cardGoals = card.getAttribute('data-goals');
            if (goal === 'all' || cardGoals.indexOf(goal) !== -1) {
                card.classList.remove('hide');
                shownInSection++;
            } else {
                card.classList.add('hide');
            }
        });

        if (shownInSection === 0) {
            section.classList.add('hide');
        } else {
            section.classList.remove('hide');
        }
        shown += shownInSection;
    });

    document.querySelectorAll('.filter-btn').forEach(button => {
        if (button.getAttribute('data-goal') === goal) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

    document.getElementById('filter-count').textContent =
        countTemplate.replace('{n}', shown).replace('{total}', total);

    if (shown === 0) {
        document.getElementById('filter-empty').classList.remove('hide');
    } else {
        document.getElementById('filter-empty').classList.add('hide');
    }
}

loadLayout()
    .then(() => fetch('data/community.json'))
    .then(response => response.json())
    .then(data => {
        showPage(data);
        loadSiteScript();
    })
    .catch(error => {
        main.textContent = 'Sorry, this page could not be loaded.';
        console.log(error);
    });
