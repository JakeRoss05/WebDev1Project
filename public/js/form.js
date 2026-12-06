const main = document.getElementById('main');
let formData;

function fieldHtml(f) {
    let html = '';

    if (f.type === 'checkboxes') {
        html += '<fieldset class="field"><legend>' + f.label + '</legend>';
        html += '<p class="hint">' + f.hint + '</p>';
        for (let i = 0; i < f.options.length; i++) {
            html += '<label class="check"><input type="checkbox" name="' + f.name + '" value="' + f.options[i].value + '"> ' + f.options[i].label + '</label>';
        }
        html += '</fieldset>';
        return html;
    }

    html += '<div class="field">';
    html += '<label for="' + f.name + '">' + f.label;
    if (f.required) {
        html += ' *';
    }
    html += '</label>';
    if (f.hint) {
        html += '<p class="hint">' + f.hint + '</p>';
    }

    if (f.type === 'textarea') {
        html += '<textarea id="' + f.name + '" name="' + f.name + '" rows="' + f.rows + '" maxlength="' + f.maxLength + '"></textarea>';
    } else {
        html += '<input type="' + f.type + '" id="' + f.name + '" name="' + f.name + '" maxlength="' + f.maxLength + '">';
    }
    html += '<p class="error" id="' + f.name + '-error"></p>';
    html += '</div>';
    return html;
}

function showPage(data) {
    formData = data;
    document.title = data.title;

    let html = heroHtml(data.eyebrow, data.heading, data.intro);
    html += '<section class="goal-detail-section alt"><div class="container">';
    html += '<div class="form-card">';
    html += '<h2>' + data.formHeading + '</h2>';
    html += '<p class="hint">' + data.requiredNote + '</p>';
    html += '<form id="signup-form" novalidate>';
    for (let i = 0; i < data.fields.length; i++) {
        html += fieldHtml(data.fields[i]);
    }
    html += '<button type="submit" class="btn btn-primary" id="submit-button">' + data.submitLabel + '</button>';
    html += '</form>';
    html += '<p id="result"></p>';
    html += '</div></div></section>';

    main.innerHTML = html;
    document.getElementById('signup-form').addEventListener('submit', handleSubmit);
}

function checkField(f, value) {
    if (value === '') {
        if (f.required) {
            return f.messages.required;
        }
        return '';
    }
    if (f.minLength && value.length < f.minLength) {
        return f.messages.minLength;
    }
    if (f.maxLength && value.length > f.maxLength) {
        return f.messages.maxLength;
    }
    if (f.pattern && !new RegExp(f.pattern).test(value)) {
        return f.messages.pattern;
    }
    return '';
}

function showError(name, message) {
    document.getElementById(name + '-error').textContent = message;
    if (message === '') {
        document.getElementById(name).classList.remove('invalid');
    } else {
        document.getElementById(name).classList.add('invalid');
    }
}

function showResult(type, message) {
    const result = document.getElementById('result');
    result.className = 'result ' + type;
    result.textContent = message;
}

function handleSubmit(event) {
    event.preventDefault();
    document.getElementById('result').className = '';
    document.getElementById('result').textContent = '';

    let valid = true;
    const details = {};

    formData.fields.forEach(f => {
        if (f.type !== 'checkboxes') {
            const value = document.getElementById(f.name).value.trim();
            const message = checkField(f, value);
            showError(f.name, message);
            if (message !== '') {
                valid = false;
            }
            details[f.name] = value;
        }
    });

    details.interests = [];
    document.querySelectorAll('input[name="interests"]').forEach(box => {
        if (box.checked) {
            details.interests.push(box.value);
        }
    });

    if (!valid) {
        showResult('failure', formData.messages.failure);
        return;
    }
    sendForm(details);
}

async function sendForm(details) {
    const button = document.getElementById('submit-button');
    button.disabled = true;
    button.textContent = formData.submittingLabel;

    try {
        const response = await fetch(formData.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(details)
        });
        const data = await response.json();

        if (response.ok) {
            document.getElementById('signup-form').reset();
            showResult('success', data.message);
        } else {
            if (data.errors) {
                for (const name in data.errors) {
                    showError(name, data.errors[name]);
                }
            }
            showResult('failure', data.message);
        }
    } catch (error) {
        showResult('failure', formData.messages.network);
    }

    button.disabled = false;
    button.textContent = formData.submitLabel;
}

loadLayout()
    .then(() => fetch('data/form.json'))
    .then(response => response.json())
    .then(data => {
        showPage(data);
        loadSiteScript();
    })
    .catch(error => {
        main.textContent = 'Sorry, this page could not be loaded.';
        console.log(error);
    });
