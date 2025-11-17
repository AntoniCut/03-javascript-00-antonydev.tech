/*
    -------------------------------------------------------
    ----------  /plugins/  --------------------------------
    ----------  /spa-loader-content-for-vite/ ------------
    ----------  /spa-loader-content-for-vite.js ----------
    -------------------------------------------------------
*/


/**
 * -----  Tipos importados (para VS Code / JSDoc IntelliSense)  -----
 * @typedef {import('../../types/config-option-spa-types.js').ConfigOptionsSPA} ConfigOptionsSPA
 * @typedef {import('../../types/route-types.js').Route} Route
 */


/**
 * - `spaLoaderContentForVite` Plugin `SPA` para `Vite`
 * - Reescritura profesional: carga dinámicamente componentes JS en los layouts definidos,
 *   soporta view transitions, carga de scripts (funciones, módulos y rutas), estilos dinámicos,
 *   prevención de cargas duplicadas y manejo correcto de history.
 * @param {Partial<ConfigOptionsSPA>} options - Opciones de configuración del plugin
 */

export const spaLoaderContentForVite = (options = {}) => {


    /**
     * - Configuración por defecto del plugin
     * @type {ConfigOptionsSPA}
     */

    const settings = {
        routes: [],
        base: '',
        layoutHeader: '#layoutHeader',
        layoutNavbar: '#layoutNavbar',
        layoutMain: '#layoutMain',
        layoutFooter: '#layoutFooter',
        ...options
    };


    /* 
        ---------------------------------
        ----------  State  -------------
        ---------------------------------
    */


    // Evita recargar el mismo stylesheet o script varias veces
    const _loadedStyles = new Set();
    const _loadedScripts = new Set();


    /*
        ---------------------------------
        ----------  Functions  ----------
        ---------------------------------
    */


    /**
     * - `Función` que `Normaliza el path` añadiendo `/` al final si no existe 
     * @param {string} path 
     * @returns {string}
     */

    const normalizePath = (path) => path.endsWith('/') ? path : path + '/';



    /**
     * - `Función`que`Actualiza` el `favicon` de la página 
     * @param {string} favicon 
     */

    const updateFavicon = (favicon) => {

        if (!favicon)
            return;

        /**
         * - Busca el elemento `<link rel="icon">` o lo crea si no existe
         * @type {HTMLLinkElement|null}
         */

        let link = document.querySelector('link[rel~="icon"]');

        if (!link) {

            link = document.createElement('link');

            link.rel = 'icon';
            link.type = 'image/x-icon';

            document.head.appendChild(link);
        }

        link.href = `${favicon}?t=${Date.now()}`;

    };



    /**
     * - `Función` que `Carga` una hoja de estilos en el documento 
     * - Retorna una promesa que resuelve cuando el link ha sido añadido (no cuando la hoja carga).
     * @param {string} href 
     * @returns {Promise<void>}
     */

    const loadStylesheet = async (href) => {

        if (!href)
            return;

        if (_loadedStyles.has(href))
            return;

        if (!document.querySelector(`link[href*="${href}"]`)) {

            const link = document.createElement('link');

            link.rel = 'stylesheet';
            link.href = `${href}?t=${Date.now()}`;

            document.head.appendChild(link);
        }

        _loadedStyles.add(href);

    };


    /**
     * - `Función` que importa dinámicamente un módulo JS vía ruta.
     * - Compatible con Vite: usamos `@vite-ignore` en import dinámico para evitar warnings.
     * @param {string} src - ruta relativa/absoluta del script
     * @returns {Promise<module|void>}
     */

    const importModuleByPath = async (src) => {

        if (!src)
            return;

        if (_loadedScripts.has(src))
            return;

        try {

            const url = `${src}?v=${Date.now()}`;

            // eslint-disable-next-line no-undef
            const mod = await import(/* @vite-ignore */ url);

            _loadedScripts.add(src);

            return mod;

        } catch (e) {
            console.error(`❌ Error importando módulo: ${src}`, e);
            throw e;
        }

    };



    /**
     * - `Función` que procesa un "entry" de scripts en la ruta.
     * - Soporta:
     *    - function() / async function() -> ejecuta (y await si devuelve Promise)
     *    - string -> ruta a archivo JS (import dinámico)
     *    - { src, isModule, exportName } -> objeto descriptor avanzado
     * @param {Function|string|Object} scriptEntry
     * @returns {Promise<void>}
     */

    const processScriptEntry = async (scriptEntry) => {


        if (!scriptEntry)
            return;


        // 1) Si es función: ejecutarla. Si devuelve Promise, await.
        if (typeof scriptEntry === 'function') {

            try {

                const res = scriptEntry();

                if (res instanceof Promise)
                    await res;

            } catch (e) {
                console.error('❌ Error ejecutando función script:', e);
            }

            return;
        }


        // 2) Si es un string: importarlo como módulo
        if (typeof scriptEntry === 'string') {
            try {
                await importModuleByPath(scriptEntry);
            } catch (e) {
                // ya logueado en importModuleByPath
            }
            return;
        }


        // 3) Si es un objeto descriptor { src, isModule, exportName }
        if (typeof scriptEntry === 'object' && scriptEntry !== null) {

            /**
             * - Desestructura el objeto descriptor
             * @type {{ src: string, isModule?: boolean, exportName?: string }}
             */

            const { src, isModule = true, exportName = null } = scriptEntry;

            if (!src) return;

            try {

                if (isModule) {

                    const mod = await importModuleByPath(src);

                    if (mod && exportName && typeof mod[exportName] === 'function') {

                        // Ejecuta la función exportada del módulo si existe
                        try {
                            mod[exportName]();
                        } catch (e) {
                            console.error(`❌ Error ejecutando export ${exportName} de ${src}`, e);
                        }
                    }

                } else {

                    // si isModule === false, tratamos como script tradicional: crear etiqueta <script>

                    if (!_loadedScripts.has(src)) {

                        await new Promise((resolve, reject) => {

                            const script = document.createElement('script');

                            script.src = `${src}?v=${Date.now()}`;
                            script.async = true;

                            script.onload = () => {
                                _loadedScripts.add(src);
                                resolve();
                            };

                            script.onerror = (error) => {
                                console.error(`❌ Error cargando script (tag): ${src}`, error);
                                reject(error);
                            };

                            document.head.appendChild(script);

                        })

                            .catch(() => { });

                    }
                }

            } catch (e) {
                // ya logueado en importModuleByPath si aplica
            }

            return;

        }

        // unknown type
        console.warn('⚠️ script entry no reconocido:', scriptEntry);

    };



    /**
     * - `Función` que procesa la lista de scripts de una ruta (ordenada)
     * - Ejecuta funciones en orden y espera imports cuando son necesarios.
     * @param {Array<Function|string|Object>} scripts
     * @returns {Promise<void>}
     */
    const processScriptsList = async (scripts) => {

        if (!scripts || !Array.isArray(scripts))
            return;

        for (const s of scripts) {
            // await cada entrada para respetar el orden
            try {
                await processScriptEntry(s);
            } catch (e) {
                // continúo con siguientes scripts aunque haya errores
                console.error('❌ Error procesando script entry:', e);
            }
        }
    };


    /*
        ------------------------------------------------
        ----------  CORE SPA LOADER FUNCTION  ----------
        ------------------------------------------------
    */


    /**
     * - Función que solo manipula el DOM de los contenedores (sync)
     * - Ahora acepta un callback que se ejecuta después de insertar el DOM
     * @param {Route} route
     * @param {Function} [afterDOMInserted] - Callback opcional
     */
    
    const loadContentDOM = (route, afterDOMInserted) => {
        
        if (!route) return;

        // HEADER
        if (route.LayoutHeaderComponent && typeof route.LayoutHeaderComponent === 'function') {
            const container = document.querySelector(settings.layoutHeader);
            if (container) {
                container.innerHTML = '';
                try {
                    const el = route.LayoutHeaderComponent();
                    if (el) container.appendChild(el);
                } catch (e) {
                    console.error('❌ Error renderizando LayoutHeaderComponent:', e);
                }
            }
        }

        // NAVBAR
        if (route.LayoutNavbarComponent && typeof route.LayoutNavbarComponent === 'function') {
            const container = document.querySelector(settings.layoutNavbar);
            if (container) {
                container.innerHTML = '';
                try {
                    const el = route.LayoutNavbarComponent();
                    if (el) container.appendChild(el);
                } catch (e) {
                    console.error('❌ Error renderizando LayoutNavbarComponent:', e);
                }
            }
        }

        // MAIN
        if (route.LayoutMainComponent && typeof route.LayoutMainComponent === 'function') {
            const container = document.querySelector(settings.layoutMain);
            if (container) {
                container.innerHTML = '';
                try {
                    const el = route.LayoutMainComponent();
                    if (el) container.appendChild(el);
                } catch (e) {
                    console.error('❌ Error renderizando LayoutMainComponent:', e);
                }
            }
        }

        // FOOTER
        if (route.LayoutFooterComponent && typeof route.LayoutFooterComponent === 'function') {
            const container = document.querySelector(settings.layoutFooter);
            if (container) {
                container.innerHTML = '';
                try {
                    const el = route.LayoutFooterComponent();
                    if (el) container.appendChild(el);
                } catch (e) {
                    console.error('❌ Error renderizando LayoutFooterComponent:', e);
                }
            }
        }

        // Ejecuta callback después de insertar el DOM
        if (typeof afterDOMInserted === 'function') afterDOMInserted();
    };


    
    /**
     * - Función principal que carga el contenido de una ruta
     * - Scripts se ejecutan justo después de insertar el DOM
     * @param {Route} route
     * @param {boolean} [pushHistory=true] - Si true, añade entrada al history
     * @returns {Promise<void>}
     */
    const loadContent = async (route, pushHistory = true) => {

        if (!route) 
            throw new Error('loadContent: route inválida');

        
        const runScripts = async () => {
            
            if (route.scripts) {
                
                try {
                    await processScriptsList(route.scripts);
                } catch (e) {
                    console.error('❌ Error ejecutando scripts:', e);
                }
            }
        };


        // 1) DOM update phase con callback
        if (document.startViewTransition) {
           
            document.startViewTransition(() => {
                
                loadContentDOM(route, () => {
                    // Ejecuta scripts justo después del DOM
                    runScripts();
                });
            });

        } else {
            
            loadContentDOM(route, () => runScripts());
        }


        // 2) Title, favicon, styles
        document.title = route.pageTitle || 'Página sin título';
        updateFavicon(route.favicon);

        if (route.styles) {
            try { await loadStylesheet(route.styles); }
            catch (e) { console.error(e); }
        }

        // 3) Actualizar URL
        if (pushHistory) {
            const newUrl = normalizePath(`${settings.base}${route.path}`);
            const currentPath = normalizePath(window.location.pathname);
            if (currentPath !== newUrl) {
                history.pushState({ path: newUrl }, '', newUrl);
            }
        }
        
    };



    /*
        ---------------------------------------
        ----------  Event Listeners  ----------
        ---------------------------------------
    */

    const setupEventListeners = () => {

        //  -----  Click en enlaces SPA  -----
        document.addEventListener('click', (e) => {

            // protección: EventTarget puede no ser Element
            if (!(e.target instanceof Element))
                return;

            /**
             * - Busca el enlace más cercano con atributo data-id 
             * @type {HTMLAnchorElement|null} 
             */

            const link = e.target.closest('a[data-id]');

            if (!link)
                return;

            //  -----  Prevenir el comportamiento por defecto del enlace  -----
            e.preventDefault();

            /** @type {Route|undefined} */
            const route = settings.routes.find(r => r.id === link.dataset.id);

            if (route) {
                // Navegación desde enlace -> pushHistory = true
                loadContent(route, true).catch(err => {
                    console.error('❌ Error loadContent (click):', err);
                });
            }
        });

        //  -----  Navegación con back/forward  -----
        window.addEventListener('popstate', (e) => {

            /**
             * - Normaliza el path del estado o usa location.pathname
             * @type {string}
             */
            const path = normalizePath(e.state?.path || window.location.pathname);

            /** @type {Route|undefined} */

            const route = settings.routes.find(r => normalizePath(r.path) === path);

            if (route) {
                // navegación por historial -> no pushState
                loadContent(route, false).catch(err => {
                    console.error('❌ Error loadContent (popstate):', err);
                });
            }
        });
    };

    /*
        --------------------------------------
        ----------  Initialización  ----------
        --------------------------------------
    */

    /**
     * - `Función` que `Inicializa` el `plugin SPA`
     */
    const init = () => {

        console.warn('✅ Plugin SPA cargado correctamente (spa-loader-content-for-vite.js)');

        /**
         * - Determina la ruta inicial basada en el path actual
         * @type {string} 
         */

        const initialPath = normalizePath(window.location.pathname.replace(settings.base, ''));

        /**
         * - Encuentra la ruta inicial correspondiente 
         * @type {Route|undefined} 
         * */
        const initialRoute = settings.routes.find(r => normalizePath(r.path) === initialPath);

        if (initialRoute) {

            //  -----  carga inicial sin pushState  -----
            loadContent(initialRoute, false)
                .catch(err => {
                    console.error('❌ Error carga inicial:', err);
                });
        }

        //  -----  Reemplaza el estado inicial para asegurar que el path es correcto  -----
        history.replaceState({ path: window.location.pathname }, '', window.location.pathname);

        setupEventListeners();
    };

    //  ----------  Llamada a la inicialización del plugin  ----------
    init();


}; // fin spaLoaderContentForVite
