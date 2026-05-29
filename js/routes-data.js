/**
 * RouteDB - Global object containing Brazilian routes and distance lookup methods
 * 
 * Structure:
 * - routes: Array of route objects with origin, destination, and distanceKm
 * - Methods: getAllCities(), findDistance(origin, destination)
 */

const RouteDB = {
    // Array of route objects with origin, destination, and distance in kilometers
    routes: [
        // Capital to Capital Routes
        { origin: 'São Paulo - SP', destination: 'Rio de Janeiro - RJ', distanceKm: 430 },
        { origin: 'São Paulo - SP', destination: 'Brasília - DF', distanceKm: 1015 },
        { origin: 'Rio de Janeiro - RJ', destination: 'Brasília - DF', distanceKm: 1148 },
        { origin: 'Belo Horizonte - MG', destination: 'Brasília - DF', distanceKm: 735 },
        { origin: 'Salvador - BA', destination: 'Brasília - DF', distanceKm: 1473 },
        { origin: 'São Paulo - SP', destination: 'Salvador - BA', distanceKm: 1959 },
        { origin: 'Rio de Janeiro - RJ', destination: 'Salvador - BA', distanceKm: 1605 },

        // Southeast Region Routes
        { origin: 'São Paulo - SP', destination: 'Campinas - SP', distanceKm: 95 },
        { origin: 'São Paulo - SP', destination: 'Santos - SP', distanceKm: 72 },
        { origin: 'São Paulo - SP', destination: 'Sorocaba - SP', distanceKm: 108 },
        { origin: 'Rio de Janeiro - RJ', destination: 'Niterói - RJ', distanceKm: 13 },
        { origin: 'Rio de Janeiro - RJ', destination: 'Petrópolis - RJ', distanceKm: 68 },
        { origin: 'Rio de Janeiro - RJ', destination: 'Cabo Frio - RJ', distanceKm: 168 },
        { origin: 'Belo Horizonte - MG', destination: 'Ouro Preto - MG', distanceKm: 100 },
        { origin: 'Belo Horizonte - MG', destination: 'Divinópolis - MG', distanceKm: 160 },
        { origin: 'Belo Horizonte - MG', destination: 'Montes Claros - MG', distanceKm: 390 },

        // Northeast Region Routes
        { origin: 'Salvador - BA', destination: 'Feira de Santana - BA', distanceKm: 113 },
        { origin: 'Salvador - BA', destination: 'Ilhéus - BA', distanceKm: 463 },
        { origin: 'Recife - PE', destination: 'Olinda - PE', distanceKm: 8 },
        { origin: 'Recife - PE', destination: 'Caruaru - PE', distanceKm: 134 },
        { origin: 'Fortaleza - CE', destination: 'Caucaia - CE', distanceKm: 31 },
        { origin: 'Fortaleza - CE', destination: 'Juazeiro do Norte - CE', distanceKm: 542 },
        { origin: 'Natal - RN', destination: 'Parnamirim - RN', distanceKm: 35 },
        { origin: 'São Luís - MA', destination: 'Imperatriz - MA', distanceKm: 638 },

        // South Region Routes
        { origin: 'Curitiba - PR', destination: 'Londrina - PR', distanceKm: 360 },
        { origin: 'Curitiba - PR', destination: 'Maringá - PR', distanceKm: 414 },
        { origin: 'Porto Alegre - RS', destination: 'Caxias do Sul - RS', distanceKm: 130 },
        { origin: 'Porto Alegre - RS', destination: 'Pelotas - RS', distanceKm: 270 },
        { origin: 'Florianópolis - SC', destination: 'Blumenau - SC', distanceKm: 290 },
        { origin: 'Florianópolis - SC', destination: 'Joinville - SC', distanceKm: 314 },

        // North Region Routes
        { origin: 'Manaus - AM', destination: 'Parintins - AM', distanceKm: 369 },
        { origin: 'Belém - PA', destination: 'Marabá - PA', distanceKm: 545 },
        { origin: 'Belém - PA', destination: 'Santarém - PA', distanceKm: 695 },
        { origin: 'Palmas - TO', destination: 'Araguaína - TO', distanceKm: 262 },

        // Center-West Region Routes
        { origin: 'Brasília - DF', destination: 'Goiânia - GO', distanceKm: 209 },
        { origin: 'Goiânia - GO', destination: 'Anápolis - GO', distanceKm: 55 },
        { origin: 'Campo Grande - MS', destination: 'Dourados - MS', distanceKm: 225 },
        { origin: 'Cuiabá - MT', destination: 'Rondonópolis - MT', distanceKm: 218 },

        // Inter-region Popular Routes
        { origin: 'São Paulo - SP', destination: 'Curitiba - PR', distanceKm: 408 },
        { origin: 'São Paulo - SP', destination: 'Belo Horizonte - MG', distanceKm: 586 },
        { origin: 'Rio de Janeiro - RJ', destination: 'Belo Horizonte - MG', distanceKm: 434 },
    ],

    /**
     * getAllCities: Returns a unique, sorted array of all city names from routes
     * 
     * @returns {Array<string>} Sorted array of unique city names
     */
    getAllCities: function() {
        const cities = new Set();
        
        this.routes.forEach(route => {
            cities.add(route.origin);
            cities.add(route.destination);
        });
        
        return Array.from(cities).sort();
    },

    /**
     * findDistance: Finds the distance between two cities
     * 
     * Searches bidirectionally (origin->destination and destination->origin)
     * Normalizes input by trimming whitespace and converting to lowercase for comparison
     * 
     * @param {string} origin - The origin city name
     * @param {string} destination - The destination city name
     * @returns {number|null} Distance in kilometers if found, null otherwise
     */
    findDistance: function(origin, destination) {
        // Normalize inputs: trim whitespace and convert to lowercase
        const normalizedOrigin = origin.trim().toLowerCase();
        const normalizedDestination = destination.trim().toLowerCase();
        
        // Search for matching route in both directions
        const route = this.routes.find(r => {
            const routeOrigin = r.origin.toLowerCase();
            const routeDestination = r.destination.toLowerCase();
            
            // Check if route matches in either direction
            return (
                (routeOrigin === normalizedOrigin && routeDestination === normalizedDestination) ||
                (routeOrigin === normalizedDestination && routeDestination === normalizedOrigin)
            );
        });
        
        // Return distance if route found, null otherwise
        return route ? route.distanceKm : null;
    }
};
