/* jshint browser: true, esversion: 6 */
// Script - errorMessages.js
// This script defines functions for adding and removing error messages.

// This function adds the error message.
// It takes two arguments: the form element ID and the message.
/* jshint browser: true, esversion: 6 */
/* exported addErrorMessage, removeErrorMessage */

function addErrorMessage(id, msg) {
   	'use strict';
    
    // Get the form element reference:
    var elem = document.getElementById(id);
    
    // Define the new span's ID value:
    var newId = id + 'Error';
    
    // Check for the existence of the span:
    var span = document.getElementById(newId);
    if (span) {
        span.textContent = msg; // Update the existing message.
    } else { // Create new.
    
        // Create the span:
        span = document.createElement('span');
        span.id = newId;
		span.className = 'error';
        span.appendChild(document.createTextNode(msg));
        
        // Add the span to the parent:
        elem.parentNode.appendChild(span);
        // The input's label is a sibling, even when whitespace is present.
        var label = elem.parentNode.querySelector('label[for="' + id + '"]');
        if (label) label.classList.add('error');

    } // End of main IF-ELSE.
    elem.setAttribute('aria-invalid', 'true');
    // Allow a screen reader to associate each new message with its field.
    var descriptions = elem.getAttribute('aria-describedby') || '';
    if (descriptions.split(' ').indexOf(newId) === -1) {
        elem.setAttribute('aria-describedby', (descriptions + ' ' + newId).trim());
    }

} // End of addErrorMessage() function.

// This function removes the error message.
// It takes one argument: the form element ID.
function removeErrorMessage(id) {
   	'use strict';

    // Get references to the field and its inline error message:
    var elem = document.getElementById(id);
    var span = document.getElementById(id + 'Error');
	if (span) {
    
	    // Remove the class from the label:
	    var label = elem.parentNode.querySelector('label[for="' + id + '"]');
	    if (label) label.classList.remove('error');
    
	    // Remove the span:
	    span.parentNode.removeChild(span);

	} // End of IF.
    if (elem) {
        elem.removeAttribute('aria-invalid');
        var descriptions = (elem.getAttribute('aria-describedby') || '').split(' ');
        descriptions = descriptions.filter(function(part) {return part !== id + 'Error'; });
        if (descriptions.join(' ').trim()) {
            elem.setAttribute('aria-describedby', descriptions.join(' ').trim());
        } else {
            elem.removeAttribute('aria-describedby');
        }
    }
    
} // End of removeErrorMessage() function.
