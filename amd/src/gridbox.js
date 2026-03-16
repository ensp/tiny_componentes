import {get_strings as getStrings} from 'core/str';

/**
 *
 * @param {*} editor
 * @param {*} edicao
 * @param {*} elemento
 */
export async function abrirDialogGridBox(editor, edicao, elemento) {
    // Carregar todas as strings necessárias
    const strings = await getStrings([
        {key: 'dialog_gridbox', component: 'tiny_componentes'},
        {key: 'label_numberrows', component: 'tiny_componentes'},
        {key: 'label_numbercols', component: 'tiny_componentes'},
        {key: 'label_backgroundcolor', component: 'tiny_componentes'},
        {key: 'label_fontcolor', component: 'tiny_componentes'},
        {key: 'label_showborder', component: 'tiny_componentes'},
        {key: 'label_columnsizes', component: 'tiny_componentes'},
        {key: 'button_cancel', component: 'tiny_componentes'},
        {key: 'button_insert', component: 'tiny_componentes'},
        {key: 'default_item', component: 'tiny_componentes'},
    ]);

    const [
        dialogTitle,
        labelNumberRows,
        labelNumberCols,
        labelBackgroundColor,
        labelFontColor,
        labelShowBorder,
        labelColumnSizes,
        buttonCancel,
        buttonInsert,
        defaultItem,
    ] = strings;

    let rows,
        cols,
        bgColor,
        fontColor,
        border,
        columnSizes,
        content = [];
    if (edicao) {
        rows = elemento.dataset.rows;
        cols = elemento.dataset.cols;
        bgColor = elemento.dataset.bgColor;
        fontColor = elemento.dataset.fontColor;
        border = elemento.dataset.border === "true";
        columnSizes = elemento.dataset.columnSizes
            ? elemento.dataset.columnSizes.split(",")
            : [];
        elemento.querySelectorAll(".grid-item").forEach((child) => {
            content.push(child.innerHTML);
        });
    } else {
        rows = "2";
        cols = "2";
        bgColor = "";
        fontColor = "";
        border = true;
        columnSizes = [];
    }

    editor.windowManager.open({
        title: dialogTitle,
        body: {
            type: "panel",
            items: [
                {
                    type: "input",
                    name: "rows",
                    label: labelNumberRows,
                },
                {
                    type: "input",
                    name: "cols",
                    label: labelNumberCols,
                },
                {
                    type: "colorinput",
                    name: "bgColor",
                    label: labelBackgroundColor,
                },
                {
                    type: "colorinput",
                    name: "fontColor",
                    label: labelFontColor,
                },
                {
                    type: "checkbox",
                    name: "border",
                    label: labelShowBorder,
                },
                {
                    type: "input",
                    name: "columnSizes",
                    label: labelColumnSizes,
                },
            ],
        },
        initialData: {
            rows: rows,
            cols: cols,
            bgColor: bgColor,
            fontColor: fontColor,
            border: border,
            columnSizes: columnSizes.join(","),
        },
        buttons: [
            {
                type: "cancel",
                text: buttonCancel,
            },
            {
                type: "submit",
                text: buttonInsert,
                primary: true,
            },
        ],
        onSubmit: (api) => {
            const data = api.getData();
            const rows = parseInt(data.rows, 10);
            const cols = parseInt(data.cols, 10);
            const bgColor = data.bgColor;
            const fontColor = data.fontColor;
            const border = data.border;
            const columnSizes = data.columnSizes
                .split(",")
                .map((size) => size.trim());

            if (edicao) {
                elemento.remove();
            }

            criaGridBox(
                editor,
                rows,
                cols,
                bgColor,
                fontColor,
                border,
                columnSizes,
                content,
                defaultItem,
            );
            api.close();
        },
    });
}

/**
 *
 * @param {*} editor
 * @param {*} rows
 * @param {*} cols
 * @param {*} bgColor
 * @param {*} fontColor
 * @param {*} border
 * @param {*} columnSizes
 * @param {*} content
 * @param {*} defaultItem
 */
function criaGridBox(
    editor,
    rows,
    cols,
    bgColor,
    fontColor,
    border,
    columnSizes,
    content,
    defaultItem,
) {
    const div = document.createElement("div");
    div.classList.add("componentes");
    div.dataset.type = "gridBox";
    div.dataset.rows = rows;
    div.dataset.cols = cols;
    div.dataset.bgColor = bgColor;
    div.dataset.fontColor = fontColor;
    div.dataset.border = border;
    div.dataset.columnSizes = columnSizes.join(",");

    const columnTemplate =
        columnSizes.length === cols
            ? columnSizes.join(" ")
            : `repeat(${cols}, 1fr)`;

    div.style.cssText = `
        display: grid;
        grid-template-rows: repeat(${rows}, 1fr);
        grid-template-columns: ${columnTemplate};
        gap: 10px;
        background-color: ${bgColor};
        color: ${fontColor};
        padding: 10px;
    `;

    const totalItems = rows * cols;
    if (content.length > totalItems) {
        content = content.slice(0, totalItems);
    }
    while (content.length < totalItems) {
        content.push(defaultItem);
    }

    content.forEach((item) => {
        const gridItem = document.createElement("div");
        gridItem.classList.add("grid-item");
        gridItem.style.cssText = `
            display: flex;
            justify-content: center;
            align-items: center;
            ${border ? "border: 1px solid #ccc;" : ""}
            padding: 10px;
        `;
        // Content originates from existing editor HTML, not from raw user dialog input.
        gridItem.innerHTML = item;
        div.appendChild(gridItem);
    });

    const html = div.outerHTML;
    editor.insertContent(html + "<br/>");
}
