import {getButtonImage} from "editor_tiny/utils";
import {component, buttonName} from "tiny_componentes/common";
import {
    abrirDialog,
    removeComponente,
    editarComponente,
    moverComponente,
} from "./componentes";
import {abrirDialogTema} from "./tema";
import {abrirDialogSection} from "./section";
import {get_strings as getStrings} from 'core/str';

const isComponente = (node) =>
    node.nodeName.toLowerCase() === "div" &&
    node.classList.contains("componentes");

const isSection = (node) =>
    node.nodeName.toLowerCase() === "div" &&
    node.classList.contains("componentes") &&
    node.dataset.type === "section";

export const getSetupCommands = async() => {
    // Carregar todas as strings e a imagem do botão
    const [strings, buttonImage] = await Promise.all([
        getStrings([
            {key: 'pluginname', component: 'tiny_componentes'},
            {key: 'button_remove', component: 'tiny_componentes'},
            {key: 'button_edit', component: 'tiny_componentes'},
            {key: 'button_theme', component: 'tiny_componentes'},
            {key: 'tooltip_altertheme', component: 'tiny_componentes'},
            {key: 'tooltip_moveup', component: 'tiny_componentes'},
            {key: 'tooltip_movedown', component: 'tiny_componentes'},
            {key: 'tooltip_newsectionabove', component: 'tiny_componentes'},
            {key: 'tooltip_newsectionbelow', component: 'tiny_componentes'},
        ]),
        getButtonImage("icon", component),
    ]);

    const [
        buttonText,
        textRemove,
        textEdit,
        textTheme,
        tooltipAlterTheme,
        tooltipMoveUp,
        tooltipMoveDown,
        tooltipNewSectionAbove,
        tooltipNewSectionBelow,
    ] = strings;

    return (editor) => {
        editor.ui.registry.addIcon("tiny_componentes", buttonImage.html);

        editor.ui.registry.addMenuItem(buttonName, {
            icon: buttonName,
            text: buttonText,
            onAction: () => {
                abrirDialog(editor);
            },
        });

        editor.ui.registry.addButton(buttonName, {
            icon: buttonName,
            tooltip: buttonText,
            onAction: () => {
                abrirDialog(editor);
            },
        });

        editor.ui.registry.addButton("tiny_componentes_remove", {
            text: textRemove,
            tooltip: buttonText,
            onAction: () => {
                removeComponente(editor);
            },
        });

        editor.ui.registry.addButton("tiny_componentes_edit", {
            text: textEdit,
            tooltip: buttonText,
            onAction: () => {
                editarComponente(editor);
            },
        });

        editor.ui.registry.addButton("tiny_componentes_tema", {
            text: textTheme,
            tooltip: tooltipAlterTheme,
            onAction: () => {
                abrirDialogTema(editor);
            },
        });

        editor.ui.registry.addButton("tiny_componentes_up", {
            text: tooltipMoveUp,
            tooltip: tooltipMoveUp,
            onAction: () => {
                moverComponente(editor, "up");
            },
        });

        editor.ui.registry.addButton("tiny_componentes_down", {
            text: tooltipMoveDown,
            tooltip: tooltipMoveDown,
            onAction: () => {
                moverComponente(editor, "down");
            },
        });

        editor.ui.registry.addButton("tiny_componentes_newsection_up", {
            text: tooltipNewSectionAbove,
            tooltip: tooltipNewSectionAbove,
            onAction: () => {
                abrirDialogSection(editor, false, null, "acima");
            },
        });

        editor.ui.registry.addButton("tiny_componentes_newsection_down", {
            text: tooltipNewSectionBelow,
            tooltip: tooltipNewSectionBelow,
            onAction: () => {
                abrirDialogSection(editor, false, null, "abaixo");
            },
        });

        editor.ui.registry.addContextToolbar("tiny_componentes_remove", {
            predicate: isComponente,
            items: "tiny_componentes_remove",
            position: "node",
            scope: "node",
        });

        editor.ui.registry.addContextToolbar("tiny_componentes_edit", {
            predicate: isComponente,
            items: "tiny_componentes_edit",
            position: "node",
            scope: "node",
        });

        editor.ui.registry.addContextToolbar("tiny_componentes_tema", {
            predicate: isComponente,
            items: "tiny_componentes_tema",
            position: "node",
            scope: "node",
        });

        editor.ui.registry.addContextToolbar("tiny_componentes_up", {
            predicate: isSection,
            items: "tiny_componentes_up",
            position: "node",
            scope: "node",
        });

        editor.ui.registry.addContextToolbar("tiny_componentes_down", {
            predicate: isSection,
            items: "tiny_componentes_down",
            position: "node",
            scope: "node",
        });

        editor.ui.registry.addContextToolbar("tiny_componentes_newsection_up", {
            predicate: isSection,
            items: "tiny_componentes_newsection_up",
            position: "node",
            scope: "node",
        });

        editor.ui.registry.addContextToolbar(
            "tiny_componentes_newsection_down",
            {
                predicate: isSection,
                items: "tiny_componentes_newsection_down",
                position: "node",
                scope: "node",
            },
        );
    };
};