import { getTinyMCE } from "editor_tiny/loader";
import { pluginName } from "./common";
import * as Configuration from "./configuration";
import { getSetupCommands } from "./commands";
import { registerOptions } from "./options";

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
            var schema = editor.schema;
            schema.addCustomElements(
                "svg,path,circle,rect,line,polyline,polygon,ellipse,g,defs,use,symbol,style",
            );
            schema.addValidElements(
                "svg[*],path[*],circle[*],rect[*],line[*],polyline[*],polygon[*]," +
                    "ellipse[*],g[*],defs[*],use[*],symbol[*],style[*]",
            );

            // Ensure proper SVG namespace
            editor.serializer.addNodeFilter("svg", function (nodes) {
                for (var i = 0; i < nodes.length; i++) {
                    nodes[i].attr("xmlns", "http://www.w3.org/2000/svg");
                }
            });

            // Add file picker callback for image uploads
            editor.options.set(
                "file_picker_callback",
                function (callback, value, meta) {
                    if (meta.filetype === "image") {
                        var input = document.createElement("input");
                        input.setAttribute("type", "file");
                        input.setAttribute("accept", "image/*");

                        input.onchange = function () {
                            var file = this.files[0];
                            var reader = new FileReader();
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
            M.util.js_pending("svg-config-error");
            require(["core/log"], function (log) {
                log.debug("Error configuring SVG support: " + error.message);
                M.util.js_complete("svg-config-error");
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
var setup = function (editor) {
    // Add configuration for SVG elements to editor options
    var extendedElements = editor.options.get("extended_valid_elements");
    var svgElements =
        "svg[*],path[*],circle[*],rect[*],line[*],polyline[*]," +
        "polygon[*],ellipse[*],g[*],defs[*],use[*],symbol[*],style[*]";

    editor.options.set(
        "extended_valid_elements",
        (extendedElements ? extendedElements + "," : "") + svgElements,
    );

    var customElements = editor.options.get("custom_elements");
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
            var tinyMCE = results[0];
            var setupCommands = results[1];
            tinyMCE.PluginManager.add(pluginName, function (editor) {
                registerOptions(editor);
                setupCommands(editor);
                setup(editor);
                return;
            });
            resolve([pluginName, Configuration]);
        })
        .catch(function (error) {
            // Use Moodle's logging system instead of console
            M.util.js_pending("componentes-plugin-error");
            require(["core/log"], function (log) {
                log.debug(
                    "Error initializing the componentes plugin: " +
                        error.message,
                );
                M.util.js_complete("componentes-plugin-error");
            });
            // Still resolve to prevent blocking other plugins
            resolve([pluginName, Configuration]);
        });
});
