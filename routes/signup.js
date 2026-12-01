const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const file = path.join(__dirname, '..', 'storage', 'signups.json');
const interestOptions = ['water', 'ocean', 'climate'];

function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function checkName(value, label) {
    if (typeof value !== 'string' || value.trim().length < 2 || value.trim().length > 50) {
        return label + ' must contain 2-50 characters.';
    }
    if (!/^[A-Za-z' -]+$/.test(value.trim())) {
        return label + ' can only contain letters, spaces, hyphens and apostrophes.';
    }
    return '';
}

function checkEmail(value) {
    if (typeof value !== 'string' || value.trim().length > 254) {
        return 'Enter a valid email address.';
    }
    if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(value.trim())) {
        return 'Enter a valid email address, for example name@example.com.';
    }
    return '';
}

function checkComments(value) {
    if (typeof value !== 'string' || value.trim().length < 10 || value.trim().length > 500) {
        return 'Comments must contain 10-500 characters.';
    }
    return '';
}

router.post('/signup', (req, res) => {
    const body = req.body;

    const errors = {};
    const firstNameError = checkName(body.firstName, 'First name');
    const lastNameError = checkName(body.lastName, 'Last name');
    const emailError = checkEmail(body.email);
    const commentsError = checkComments(body.comments);

    if (firstNameError) errors.firstName = firstNameError;
    if (lastNameError) errors.lastName = lastNameError;
    if (emailError) errors.email = emailError;
    if (commentsError) errors.comments = commentsError;

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Your sign-up was not submitted. Please check the form and try again.',
            errors: errors
        });
    }

    const interests = [];
    if (Array.isArray(body.interests)) {
        body.interests.forEach(item => {
            if (interestOptions.includes(item) && !interests.includes(item)) {
                interests.push(item);
            }
        });
    }

    const email = body.email.trim().toLowerCase();

    fs.readFile(file, 'utf8', (err, data) => {
        let signups = [];
        if (!err) {
            try {
                signups = JSON.parse(data);
            } catch (e) {
                return res.status(500).json({
                    success: false,
                    message: 'Something went wrong on our side. Please try again later.'
                });
            }
        }

        for (let i = 0; i < signups.length; i++) {
            if (signups[i].email === email) {
                return res.status(409).json({
                    success: false,
                    message: 'This email address is already subscribed.',
                    errors: { email: 'This email address is already subscribed.' }
                });
            }
        }

        signups.push({
            firstName: escapeHtml(body.firstName.trim()),
            lastName: escapeHtml(body.lastName.trim()),
            email: escapeHtml(email),
            interests: interests,
            comments: escapeHtml(body.comments.trim()),
            date: new Date().toISOString()
        });

        fs.writeFile(file, JSON.stringify(signups, null, 4), err => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Something went wrong on our side. Please try again later.'
                });
            }
            res.status(201).json({
                success: true,
                message: 'Thank you for subscribing. You will receive our next newsletter soon.'
            });
        });
    });
});

module.exports = router;
