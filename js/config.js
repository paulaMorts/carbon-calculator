/**
 * CONFIG - Global configuration object for the CO2 Emissions Calculator
 * 
 * Contains:
 * - EMISSION_FACTORS: CO2 emissions per km for each transport mode
 * - TRANSPORT_MODES: Metadata for each transport mode
 * - CARBON_CREDIT: Carbon credit pricing and conversion
 * - Methods for initializing the application
 */

const CONFIG = {
    // CO2 Emission factors in kg per kilometer
    EMISSION_FACTORS: {
        bicycle: 0,
        car: 0.12,
        bus: 0.089,
        truck: 0.96
    },

    // Transport mode metadata
    TRANSPORT_MODES: {
        bicycle: {
            label: 'Bicycle',
            icon: '🚴',
            color: '#10b981'
        },
        car: {
            label: 'Car',
            icon: '🚗',
            color: '#f59e0b'
        },
        bus: {
            label: 'Bus',
            icon: '🚌',
            color: '#3b82f6'
        },
        truck: {
            label: 'Truck',
            icon: '🚚',
            color: '#ef4444'
        }
    },

    // Carbon credit configuration
    CARBON_CREDIT: {
        KG_PER_CREDIT: 1000,
        PRICE_MIN_BRL: 50,
        PRICE_MAX_BRL: 150
    },

    /**
     * populateDetails: Populates the datalist with cities from RouteDB
     * 
     * Gets all cities from RouteDB.getAllCities()
     * Creates option elements for each city
     * Appends them to the datalist element
     */
    populateDetails: function() {
        // Get all unique cities from RouteDB
        const cities = RouteDB.getAllCities();
        
        // Get the datalist element
        const datalist = document.getElementById('cities-list');
        
        if (!datalist) {
            console.error('Datalist element with id "cities-list" not found');
            return;
        }
        
        // Clear existing options
        datalist.innerHTML = '';
        
        // Create and append option elements for each city
        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            datalist.appendChild(option);
        });
        
        console.log(`Populated datalist with ${cities.length} cities`);
    },

    /**
     * setupDistanceAutoFill: Sets up automatic distance filling based on route selection
     * 
     * Adds event listeners to origin and destination inputs
     * Automatically fills distance when both cities are selected
     * Allows manual distance entry when checkbox is checked
     * Shows/hides helper text based on distance status
     */
    setupDistanceAutoFill: function() {
        // Get DOM elements
        const originInput = document.getElementById('origin');
        const destinationInput = document.getElementById('destination');
        const distanceInput = document.getElementById('distance');
        const manualCheckbox = document.getElementById('manual-distance');
        const helperText = document.querySelector('.calculator__helper-text');
        
        // Validate all elements exist
        if (!originInput || !destinationInput || !distanceInput || !manualCheckbox || !helperText) {
            console.error('One or more required elements not found for distance auto-fill setup');
            return;
        }
        
        /**
         * Attempts to find and fill distance between two cities
         */
        const tryFillDistance = () => {
            const origin = originInput.value.trim();
            const destination = destinationInput.value.trim();
            
            // Check if both inputs are filled
            if (!origin || !destination) {
                distanceInput.value = '';
                helperText.textContent = 'The distance will be auto-populated';
                helperText.style.color = 'var(--text-light)';
                return;
            }
            
            // Try to find distance between cities
            const distance = RouteDB.findDistance(origin, destination);
            
            if (distance !== null) {
                // Distance found - fill input and make readonly
                distanceInput.value = distance;
                distanceInput.readOnly = true;
                helperText.textContent = '✓ Distance auto-populated successfully';
                helperText.style.color = 'var(--primary)';
                console.log(`Distance found: ${distance}km`);
            } else {
                // Distance not found - suggest manual input
                distanceInput.value = '';
                distanceInput.readOnly = true;
                helperText.textContent = 'Route not found. Enable "Insert distance" to enter manually';
                helperText.style.color = 'var(--warning)';
                console.log(`Route not found: ${origin} -> ${destination}`);
            }
        };
        
        // Add change event listeners to origin and destination inputs
        originInput.addEventListener('change', tryFillDistance);
        destinationInput.addEventListener('change', tryFillDistance);
        
        // Add change listener to manual distance checkbox
        manualCheckbox.addEventListener('change', function() {
            if (this.checked) {
                // Checkbox is checked - allow manual entry
                distanceInput.readOnly = false;
                distanceInput.value = '';
                helperText.textContent = 'Enter the distance manually (in kilometers)';
                helperText.style.color = 'var(--text-light)';
                distanceInput.focus();
            } else {
                // Checkbox is unchecked - try auto-fill again
                tryFillDistance();
            }
        });
        
        console.log('Distance auto-fill setup completed');
    }
};
