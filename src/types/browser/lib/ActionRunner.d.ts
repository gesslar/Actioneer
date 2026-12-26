import Piper from "./Piper.js";
export type DebugFn = (message: string, level?: number, ...args: Array<unknown>) => void;
export type ActionRunnerOptions = {
    /**
     * Logger function.
     */
    debug?: DebugFn;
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
 * @property {DebugFn} [debug] Logger function.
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
     * Builds the ActionWrapper on first use and caches it for subsequent calls.
     *
     * Hooks are configured by the action's `setup()`, which only runs during
     * `build()`. The setup/cleanup lifecycle hooks fire from {@link Piper#pipe}
     * before any item is processed, so the wrapper must be built here too —
     * otherwise the resolved hooks would not yet exist when setup runs.
     *
     * @returns {Promise<import("./ActionWrapper.js").default>} The built wrapper.
     * @private
     */
    private #ensureBuilt;
    /**
     * Invokes the `setup` lifecycle hook on the resolved hooks object, if defined.
     * Registered as a Piper setup step so it fires before any items are processed.
     *
     * @param {unknown} ctx - Value passed by {@link Piper#pipe} (the items array).
     * @returns {Promise<void>}
     * @private
     */
    private #setupHooks;
    /**
     * Invokes the `cleanup` lifecycle hook on the resolved hooks object, if
     * defined. Registered as a Piper teardown step so it fires after all items
     * are processed.
     *
     * @param {unknown} ctx - Value passed by {@link Piper#pipe} (the items array).
     * @returns {Promise<void>}
     * @private
     */
    private #cleanupHooks;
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
    /**
     * Execute a single activity, recursing into nested ActionBuilders when needed.
     * Handles both function-based activities and ActionBuilder-based nested pipelines.
     * Automatically propagates hooks to nested builders and handles dynamic ActionBuilder returns.
     *
     * When parallel=true, uses Piper.pipe() for concurrent execution with worker pool pattern.
     * This is triggered by SPLIT activities where context is divided for parallel processing.
     * Results from parallel execution are returned directly as an array from Piper.pipe().
     *
     * @param {import("./Activity.js").default} activity Pipeline activity descriptor.
     * @param {unknown} context Current pipeline context.
     * @param {boolean} [parallel] Whether to use parallel execution (via pipe() instead of run()). Default: false.
     * @returns {Promise<unknown>} Resolved activity result.
     * @throws {Sass} If the operation kind is invalid, or if SPLIT activity lacks splitter/rejoiner.
     * @private
     */
    private #execute;
    /**
     * Evaluate the predicate for WHILE/UNTIL/IF/BREAK/CONTINUE activity kinds.
     *
     * @param {import("./Activity.js").default} activity Activity currently executing.
     * @param {unknown} context Current pipeline context.
     * @returns {Promise<boolean>} True when the predicate condition is met.
     * @private
     */
    private #evalPredicate;
    toString(): string;
}
//# sourceMappingURL=ActionRunner.d.ts.map