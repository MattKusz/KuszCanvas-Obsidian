/**
 * KuszCanvas: bold, italic and underline of a text element, stored as JSON
 * ranges on the element (`textFormats`) instead of Markdown markers.
 *
 * Ranges index the element's source text -- `rawText`, else `originalText`
 * (`getTextFormatSourceText`) -- in UTF-16 code units; `end` is exclusive.
 * The source is what the editor edits; Obsidian keeps it in the Markdown
 * file and may show a parsed `originalText` (links as their alias). A
 * normalized list is sorted, non-overlapping and non-empty, neighbours with
 * equal flags are merged, and each range carries at least one `true` flag
 * (false flags are omitted so the saved JSON stays minimal).
 *
 * Whoever changes the source text must carry the ranges along: the editor
 * with `editTextFormats`, a host rewrite with `mapTextFormats`. Measuring
 * and rendering read them over `originalText` (`getDisplayTextFormats`) and
 * per visual character (`mapTextFormatsToVisual`).
 *
 * Pure; no DOM, fonts or scene access.
 */
export type TextFormatStyle = "bold" | "italic" | "underline";
export type TextFormatRange = Readonly<{
    start: number;
    end: number;
    bold?: true;
    italic?: true;
    underline?: true;
}>;
export type TextFormats = readonly TextFormatRange[];
/** Per-character bit flags; a format is an OR of these. */
export declare const TEXT_FORMAT_FLAGS: Readonly<{
    readonly bold: 1;
    readonly italic: 2;
    readonly underline: 4;
}>;
export declare const TEXT_FORMAT_STYLES: readonly TextFormatStyle[];
/**
 * Normalizes `value` (trusted or untrusted JSON) against a text of
 * `textLength` code units: drops malformed, empty and flagless entries,
 * clips to the text, unions overlaps and merges equal neighbours.
 */
export declare const normalizeTextFormats: (value: unknown, textLength: number) => TextFormatRange[];
/** Expands `formats` to one flag mask per character of a `textLength` text. */
export declare const getTextFormatFlags: (formats: TextFormats, textLength: number) => Uint8Array;
/** Collapses per-character flags into normalized ranges. */
export declare const textFormatsFromFlags: (flags: ArrayLike<number>) => TextFormatRange[];
/** The flags of the character at `offset` (0 past the formatted ranges). */
export declare const getTextFormatAt: (formats: TextFormats, offset: number) => number;
/**
 * Toggles `style` on `[start, end)` of `text`: it comes off when every
 * selected non-whitespace character has it (every character, for an
 * all-whitespace selection), otherwise it goes on. A collapsed selection
 * leaves the formats unchanged -- the editor keeps a typing format instead.
 */
export declare const toggleTextFormat: (formats: TextFormats, text: string, start: number, end: number, style: TextFormatStyle) => TextFormatRange[];
/**
 * The format text typed at `caret` gets: the character before the caret's
 * (the first character's at the start), as in word processors.
 */
export declare const getTypingTextFormat: (formats: TextFormats, caret: number) => number;
/**
 * Ctrl/Cmd+B, I or U at a collapsed caret: the format the next typed text
 * gets. `pending` is an earlier toggle at the same caret (`null` if none).
 */
export declare const toggleTypingTextFormat: (formats: TextFormats, caret: number, pending: number | null, style: TextFormatStyle) => number;
/**
 * Carries `formats` from `oldText` to `newText` across one editor change
 * (the texts differ in one contiguous stretch). Inserted text gets
 * `insertFormat` when given; otherwise the first replaced character's
 * format, or for a pure insertion the typing format at the caret.
 */
export declare const editTextFormats: (formats: TextFormats, oldText: string, newText: string, insertFormat: number | null) => TextFormatRange[];
/**
 * Carries `formats` from `fromText` to `toText` when a host rewrites the
 * text (e.g. Obsidian parsing `[[page|Alias]]` into `Alias`). Characters
 * found in both keep their format; any other character of `toText` gets
 * the flags its nearest matched neighbours share.
 */
export declare const mapTextFormats: (formats: TextFormats, fromText: string, toText: string) => TextFormatRange[];
/**
 * One flag mask per character of `visualText`, a wrap of `sourceText` (line
 * breaks inserted, whitespace at the breaks trimmed). Inserted breaks get 0.
 * Returns `null` when `visualText` is not a wrap of `sourceText`.
 */
export declare const mapTextFormatsToVisual: (formats: TextFormats, sourceText: string, visualText: string) => Uint8Array | null;
/** Value equality; absent and empty mean the same (no formatting). */
export declare const areTextFormatsEqual: (a: TextFormats | undefined, b: TextFormats | undefined) => boolean;
/** The text fields a text element's formats depend on. */
export type TextFormatHolder = Readonly<{
    rawText: string;
    originalText: string;
    textFormats?: TextFormats;
}>;
/**
 * The text an element's `textFormats` index: `rawText`, the source the
 * editor edits (Obsidian keeps it in the Markdown file), or `originalText`
 * when there is none.
 */
export declare const getTextFormatSourceText: (element: TextFormatHolder) => string;
/**
 * An element's formats over its shown `originalText`, for measuring and
 * rendering: clipped to the source, then carried across a host rewrite of
 * the source (e.g. Obsidian's parsed links). Memoized per element object.
 */
export declare const getDisplayTextFormats: (element: TextFormatHolder) => TextFormatRange[];
/** Whether any character is formatted. */
export declare const hasTextFormats: (formats: TextFormats | undefined) => boolean;
