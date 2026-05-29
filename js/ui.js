/**
 * UI - Global object containing UI utility methods and rendering functions
 * 
 * Utility Methods:
 * - formatNumber(number, decimals): Format number with pt-BR locale
 * - formatCurrency(value): Format as Brazilian currency (R$)
 * - showElement(elementId): Remove hidden class from element
 * - hideElement(elementId): Add hidden class to element
 * - scrollToElement(elementId): Smooth scroll to element
 * 
 * Rendering Methods:
 * - renderResults(data): Render emission results
 * - renderComparison(modesArray, selectedMode): Render transport mode comparison
 * - renderCarbonCredits(creditsData): Render carbon credit information
 * 
 * Loading Methods:
 * - showLoading(buttonElement): Show loading spinner
 * - hideLoading(buttonElement): Hide loading spinner
 */

const UI = {
    // ========================================
    // UTILITY METHODS
    // ========================================

    /**
     * formatNumber: Formats a number with pt-BR locale and thousand separators
     * 
     * @param {number} number - Number to format
     * @param {number} decimals - Number of decimal places (default: 2)
     * @returns {string} Formatted number string (e.g., "1.234,56")
     */
    formatNumber: function(number, decimals = 2) {
        return Number(number).toLocaleString('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
    },

    /**
     * formatCurrency: Formats a value as Brazilian currency (R$)
     * 
     * @param {number} value - Value to format as currency
     * @returns {string} Formatted currency string (e.g., "R$ 1.234,56")
     */
    formatCurrency: function(value) {
        return value.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    },

    /**
     * showElement: Shows an element by removing the hidden class
     * 
     * @param {string} elementId - ID of element to show
     */
    showElement: function(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.classList.remove('hidden');
        } else {
            console.warn(`Element with id "${elementId}" not found`);
        }
    },

    /**
     * hideElement: Hides an element by adding the hidden class
     * 
     * @param {string} elementId - ID of element to hide
     */
    hideElement: function(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.classList.add('hidden');
        } else {
            console.warn(`Element with id "${elementId}" not found`);
        }
    },

    /**
     * scrollToElement: Smoothly scrolls to an element
     * 
     * @param {string} elementId - ID of element to scroll to
     */
    scrollToElement: function(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        } else {
            console.warn(`Element with id "${elementId}" not found`);
        }
    },

    // ========================================
    // RENDERING METHODS
    // ========================================

    /**
     * renderResults: Renders the calculation results display
     * 
     * Creates cards showing:
     * - Route (origin → destination)
     * - Distance (in km)
     * - Emission (CO2 in kg)
     * - Transport mode (icon and label)
     * - Savings (if mode is not car)
     * 
     * @param {Object} data - Result data object
     *        { origin, destination, distance, emission, mode, savings }
     * @returns {string} HTML string for results display
     */
    renderResults: function(data) {
        const modeInfo = CONFIG.TRANSPORT_MODES[data.mode];
        
        // Route card
        const routeCard = `
            <div class="results__card results__card--primary">
                <div class="results__card-label">Route</div>
                <div class="results__card-value">${data.origin} → ${data.destination}</div>
            </div>
        `;
        
        // Distance card
        const distanceCard = `
            <div class="results__card results__card--primary">
                <div class="results__card-label">Distance</div>
                <div class="results__card-value">${this.formatNumber(data.distance, 0)} km</div>
            </div>
        `;
        
        // Emission card
        const emissionCard = `
            <div class="results__card results__card--primary">
                <div class="results__card-label">CO2 Emission</div>
                <div class="results__card-value">🍃 ${this.formatNumber(data.emission, 2)} kg</div>
            </div>
        `;
        
        // Transport mode card
        const transportCard = `
            <div class="results__card results__card--primary">
                <div class="results__card-label">Transport</div>
                <div class="results__card-value">${modeInfo.icon} ${modeInfo.label}</div>
            </div>
        `;
        
        // Savings card (only if mode is not car and savings exist)
        let savingsCard = '';
        if (data.mode !== 'car' && data.savings) {
            savingsCard = `
                <div class="results__card results__card--success">
                    <div class="results__card-label">Emissions Saved vs Car</div>
                    <div class="results__card-value">-${this.formatNumber(data.savings.savedKg, 2)} kg (${this.formatNumber(data.savings.percentage, 1)}%)</div>
                </div>
            `;
        }
        
        // Combine all cards
        const resultsHTML = `
            <div class="results__container">
                ${routeCard}
                ${distanceCard}
                ${emissionCard}
                ${transportCard}
                ${savingsCard}
            </div>
        `;
        
        return resultsHTML;
    },

    /**
     * renderComparison: Renders transport mode comparison with progress bars
     * 
     * Creates comparison cards for each mode showing:
     * - Mode icon and label
     * - Emission and percentage vs car
     * - Color-coded progress bar (green: 0-25%, yellow: 25-75%, orange: 75-100%, red: >100%)
     * - Selected badge if mode is currently selected
     * 
     * @param {Array} modesArray - Array of mode objects from Calculator.calculateAllModes()
     * @param {string} selectedMode - Currently selected transport mode
     * @returns {string} HTML string for comparison display
     */
    renderComparison: function(modesArray, selectedMode) {
        // Find max emission for reference (100% of scale)
        const maxEmission = Math.max(...modesArray.map(m => m.emission));
        
        // Create comparison item for each mode
        const comparisonItems = modesArray.map(item => {
            const modeInfo = CONFIG.TRANSPORT_MODES[item.mode];
            const isSelected = item.mode === selectedMode;
            const barWidth = maxEmission > 0 ? (item.emission / maxEmission) * 100 : 0;
            
            // Determine bar color based on percentage
            let barColor = '#10b981'; // Green (0-25%)
            if (item.percentageVsCar > 25 && item.percentageVsCar <= 75) {
                barColor = '#f59e0b'; // Yellow (25-75%)
            } else if (item.percentageVsCar > 75 && item.percentageVsCar <= 100) {
                barColor = '#f97316'; // Orange (75-100%)
            } else if (item.percentageVsCar > 100) {
                barColor = '#ef4444'; // Red (>100%)
            }
            
            const selectedBadge = isSelected ? '<span class="comparison__badge">Selected</span>' : '';
            const selectedClass = isSelected ? ' comparison__item--selected' : '';
            
            return `
                <div class="comparison__item${selectedClass}">
                    <div class="comparison__header">
                        <div class="comparison__mode">
                            <span class="comparison__icon">${modeInfo.icon}</span>
                            <span class="comparison__label">${modeInfo.label}</span>
                        </div>
                        ${selectedBadge}
                    </div>
                    <div class="comparison__stats">
                        <span class="comparison__emission">${this.formatNumber(item.emission, 2)} kg CO2</span>
                        <span class="comparison__percentage">${this.formatNumber(item.percentageVsCar, 1)}% vs Car</span>
                    </div>
                    <div class="comparison__bar-container">
                        <div class="comparison__bar" style="width: ${barWidth}%; background-color: ${barColor};"></div>
                    </div>
                </div>
            `;
        }).join('');
        
        // Helpful tip box
        const tipBox = `
            <div class="comparison__tip">
                <p><strong>💡 Tip:</strong> Choosing a cleaner transport mode significantly reduces your carbon footprint!</p>
            </div>
        `;
        
        return `
            <div class="comparison__container">
                ${comparisonItems}
                ${tipBox}
            </div>
        `;
    },

    /**
     * renderCarbonCredits: Renders carbon credit information
     * 
     * Displays:
     * - Number of credits (1 credit = 1000 kg CO2)
     * - Estimated price range and average
     * - Information about carbon credits
     * - Compensate button
     * 
     * @param {Object} creditsData - Credit data object
     *        { credits: number, price: { min, max, average } }
     * @returns {string} HTML string for carbon credits display
     */
    renderCarbonCredits: function(creditsData) {
        const { credits, price } = creditsData;
        
        // Credits card
        const creditsCard = `
            <div class="carbon-credits__card">
                <div class="carbon-credits__label">Carbon Credits Needed</div>
                <div class="carbon-credits__value">${this.formatNumber(credits, 4)}</div>
                <div class="carbon-credits__helper">1 credit = 1,000 kg CO2</div>
            </div>
        `;
        
        // Price card
        const priceCard = `
            <div class="carbon-credits__card">
                <div class="carbon-credits__label">Estimated Price</div>
                <div class="carbon-credits__value">${this.formatCurrency(price.average)}</div>
                <div class="carbon-credits__range">${this.formatCurrency(price.min)} - ${this.formatCurrency(price.max)}</div>
            </div>
        `;
        
        // Info box
        const infoBox = `
            <div class="carbon-credits__info">
                <h3 class="carbon-credits__info-title">About Carbon Credits</h3>
                <p class="carbon-credits__info-text">
                    Carbon credits represent the right to emit one metric ton of CO2 equivalent. 
                    They are a key tool for combating climate change. Purchasing carbon credits 
                    supports environmental projects and offsets your carbon emissions.
                </p>
            </div>
        `;
        
        // Compensate button
        const compensateButton = `
            <button class="carbon-credits__button">Compensate</button>
        `;
        
        return `
            <div class="carbon-credits__container">
                <div class="carbon-credits__grid">
                    ${creditsCard}
                    ${priceCard}
                </div>
                ${infoBox}
                ${compensateButton}
            </div>
        `;
    },

    // ========================================
    // LOADING METHODS
    // ========================================

    /**
     * showLoading: Shows a loading spinner and disables the button
     * 
     * Saves the original button text and shows a spinner with "Calculating..." text
     * 
     * @param {HTMLElement} buttonElement - Button element to show loading state
     */
    showLoading: function(buttonElement) {
        // Save original text in data attribute
        buttonElement.dataset.originalText = buttonElement.textContent;
        
        // Disable button
        buttonElement.disabled = true;
        
        // Show spinner and loading text
        buttonElement.innerHTML = '<span class="spinner"></span> Calculating...';
    },

    /**
     * hideLoading: Hides the loading spinner and restores the button
     * 
     * Restores button to original state with its original text
     * 
     * @param {HTMLElement} buttonElement - Button element to restore
     */
    hideLoading: function(buttonElement) {
        // Enable button
        buttonElement.disabled = false;
        
        // Restore original text from data attribute
        buttonElement.textContent = buttonElement.dataset.originalText || 'Calculate emissions';
    }
};
