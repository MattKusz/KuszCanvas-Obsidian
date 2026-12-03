import type { TextFormatStyle } from "./textFormats";
export type TextFormatShortcutKey = Readonly<{
    /** `KeyboardEvent.key` */
    key: string;
    /** `KeyboardEvent.code`, for layouts whose letters aren't Latin */
    code: string;
    ctrlOrCmd: boolean;
    shiftKey: boolean;
    altKey: boolean;
}>;
export type MarkdownTextEdit = Readonly<{
    value: string;
    selectionStart: number;
    selectionEnd: number;
    /** the same edit as one replacement of `[replaceStart, replaceEnd)` */
    replaceStart: number;
    replaceEnd: number;
    replacement: string;
}>;
/** The format a key press toggles, or `null` for any other key. */
export declare const getTextFormatShortcutStyle: (event: TextFormatShortcutKey) => TextFormatStyle | null;
/**
 * Enter at a caret inside a list item's content: the new line starts the
 * next item (same indent and quote markers, the next number, an open
 * checkbox for a task). Enter in an empty item ends the list instead,
 * leaving only its quote markers.
 *
 * Returns `null` when Enter should insert a plain newline: a selection, a
 * line that isn't a list item, or a caret inside the item's marker.
 */
export declare const continueMarkdownList: (value: string, selectionStart: number, selectionEnd: number) => MarkdownTextEdit | null;
