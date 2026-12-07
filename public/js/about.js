fetch('data/about.json')
    .then(response => response.json())
    .then(data => {
        document.getElementById('about-heading').textContent = data.heading;
        document.getElementById('about-intro').textContent = data.intro;
        document.getElementById('about-purpose').textContent = data.purpose;
        document.getElementById('purpose-heading').textContent = data.purposeHeading;
        document.getElementById('team-heading').textContent = data.teamHeading;

        const teamGrid = document.getElementById('team-grid');
        const template = document.getElementById('team-card-template');

        const cards = data.team.map(member => {
            const card = template.content.cloneNode(true);
            const [responsibilities, contributions] = card.querySelectorAll('span');

            card.querySelector('h3').textContent = member.name;
            card.querySelector('p').textContent = member.bio;
            responsibilities.textContent = member.responsibilities;
            contributions.textContent = member.contributions;

            return card;
        });

        teamGrid.replaceChildren(...cards);
    });
