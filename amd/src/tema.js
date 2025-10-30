import {get_strings as getStrings} from 'core/str';
import { insereOuAlteraEstilo, obterConfiguracaoEstiloAtual } from "./utils";

/**
 * Abre o diálogo para configurar o tema dos componentes
 * @param {*} editor - TinyMCE editor instance
 */
export async function abrirDialogTema(editor) {
    // Carregar todas as strings necessárias
    const strings = await getStrings([
        {key: 'dialog_tema', component: 'tiny_componentes'},
        {key: 'label_borderradius', component: 'tiny_componentes'},
        {key: 'label_imagemargin', component: 'tiny_componentes'},
        {key: 'label_dropshadow', component: 'tiny_componentes'},
        {key: 'button_apply', component: 'tiny_componentes'},
        {key: 'button_cancel', component: 'tiny_componentes'},
    ]);

    const [
        dialogTitle,
        labelBorderRadius,
        labelImageMargin,
        labelDropShadow,
        buttonApply,
        buttonCancel,
    ] = strings;

    // Obter configurações atuais
    const configAtual = obterConfiguracaoEstiloAtual(editor);

    editor.windowManager.open({
        title: dialogTitle,
        body: {
            type: "panel",
            items: [
                {
                    type: "input",
                    label: labelBorderRadius,
                    name: "borderRadius",
                    inputMode: "text",
                },
                {
                    type: "input",
                    label: labelImageMargin,
                    name: "imgMargin",
                    inputMode: "text",
                },
                {
                    type: "checkbox",
                    label: labelDropShadow,
                    name: "dropShadow",
                },
            ],
        },
        buttons: [
            {
                type: "submit",
                text: buttonApply,
            },
            {
                type: "cancel",
                text: buttonCancel,
            },
        ],
        initialData: {
            borderRadius: configAtual.borderRadius,
            dropShadow: configAtual.dropShadow,
            imgMargin: configAtual.imgMargin,
        },
        onSubmit: (api) => {
            const data = api.getData();
            // Valida e formata o border radius
            let borderRadius = data.borderRadius.trim();
            if (
                borderRadius &&
                !/^\d*(px|rem|em|%|vh|vw)$/.test(borderRadius)
            ) {
                // Se não tiver unidade, adiciona px como padrão
                if (/^\d+$/.test(borderRadius)) {
                    borderRadius += "px";
                } else {
                    borderRadius = "0px";
                }
            }

            // Valida e formata a margem da imagem
            let imgMargin = data.imgMargin.trim();
            if (imgMargin && !/^\d*(px|rem|em|%|vh|vw)$/.test(imgMargin)) {
                // Se não tiver unidade, adiciona rem como padrão
                if (/^\d+$/.test(imgMargin)) {
                    imgMargin += "rem";
                } else {
                    imgMargin = "1.25rem";
                }
            }

            // Aplica os estilos
            insereOuAlteraEstilo(
                editor,
                borderRadius,
                data.dropShadow,
                imgMargin,
            );

            api.close();
        },
    });
}