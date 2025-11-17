/*
    ------------------------------------------------------------
    ----------  /javascript.antonydev.tech/  -------------------
    ----------  /src/routes/  ----------------------------------
    ----------  /routes-javascript-antonydev-tech.js  ----------
    ------------------------------------------------------------
*/



/**
 * @typedef {import('../types/route-types.js').Route} Route
 */

//  -----  Importa los componentes de layout  -----
import { Header } from '@components/layout/layout-header.js';
import { Navbar } from '@components/layout/layout-navbar.js';
import { Main } from '@components/layout/layout-main.js';
import { Footer } from '@/components/layout/layout-footer.js';


// -----  Importa las páginas  -----
import home from '@pages/home.html?raw';
import cursoJavascriptJonMircha from '@pages/curso-javascript-jon-mircha.html?raw';

//  -----  Importa el helper para crear rutas  -----
import { createRoute } from '@utils/create-route.js';



/**
 *  - `Array de rutas de la SPA`
 *  - Cada ruta define los componentes y la configuración necesaria para renderizar la vista
 *  - Se utiliza el helper `createRoute` para normalizar el path y evitar problemas con barras iniciales/finales
 *  @type {Route[]}
 */ 

export const routesJavaScriptAntonydevTech = [

    createRoute({
        id: 'home',
        LayoutHeaderComponent: Header,
        LayoutNavbarComponent: Navbar,
        LayoutMainComponent: Main(home),
        LayoutFooterComponent: Footer,
        favicon: '/favicon/vite.svg',
        pageTitle: 'JavaScript Desarrollos by AntonyDev',
        path: '/',
        headerTitle: 'Bienvenido a mis desarrollos con JavaScript',
        styles: '',
        scripts: []
    }),

    
    createRoute({
        id: 'cursoJavascriptJonMircha',
        LayoutHeaderComponent: Header,
        LayoutNavbarComponent: Navbar,
        LayoutMainComponent: Main(cursoJavascriptJonMircha),
        LayoutFooterComponent: Footer,
        favicon: '/favicon/javascript.svg',
        pageTitle: 'Curso de JavaScript con Jon Mircha',
        path: 'curso-javascript-jon-mircha',
        headerTitle: 'Curso de JavaScript con Jon Mircha',
        styles: '',
        scripts: []
    }),

    
];
