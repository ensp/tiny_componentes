import {
    addMenubarItem,
    addToolbarButtons,
    addContextmenuItem,
} from "editor_tiny/utils";

const getToolbarConfiguration = (instanceConfig) => {
    let toolbar = instanceConfig.toolbar;
    toolbar = addToolbarButtons(toolbar, "content", ["tiny_componentes"]);

    return toolbar;
};

const getMenuConfiguration = (instanceConfig) => {
    let menu = instanceConfig.menu;
    menu = addMenubarItem(menu, "insert", ["tiny_componentes"].join(" "));

    return menu;
};

export const configure = (instanceConfig) => {
    return {
        contextmenu: addContextmenuItem(
            instanceConfig.contextmenu,
            "tiny_componentes",
        ),
        toolbar: getToolbarConfiguration(instanceConfig),
        menu: getMenuConfiguration(instanceConfig),
    };
};
