/*
    --------------------------------------------------
    ----------  javascript.antonydev.tech/  ----------
    ----------  /src/utils/create-route.js  ----------
    --------------------------------------------------
*/


/**
 * @typedef {import('../types/route-types.js').Route} Route
 */


/**
 * Helper para crear rutas SPA con path normalizado
 * - Añade '/' al inicio y al final si no existen
 *
 * @param {Route} route
 * @returns {Route} ruta normalizada
 */

export const createRoute = (route) => {

    /**
     * Normaliza el path de la ruta
     * @param {string} path 
     * @returns {string}
     */
    
    const normalizePath = (path) => {
        
        if (!path.startsWith('/')) 
            path = '/' + path;
        
        if (!path.endsWith('/')) 
            path = path + '/';
        
        return path;

    };

    
    return {
        ...route,
        path: normalizePath(route.path),
    };

};
