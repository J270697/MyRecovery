/* jshint browser: true, esversion: 6 */
/* globals U, addErrorMessage, removeErrorMessage */
// Script - register.js (adapted from the supplied Working With Forms exercise)
// MyRecovery Contact Form - Version 1.1
// This script validates the existing enquiry form with Australian field formats.

// Function called when the form is submitted.
// Function validates the form data and displays feedback without sending real data.
function validateForm(e) {
    'use strict';

    if (typeof e === 'undefined') e = window.event;

    // Get form references with the supplied utilities.js helper:
    var firstName = U.$('fname');
    var lastName = U.$('lname');
    var email = U.$('email');
    var phone = U.$('phone');
    var postcode = U.$('postcode');
    var category = U.$('enquiryCat');
    var message = U.$('message');
    var terms = U.$('consent');
    var feedback = U.$('formFeedback');
    var error = false;

    // Adapted from the original registration example: accept common name punctuation.
    if (/^[A-Z][A-Z .'-]{1,49}$/i.test(firstName.value.trim())) {
        removeErrorMessage('fname');
    } else {
        addErrorMessage('fname', 'Please enter your first name (2-50 characters).');
        error = true;
    }

    if (/^[A-Z][A-Z .'-]{1,49}$/i.test(lastName.value.trim())) {
        removeErrorMessage('lname');
    } else {
        addErrorMessage('lname', 'Please enter your last name (2-50 characters).');
        error = true;
    }

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        removeErrorMessage('email');
    } else {
        addErrorMessage('email', 'Please enter a valid email address.');
        error = true;
    }

    // Australian mobile number: exactly ten digits beginning 04.
    if (/^04\d{8}$/.test(phone.value.trim())) {
        removeErrorMessage('phone');
    } else {
        addErrorMessage('phone', 'Enter a 10-digit Australian mobile number starting with 04.');
        error = true;
    }

    // Australian postcode: exactly four digits.
    if (/^\d{4}$/.test(postcode.value.trim())) {
        removeErrorMessage('postcode');
    } else {
        addErrorMessage('postcode', 'Please enter a four-digit Australian postcode.');
        error = true;
    }

    if (category.selectedIndex !== 0) {
        removeErrorMessage('enquiryCat');
    } else {
        addErrorMessage('enquiryCat', 'Please select an enquiry category.');
        error = true;
    }

    if (message.value.trim().length > 0) {
        removeErrorMessage('message');
    } else {
        addErrorMessage('message', 'Please enter your message.');
        error = true;
    }

    if (terms.checked) {
        removeErrorMessage('consent');
    } else {
        addErrorMessage('consent', 'Please confirm this is a demonstration form.');
        error = true;
    }

    // Demo only. Never send personal or medical information to a server.
    if (e.preventDefault) {
        e.preventDefault();
    } else {
        e.returnValue = false;
    }

    if (error) {
        feedback.textContent = 'Please correct the highlighted fields before submitting.';
    } else {
        feedback.textContent = 'Your form is valid! This is a demonstration form; no information was sent.';
    }
    return !error;
}

// Function called when the consent checkbox changes.
// Function enables and disables the submit button, as in the provided example.
function toggleSubmit() {
    'use strict';

    var submit = U.$('submit');
    submit.disabled = !U.$('consent').checked;
}

// Establish functionality on window load (bottom-up starter-file pattern).
window.onload = function() {
    'use strict';

    U.addEvent(U.$('contactForm'), 'submit', validateForm);
    U.$('submit').disabled = true;
    U.addEvent(U.$('consent'), 'change', toggleSubmit);

    // The original utility shows/hides a label tooltip on focus and hover.
    U.enableTooltips('phone');
};
