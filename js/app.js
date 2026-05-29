/**
 * app.js - Main application initialization and event handling
 * 
 * Initializes the CO2 emissions calculator when the DOM is ready
 * Handles form submission and coordinates all calculation and rendering
 */

// ========================================
// FORM SUBMIT HANDLER (defined first for use in initialization)
// ========================================

/**
 * handleFormSubmit: Processes form submission and calculates emissions
 * 
 * Steps:
 * 1. Validate form inputs
 * 2. Show loading state
 * 3. Simulate processing with delay
 * 4. Perform calculations
 * 5. Render results
 * 6. Display results to user
 */
function handleFormSubmit(event) {
        // Prevent default form submission
        event.preventDefault();

        // ========================================
        // GET FORM VALUES
        // ========================================

        const originInput = document.getElementById('origin');
        const destinationInput = document.getElementById('destination');
        const distanceInput = document.getElementById('distance');
        const transportRadios = document.querySelectorAll('input[name="transport"]');

        const origin = originInput.value.trim();
        const destination = destinationInput.value.trim();
        const distance = parseFloat(distanceInput.value);

        // Get selected transport mode
        let selectedMode = 'car'; // Default value
        transportRadios.forEach(radio => {
            if (radio.checked) {
                selectedMode = radio.value;
            }
        });

        // ========================================
        // VALIDATE INPUTS
        // ========================================

        // Check if required fields are filled
        if (!origin || !destination || !distance) {
            alert('❌ Please fill in all fields: Origin, Destination, and Distance');
            return;
        }

        // Check if distance is positive
        if (distance <= 0) {
            alert('❌ Distance must be greater than 0 km');
            return;
        }

        // ========================================
        // SHOW LOADING STATE
        // ========================================

        const calculatorForm = document.getElementById('calculator-form');
        const submitButton = calculatorForm.querySelector('button[type="submit"]');
        UI.showLoading(submitButton);

        // Hide previous results sections
        UI.hideElement('results');
        UI.hideElement('comparison');
        UI.hideElement('carbon-credits');

        // ========================================
        // SIMULATE PROCESSING WITH DELAY
        // ========================================

        setTimeout(function() {
            try {
                // ========================================
                // PERFORM CALCULATIONS
                // ========================================

                console.log('📊 Calculating emissions...');

                // Calculate emission for selected transport mode
                const selectedModeEmission = Calculator.calculateEmission(distance, selectedMode);

                // Calculate car emission as baseline for comparison
                const carEmission = Calculator.calculateEmission(distance, 'car');

                // Calculate savings compared to car (only if mode is not car)
                let savings = null;
                if (selectedMode !== 'car') {
                    savings = Calculator.calculateSavings(selectedModeEmission, carEmission);
                }

                // Calculate all modes for comparison
                const allModes = Calculator.calculateAllModes(distance);

                // Calculate carbon credits
                const credits = Calculator.calculateCarbonCredits(selectedModeEmission);

                // Calculate carbon credit price estimates
                const priceEstimate = Calculator.estimatedCreditPrice(credits);

                // ========================================
                // BUILD DATA OBJECTS FOR RENDERING
                // ========================================

                const resultsData = {
                    origin: origin,
                    destination: destination,
                    distance: distance,
                    emission: selectedModeEmission,
                    mode: selectedMode,
                    savings: savings
                };

                const creditsData = {
                    credits: credits,
                    price: priceEstimate
                };

                // ========================================
                // RENDER RESULTS
                // ========================================

                console.log('🎨 Rendering results...');

                // Render and display main results
                const resultsHTML = UI.renderResults(resultsData);
                document.getElementById('results-content').innerHTML = resultsHTML;

                // Render and display mode comparison
                const comparisonHTML = UI.renderComparison(allModes, selectedMode);
                document.getElementById('comparison-content').innerHTML = comparisonHTML;

                // Render and display carbon credits information
                const creditsHTML = UI.renderCarbonCredits(creditsData);
                document.getElementById('carbon-credits-content').innerHTML = creditsHTML;

                // ========================================
                // SHOW RESULTS SECTIONS
                // ========================================

                UI.showElement('results');
                UI.showElement('comparison');
                UI.showElement('carbon-credits');

                // Scroll to results section
                UI.scrollToElement('results');

                console.log('✅ Calculations completed successfully');

                // Log calculation summary
                console.log({
                    distance: distance,
                    mode: selectedMode,
                    emission: selectedModeEmission,
                    credits: credits
                });

            } catch (error) {
                // ========================================
                // ERROR HANDLING
                // ========================================

                console.error('Error during calculation:', error);
                alert('❌ An error occurred while calculating. Please try again.');

            } finally {
                // ========================================
                // RESTORE BUTTON STATE
                // ========================================

                UI.hideLoading(submitButton);
            }

        }, 1500); // 1500ms delay to simulate processing
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🌍 Carbon Calculator initializing...');

    try {
        // Populate datalist with cities for autocomplete
        CONFIG.populateDetails();

        // Setup automatic distance filling when cities are selected
        CONFIG.setupDistanceAutoFill();

        // Get form element
        const calculatorForm = document.getElementById('calculator-form');

        if (!calculatorForm) {
            console.error('Calculator form not found');
            return;
        }

        // Add submit event listener to form
        calculatorForm.addEventListener('submit', handleFormSubmit);

        console.log('✅ Carbon Calculator initialized successfully');
    } catch (error) {
        console.error('Error during initialization:', error);
        alert('Error initializing calculator. Please refresh the page.');
    }
});
