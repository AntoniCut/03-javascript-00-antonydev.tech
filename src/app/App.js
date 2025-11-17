/*
    -------------------------------------------------
    ----------  javascript.antonydev.tech  ----------
    ----------  /src/spa/App.js  --------------------
    -------------------------------------------------
*/


/**
 * - `Función que crea la estructura base de la aplicación`
 * - Crea los elementos HTML para el header, navbar y main de la aplicación
 * - Retorna un objeto con las referencias a estos elementos
 * @returns {{
     * header: HTMLHeaderElement, 
     * navbar: HTMLNavElement, 
     * main: HTMLMainElement,
     * footer: HTMLFooterElement
 * }}
 */

export const App = () => {


    /*  
        --------------------
        -----  HEADER  -----
        --------------------
    */

    /**
    * - `Header de la aplicación`
    * @type {HTMLHeaderElement}
    */
    const $layoutHeader = document.createElement('header');

    $layoutHeader.id = 'layoutHeader';
    $layoutHeader.classList.add('layout__header');


    /*
        --------------------
        -----  NAVBAR  -----
        --------------------
    */

        /**
         * - `Navbar de la aplicación`
         * @type {HTMLNavElement}
         */
    const $layoutNavbar = document.createElement('nav');

    $layoutNavbar.id = 'layoutNavbar';
    $layoutNavbar.classList.add('layout__navbar');
    

    /*  
        --------------------
        -----  MAIN  -----
        --------------------
    */

    /**
     * - `Main de la aplicación`
     * @type {HTMLMainElement}
     */
    const $layoutMain = document.createElement('main');

    $layoutMain.id = 'layoutMain';
    $layoutMain.classList.add('layout__main');


    /*  
        --------------------
        -----  FOOTER  -----
        --------------------
    */

    /**
     * - `Main de la aplicación`
     * @type {HTMLMainElement}
     */
    const $layoutFooter = document.createElement('footer');

    $layoutFooter.id = 'layoutFooter';
    $layoutFooter.classList.add('layout__footer');
   

    return {
        header: $layoutHeader,
        navbar: $layoutNavbar,
        main: $layoutMain,
        footer: $layoutFooter
    }


};
