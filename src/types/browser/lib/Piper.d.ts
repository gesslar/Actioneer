/**
 * Generic Pipeline - Process items through a series of steps with concurrency control
 *
 * This abstraction handles:
 * - Concurrent processing with configurable limits
 * - Pipeline of processing steps
 * - Result categorization (success/warning/error)
 * - Setup/cleanup lifecycle hooks
 * - Error handling and reporting
 */
import { NotifyClass } from "@gesslar/toolkit";
/**
 * @import {Tantrum} from "@gesslar/toolkit"
 */
export default class Piper extends NotifyClass {
    #private;
    /**
     * Create a Piper instance.
     *
     * @param {{debug?: (message: string, level?: number, ...args: Array<unknown>) => void}} [config] - Optional configuration with debug function
     */
    constructor({ debug }?: {
        debug?: (message: string, level?: number, ...args: Array<unknown>) => void;
    });
    get reason(): any;
    /**
     * Add a processing step to the pipeline
     *
     * @param {(context: unknown) => Promise<unknown>|unknown} fn - Function that processes an item
     * @param {{name?: string, required?: boolean}} [options] - Step options
     * @param {unknown} [newThis] - Optional this binding
     * @returns {Piper} The pipeline instance (for chaining)
     */
    addStep(fn: (context: unknown) => Promise<unknown> | unknown, options?: {
        name?: string;
        required?: boolean;
    }, newThis?: unknown): Piper;
    /**
     * Add setup hook that runs before processing starts.
     *
     * @param {(items: Array<unknown>) => Promise<void>|void} fn - Setup function executed before processing; receives the full items array.
     * @param {unknown} [thisArg] - Optional this binding for the setup function
     * @returns {Piper} - The pipeline instance
     */
    addSetup(fn: (items: Array<unknown>) => Promise<void> | void, thisArg?: unknown): Piper;
    /**
     * Add cleanup hook that runs after processing completes
     *
     * @param {(items: Array<unknown>) => Promise<void>|void} fn - Cleanup function executed after processing; receives the full items array.
     * @param {unknown} [thisArg] - Optional this binding for the cleanup function
     * @returns {Piper} - The pipeline instance
     */
    addCleanup(fn: (items: Array<unknown>) => Promise<void> | void, thisArg?: unknown): Piper;
    /**
     * Process items through the pipeline with concurrency control
     *
     * @param {Array<unknown>|unknown} items - Items to process
     * @param {number} maxConcurrent - Maximum concurrent items to process
     * @returns {Promise<Array<{status: string, value?: unknown, reason?: unknown}>>} - Settled results from processing
     */
    pipe(items: Array<unknown> | unknown, maxConcurrent?: number): Promise<Array<{
        status: string;
        value?: unknown;
        reason?: unknown;
    }>>;
    /**
     * Validate settleAll results and throw a combined error when rejected.
     *
     * @private
     * @param {string} message - Context message
     * @param {Array<unknown>} settled - Results from settleAll
     * @throws {Tantrum} - If any settled result was rejected
     */
    private #processResult;
    /**
     * Process a single item through all pipeline steps
     *
     * @private
     * @param {unknown} item - The item to process
     * @returns {Promise<unknown>} Result from the final step
     */
    private #processItem;
}
//# sourceMappingURL=Piper.d.ts.map