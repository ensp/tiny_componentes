import { getTinyMCE } from "editor_tiny/loader";
import { pluginName } from "./common";
import * as Configuration from "./configuration";
import { getSetupCommands } from "./commands";

/**
 * Configure the editor to allow SVG and Path elements.
 *
 * @param {Object} editor The TinyMCE editor instance
 * @return {void}
 */
const configureSvgSupport = function (editor) {
    // Apply schema changes after init
    editor.on("init", function () {
        try {
            // Add SVG element and its attributes to schema
            const schema = editor.schema;
            schema.addCustomElements(
                "svg,path,circle,rect,line,polyline,polygon,ellipse,g,defs,use,symbol,style",
            );
            schema.addValidElements(
                "svg[*],path[*],circle[*],rect[*],line[*],polyline[*],polygon[*]," +
                    "ellipse[*],g[*],defs[*],use[*],symbol[*],style[*]",
            );

            // Ensure proper SVG namespace
            editor.serializer.addNodeFilter("svg", function (nodes) {
                for (let i = 0; i < nodes.length; i++) {
                    nodes[i].attr("xmlns", "http://www.w3.org/2000/svg");
                }
            });

            // Add file picker callback for image uploads
            editor.options.set(
                "file_picker_callback",
                function (callback, value, meta) {
                    if (meta.filetype === "image") {
                        const input = document.createElement("input");
                        input.setAttribute("type", "file");
                        input.setAttribute("accept", "image/*");

                        input.onchange = function () {
                            const file = this.files[0];
                            const reader = new FileReader();
                            reader.onload = function (e) {
                                callback(e.target.result, {
                                    alt: file.name,
                                });
                            };
                            reader.readAsDataURL(file);
                        };

                        input.click();
                    }
                },
            );
        } catch (error) {
            require(["core/log"], function(log) {
                log.debug("tiny_componentes: Error configuring SVG support: " + error.message);
            });
        }
    });
};

/**
 * Setup function for TinyMCE initialization
 *
 * @param {Object} editor The TinyMCE editor instance
 * @return {void}
 */
const setup = function (editor) {
    // Add configuration for SVG elements to editor options
    const extendedElements = editor.options.get("extended_valid_elements");
    const svgElements =
        "svg[*],path[*],circle[*],rect[*],line[*],polyline[*]," +
        "polygon[*],ellipse[*],g[*],defs[*],use[*],symbol[*],style[*]";

    editor.options.set(
        "extended_valid_elements",
        (extendedElements ? extendedElements + "," : "") + svgElements,
    );

    const customElements = editor.options.get("custom_elements");
    editor.options.set(
        "custom_elements",
        (customElements || "") +
            ",svg,path,circle,rect,line,polyline,polygon,ellipse,g,defs,use,symbol,style",
    );

    // Need to disable HTML verification to prevent issues with SVG elements
    editor.options.set("verify_html", false);

    // Apply the remaining configuration
    configureSvgSupport(editor);
};

export default new Promise(function (resolve) {
    Promise.all([getTinyMCE(), getSetupCommands()])
        .then(function (results) {
            const [tinyMCE, setupCommands] = results;
            tinyMCE.PluginManager.add(pluginName, function (editor) {
                setupCommands(editor);
                setup(editor);
                return;
            });
            resolve([pluginName, Configuration]);
        })
        .catch(function (error) {
            require(["core/log"], function(log) {
                log.debug("tiny_componentes: Error initializing plugin: " + error.message);
            });
            // Still resolve to prevent blocking other plugins
            resolve([pluginName, Configuration]);
        });
});
