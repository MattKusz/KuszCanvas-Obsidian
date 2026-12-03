import type { TextFormatRange, TextFormats } from "@excalidraw/element";
export type TextFormatSession = Readonly<{
    /** the formats of the textarea's current value */
    getFormats: () => TextFormatRange[];
    /** call on every `input` event, after any normalization of the value */
    sync: (event: Event) => void;
    /** handles Ctrl/Cmd + B, I, U; `true` when it consumed the event */
    handleShortcut: (event: KeyboardEvent) => boolean;
    /** call when the selection changes */
    onSelectionChange: () => void;
}>;
export declare const createTextFormatSession: ({ editable, formats, formatsText, onFormatsChange, }: {
    editable: HTMLTextAreaElement;
    /** the starting formats, over `formatsText` */
    formats: TextFormats;
    /** the text `formats` index (mapped onto the textarea's value) */
    formatsText: string;
    /** a shortcut changed the formats; the text is unchanged */
    onFormatsChange: (formats: TextFormatRange[]) => void;
}) => TextFormatSession;
