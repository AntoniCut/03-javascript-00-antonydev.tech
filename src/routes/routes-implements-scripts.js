/*
    -----------------------------------------------------
    ----------  /javascript.antonydev.tech/  ------------
    ----------  /src/routes/  ---------------------------
    ----------  /routes-implements-scripts.js  ----------
    -----------------------------------------------------
*/



/**
 * @typedef {import('../types/route-types.js').Route} Route
 */

//  -----  Components  -----
import { Header } from '@components/layout/layout-header.js';
import { Navbar } from '@components/layout/layout-navbar.js';
import { Footer } from '@components/layout/layout-footer.js';

//  -----  Utils  -----
import { createRoute } from '@utils/create-route.js';

//  -----  Pages  -----
import { ImplementsScripts } from '@pages/Implements-scripts.js';

//  -----  Scripts  -----
import { scriptHome } from '@scripts/script-home.js';
import { scriptHome2 } from '@/scripts/script-home-2.js';





/**
 *  - `Array de rutas de la SPA`
 *  - rutas que demuestran diferentes formas de `implementar scripts`
 *  - Se utiliza el helper `createRoute` para normalizar el path y evitar problemas con barras iniciales/finales
 *  @type {Route[]}
 */

export const routesImplementsScripts = [

    createRoute({
        
        id: 'implementsScripts',
        LayoutHeaderComponent: Header,
        LayoutNavbarComponent: Navbar,
        LayoutMainComponent: ImplementsScripts,
        LayoutFooterComponent: Footer,
        favicon: '/favicon/vite.svg',
        pageTitle: 'Como implementar scripts en la SPA',
        path: 'implements-scripts',
        headerTitle: 'Implementación de Scripts en la SPA',
        styles: '',
        
        scripts: [
            scriptHome,                        
            scriptHome2
        ]

    }),

   
];
