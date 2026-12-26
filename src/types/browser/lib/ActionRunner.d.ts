import Piper from "./Piper.js";
export type DebugFn = (message: string, level?: number, ...args: Array<unknown>) => void;
export type ActionRunnerOptions = {
    /**
     * Logger function.
     */
    debug?: DebugFn | undefined;
};
/**
 * Types
 *
 * @import {default as ActionBuilder} from "./ActionBuilder.js"
 * @import {default as ActionWrapper} from "./ActionWrapper.js"
 */
/**
 * @typedef {(message: string, level?: number, ...args: Array<unknown>) => void} DebugFn
 *
 * @typedef {object} ActionRunnerOptions
 * @property {DebugFn|undefined} [debug] Logger function.
 */
/**
 * Orchestrates execution of {@link ActionBuilder}-produced pipelines.
 *
 * Activities run in insertion order, with support for once-off work, repeated
 * loops, and nested parallel pipelines. Each activity receives a mutable
 * context object under `result.value` that can be replaced or enriched.
 */
export default class ActionRunner extends Piper {
    #private;
    /**
     * Instantiate a runner over an optional action wrapper.
     *
     * @param {import("./ActionBuilder.js").default|null} actionBuilder ActionBuilder to build.
     * @param {ActionRunnerOptions} [options] Optional debug overrides.
     */
    constructor(actionBuilder: import("./ActionBuilder.js").default | null, { debug }?: ActionRunnerOptions);
    /**
     * Executes the configured action pipeline.
     * Builds the ActionWrapper on first run and caches it for subsequent calls.
     * Supports WHILE, UNTIL, IF, SPLIT, BREAK, and CONTINUE activity kinds.
     *
     * @param {unknown} context - Seed value passed to the first activity.
     * @param {import("./ActionWrapper.js").default|null} [parentWrapper] - Parent wrapper for BREAK/CONTINUE signaling.
     * @returns {Promise<unknown>} Final value produced by the pipeline. If the pipeline is empty, the seed context is returned unchanged.
     * @throws {Sass} When an activity errors, or for invalid usage such as BREAK/CONTINUE outside a loop or a SPLIT missing its splitter/rejoiner.
     * @throws {Tantrum} When both an activity and the done callback fail.
     */
    run(context: unknown, parentWrapper?: import("./ActionWrapper.js").default | null): Promise<unknown>;
    toString(): string;
}
//# sourceMappingURL=ActionRunner.d.ts.map