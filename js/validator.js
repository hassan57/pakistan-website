// JSON Validation Script

/**
 * Validates the events JSON data structure
 * @param {any[]} data - The data array to validate
 * @returns {object} - { isValid: boolean, error?: string }
 */
function validateEvents(data) {
    if (!Array.isArray(data)) {
        return { isValid: false, error: "Events data must be an array." };
    }

    if (data.length === 0) {
        return { isValid: false, error: "No events found in data file." };
    }

    for (const [index, item] of data.entries()) {
        // Check if required fields exist
        if (!item.year || !item.title || !item.description) {
            return { 
                isValid: false, 
                error: `Event at index ${index} is missing required fields (year, title, or description).` 
            };
        }

        // Check if data types are correct
        if (typeof item.year !== 'string' || typeof item.title !== 'string' || typeof item.description !== 'string') {
            return { 
                isValid: false, 
                error: `Event at index ${index} has incorrect data types. All fields must be strings.` 
            };
        }
    }

    return { isValid: true };
}

/**
 * Validates the technologies JSON data structure
 * @param {any[]} data - The data array to validate
 * @returns {object} - { isValid: boolean, error?: string }
 */
function validateTechnologies(data) {
    if (!Array.isArray(data)) {
        return { isValid: false, error: "Technologies data must be an array." };
    }

    if (data.length === 0) {
        return { isValid: false, error: "No technologies found in data file." };
    }

    for (const [index, item] of data.entries()) {
        if (!item.name || !item.description) {
            return { 
                isValid: false, 
                error: `Technology at index ${index} is missing required fields (name or description).` 
            };
        }

        if (typeof item.name !== 'string' || typeof item.description !== 'string') {
            return { 
                isValid: false, 
                error: `Technology at index ${index} has incorrect data types. All fields must be strings.` 
            };
        }
    }

    return { isValid: true };
}
