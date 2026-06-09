/**
 * Form validation utilities (ported from PHP to JS)
 */

function checkEmptyFields(requiredFieldsArray) {
    const formErrors = [];
    requiredFieldsArray.forEach(fieldName => {
        const value = document.querySelector(`[name="${fieldName}"]`)?.value;
        if (!value || value.trim() === '') {
            formErrors.push(`${fieldName} is a required field`);
        }
    });
    return formErrors;
}

function checkMinLength(fieldsToCheckLength) {
    const formErrors = [];
    for (const [fieldName, minLength] of Object.entries(fieldsToCheckLength)) {
        const value = document.querySelector(`[name="${fieldName}"]`)?.value || '';
        if (value.trim().length < minLength) {
            formErrors.push(`${fieldName} is too short, must be ${minLength} characters long`);
        }
    }
    return formErrors;
}

function checkEmail(data) {
    const formErrors = [];
    const key = 'email';
    if (key in data) {
        const value = data[key];
        if (value && value.trim() !== '') {
            const sanitized = value.replace(/[^a-zA-Z0-9@._+-]/g, '');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(sanitized)) {
                formErrors.push(`${key} is not a valid email address`);
            }
        }
    }
    return formErrors;
}

function showErrors(formErrorsArray) {
    if (!formErrorsArray || formErrorsArray.length === 0) return '';
    let html = `<ul class="list-unstyled mb-0" style="color: red;">`;
    formErrorsArray.forEach(err => {
        html += `<li>${err}</li>`;
    });
    html += `</ul>`;
    return html;
}

function showMessage(message, type = 'success') {
    const color = type === 'success' ? 'green' : 'red';
    return `<div class="alert alert-${type === 'success' ? 'success' : 'danger'} py-2 px-3 mb-3" role="alert" style="color:${color}">${message}</div>`;
}

export { checkEmptyFields, checkMinLength, checkEmail, showErrors, showMessage };
