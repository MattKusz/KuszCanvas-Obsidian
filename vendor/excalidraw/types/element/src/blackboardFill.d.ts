/**
 * KuszCanvas: fills on the blackboard. A solid fill is drawn as diagonal
 * lines (hachure) on the blackboard, existing elements included, unless the
 * user set it to solid while on the blackboard: that choice is stored as a
 * marker in the element's `customData`. The stored `fillStyle` never
 * changes with the board, so dark and light themes draw it as stored.
 *
 * Picking diagonal lines on the blackboard, or drawing a new element with
 * them there, stores solid without the marker (the board's default), so it
 * shows solid again off the blackboard.
 */
import type { ExcalidrawElement } from "./types";
type FillStyle = ExcalidrawElement["fillStyle"];
type CustomData = ExcalidrawElement["customData"];
/** `customData` key marking a solid fill set on the blackboard. */
export declare const BLACKBOARD_SOLID_KEY = "blackboardSolid";
/** Whether `element` has a solid fill set on the blackboard. */
export declare const isBlackboardSolid: (element: Pick<ExcalidrawElement, "customData">) => boolean;
/** The fill style drawn for a stored fill style and marker. */
export declare const getRenderedFillStyle: (fillStyle: FillStyle, blackboardSolid: boolean, blackboard: boolean) => FillStyle;
/** The fill style drawn for `element`. */
export declare const getElementRenderedFillStyle: (element: ExcalidrawElement, blackboard: boolean) => FillStyle;
/** What to store when the user picks `picked` in the fill style panel. */
export declare const resolvePickedFillStyle: (picked: FillStyle, blackboard: boolean) => Readonly<{
    fillStyle: FillStyle;
    blackboardSolid: boolean;
}>;
/**
 * `customData` with the marker set or removed; the same object when nothing
 * changes. Removing never yields `undefined`, which `newElementWith` would
 * ignore as "no change".
 */
export declare const withBlackboardSolid: (customData: CustomData, blackboardSolid: boolean) => CustomData;
/**
 * The fill to store from the current item: diagonal lines on the blackboard
 * are the board's default (unmarked solid); the marker only goes with solid.
 *
 * @param blackboardSolid the current item's marker
 * @param blackboard whether the fill is applied on the blackboard
 */
export declare const resolveCurrentItemFill: (fillStyle: FillStyle, blackboardSolid: boolean, blackboard: boolean) => Readonly<{
    fillStyle: FillStyle;
    blackboardSolid: boolean;
}>;
/**
 * A new element's fill as stored: diagonal lines drawn on the blackboard are
 * the board's default (unmarked solid), so they show solid off the board;
 * solid gets the marker when the current item's solid was set on the
 * blackboard. Returns `element` itself when nothing changes.
 *
 * @param blackboardSolid the current item's marker
 * @param blackboard whether the element is drawn on the blackboard
 */
export declare const resolveNewElementFill: <T extends ExcalidrawElement>(element: T, blackboardSolid: boolean, blackboard: boolean) => T;
export {};
