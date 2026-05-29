/**
 * Calculator - Global object containing emission calculation methods
 * 
 * Methods:
 * - calculateEmission(distanceKm, transportMode): Calculate CO2 emission for a trip
 * - calculateAllModes(distanceKm): Calculate emissions for all transport modes
 * - calculateSavings(emission, baselineEmission): Calculate emissions savings
 * - calculateCarbonCredits(emissionKg): Convert emissions to carbon credits
 * - estimatedCreditPrice(credits): Estimate price range for carbon credits
 */

const Calculator = {
    /**
     * calculateEmission: Calculates CO2 emissions for a given distance and transport mode
     * 
     * Formula: distance (km) × emission factor (kg CO2/km) = total CO2 emission (kg)
     * 
     * @param {number} distanceKm - Distance traveled in kilometers
     * @param {string} transportMode - Transport mode key (bicycle, car, bus, truck)
     * @returns {number} CO2 emission in kg, rounded to 2 decimal places
     */
    calculateEmission: function(distanceKm, transportMode) {
        // Get emission factor for the transport mode
        const emissionFactor = CONFIG.EMISSION_FACTORS[transportMode];
        
        if (emissionFactor === undefined) {
            console.error(`Invalid transport mode: ${transportMode}`);
            return 0;
        }
        
        // Calculate emission: distance × emission factor
        const emission = distanceKm * emissionFactor;
        
        // Return rounded to 2 decimal places
        return Math.round(emission * 100) / 100;
    },

    /**
     * calculateAllModes: Calculates emissions for all available transport modes
     * 
     * Compares each mode against car as baseline (100%)
     * Returns sorted array from lowest to highest emission
     * 
     * @param {number} distanceKm - Distance traveled in kilometers
     * @returns {Array} Array of emission objects sorted by emission amount
     *          Each object contains: { mode, emission, percentageVsCar }
     */
    calculateAllModes: function(distanceKm) {
        const results = [];
        const emissionFactors = CONFIG.EMISSION_FACTORS;
        
        // Calculate car emission as baseline for comparison
        const carEmission = this.calculateEmission(distanceKm, 'car');
        
        // Calculate emission for each transport mode
        for (const mode in emissionFactors) {
            const emission = this.calculateEmission(distanceKm, mode);
            
            // Calculate percentage compared to car (baseline = 100%)
            const percentageVsCar = carEmission > 0 
                ? Math.round((emission / carEmission * 100) * 100) / 100
                : 0;
            
            results.push({
                mode: mode,
                emission: emission,
                percentageVsCar: percentageVsCar
            });
        }
        
        // Sort by emission amount (lowest first)
        results.sort((a, b) => a.emission - b.emission);
        
        console.log('Calculated emissions for all modes:', results);
        return results;
    },

    /**
     * calculateSavings: Calculates emissions savings between two options
     * 
     * Compares current emission against baseline (reference) emission
     * Useful for showing savings when choosing a cleaner transport mode
     * 
     * @param {number} emission - Current emission in kg CO2
     * @param {number} baselineEmission - Reference baseline emission in kg CO2
     * @returns {Object} Object with savedKg and percentage
     *          { savedKg: number, percentage: number }
     */
    calculateSavings: function(emission, baselineEmission) {
        // Calculate saved kilograms
        const savedKg = Math.round((baselineEmission - emission) * 100) / 100;
        
        // Calculate percentage saved (avoid division by zero)
        const percentage = baselineEmission > 0
            ? Math.round(((baselineEmission - emission) / baselineEmission * 100) * 100) / 100
            : 0;
        
        return {
            savedKg: savedKg,
            percentage: percentage
        };
    },

    /**
     * calculateCarbonCredits: Converts kg of CO2 emissions to carbon credits
     * 
     * Uses CONFIG.CARBON_CREDIT.KG_PER_CREDIT as conversion factor
     * 1 credit = 1000 kg CO2 (by default)
     * 
     * @param {number} emissionKg - Total CO2 emission in kilograms
     * @returns {number} Number of carbon credits, rounded to 4 decimal places
     */
    calculateCarbonCredits: function(emissionKg) {
        // Convert kg CO2 to credits
        const credits = emissionKg / CONFIG.CARBON_CREDIT.KG_PER_CREDIT;
        
        // Return rounded to 4 decimal places for precision
        return Math.round(credits * 10000) / 10000;
    },

    /**
     * estimatedCreditPrice: Estimates the price range for carbon credits
     * 
     * Calculates min, max, and average price based on current credit amount
     * Uses pricing range from CONFIG.CARBON_CREDIT (PRICE_MIN_BRL to PRICE_MAX_BRL)
     * 
     * @param {number} credits - Number of carbon credits
     * @returns {Object} Price estimation object
     *          { min: number, max: number, average: number }
     *          All values in BRL (Brazilian Real), rounded to 2 decimal places
     */
    estimatedCreditPrice: function(credits) {
        // Calculate minimum price (credits × minimum BRL price)
        const minPrice = Math.round(
            (credits * CONFIG.CARBON_CREDIT.PRICE_MIN_BRL) * 100
        ) / 100;
        
        // Calculate maximum price (credits × maximum BRL price)
        const maxPrice = Math.round(
            (credits * CONFIG.CARBON_CREDIT.PRICE_MAX_BRL) * 100
        ) / 100;
        
        // Calculate average price
        const averagePrice = Math.round(
            ((minPrice + maxPrice) / 2) * 100
        ) / 100;
        
        return {
            min: minPrice,
            max: maxPrice,
            average: averagePrice
        };
    }
};
