import {getPluginOptionName} from 'editor_tiny/options';
import {pluginName} from 'tiny_componentes/common';

const fetchCountName = getPluginOptionName(pluginName, 'fetchCount');

/**
 * Register the options for the componentes plugin.
 *
 * @param {tinyMCE} editor
 */
export const registerOptions = (editor) => {
    const registerOption = editor.options.register;

    registerOption(fetchCountName, {
        processor: 'number',
        "default": 5,
    });
};

export const getFetchCount = (editor) => editor.options.get(fetchCountName);
