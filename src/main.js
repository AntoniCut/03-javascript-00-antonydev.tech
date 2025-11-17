/*
    -------------------------------------------------
    ----------  javascript.antonydev.tech  ----------
    ----------  /src/main.js  ----------------------
    -------------------------------------------------
*/


import '@styles/view-transition.css';
import '@styles/style.css';
import { App } from "@app/App.js";
import { SPA } from "@spa/spa.js";


/**
 * - `Elemento principal de la aplicación`
 * - Selecciona el elemento con id `app` del DOM
 * @type {HTMLDivElement|null}
 */

const $app = document.querySelector('#app');

if (!$app)
    throw new Error('No se ha encontrado el elemento #app');


//  ----------  Obtenemos la estructura base de la aplicación  ----------

/**
 * - `Estructura base de la aplicación`
 * - Desestructura el objeto retornado por App() en sus partes: header, navbar y main
 * @type {{
     * header: HTMLHeaderElement, 
     * navbar: HTMLNavElement, 
     * main: HTMLMainElement,
     * footer: HTMLFooterElement
 * }}
 */

const { header, navbar, main, footer } = App();


//  ----------  Montamos la estructura base de la aplicación  ----------
$app.appendChild(header);
$app.appendChild(navbar);
$app.appendChild(main);
$app.appendChild(footer);


//  ----------  Inicializamos la SPA  ----------
SPA();

