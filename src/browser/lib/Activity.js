import {Data} from "@gesslar/toolkit"

/**
 * @import {default as ActionBuilder} from "./ActionBuilder.js"
 * @import {default as ActionHooks} from "./ActionHooks.js"
 * @import {default as ActionWrapper} from "./ActionWrapper.js"
 **/

/** @typedef {number} ACTIVITY */

/**
 * Activity bit flags recognised by the builder. The flag decides
 * loop semantics for an activity.
 *
 * @readonly
 * @enum {number}
 * @property {number} WHILE - Execute activity while predicate returns true 1
 * @property {number} UNTIL - Execute activity until predicate returns true 2
 * @property {number} SPLIT - Execute activity with split/rejoin pattern for parallel execution 3
 * @property {number} IF - Execute activity if predicate returns true 4
 * @property {number} BREAK - Break out of a WHILE/UNTIL if predicate returns true 5
 * @property {number} CONTINUE - Returns to the top of a WHILE/UNTIL if predicate returns true 6
 */
export const ACTIVITY = Object.freeze({
  WHILE: 1,
  UNTIL: 2,
  SPLIT: 3,
  IF: 4,
  BREAK: 5,
  CONTINUE: 6,
})

export default class Activity {
  /** @type {unknown} */
  #action = null
  /** @type {unknown} */
  #context = null
  /** @type {ActionHooks?} */
  #hooks = null
  /** @type {number?} */
  #kind = null
  /** @type {string|symbol} */
  #name = null
  /** @type {((context: unknown) => unknown|Promise<unknown>)|ActionBuilder} */
  #op = null
  /** @type {((context: unknown) => boolean|Promise<boolean>)|null} */
  #pred = null
  /** @type {((originalContext: unknown, splitResults: unknown) => unknown)|null} */
  #rejoiner = null
  /** @type {((context: unknown) => unknown)|null} */
  #splitter = null
  /** @type {ActionWrapper?} */
  #wrapper = null
  /** @type {symbol} */
  #id = Symbol(performance.now())

  /**
   * Construct an Activity definition wrapper.
   *
   * @param {object} init - Initial properties describing the activity operation, loop semantics, and predicate
   * @param {unknown} init.action - Parent action instance
   * @param {string|symbol} init.name - Activity identifier
   * @param {(context: unknown) => unknown|Promise<unknown>|ActionBuilder} init.op - Operation to execute
   * @param {number|undefined} [init.kind] - Optional loop semantics flags
   * @param {((context: unknown) => boolean|Promise<boolean>)|undefined} [init.pred] - Optional predicate for WHILE/UNTIL
   * @param {ActionHooks|undefined} [init.hooks] - Optional hooks instance
   * @param {((context: unknown) => unknown)|undefined} [init.splitter] - Optional splitter function for SPLIT activities
   * @param {((originalContext: unknown, splitResults: unknown) => unknown)|undefined} [init.rejoiner] - Optional rejoiner function for SPLIT activities
   * @param {ActionWrapper|undefined} [init.wrapper] - Optional wrapper containing this activity
   */
  constructor({action,name,op,kind,pred,hooks,splitter,rejoiner,wrapper}) {
    this.#action = action
    this.#hooks = hooks
    this.#kind = kind
    this.#name = name
    this.#op = op
    this.#pred = pred
    this.#rejoiner = rejoiner
    this.#splitter = splitter
    this.#wrapper = wrapper ?? null
  }

  /**
   * Unique identifier for this activity instance.
   *
   * @returns {symbol} Unique symbol identifier
   */
  get id() {
    return this.#id
  }

  /**
   * The activity name.
   *
   * @returns {string} - Activity identifier
   */
  get name() {
    return this.#name
  }

  /**
   * Bitflag kind for loop semantics.
   *
   * @returns {number|null} - Combined flags (e.g., WHILE or UNTIL)
   */
  get kind() {
    return this.#kind
  }

  /**
   * The predicate function for WHILE/UNTIL/IF flows.
   *
   * @returns {(context: unknown) => boolean|Promise<boolean>|undefined} - Predicate used to continue/stop loops
   */
  get pred() {
    return this.#pred
  }

  /**
   * The current context (if set).
   *
   * @returns {unknown} Current context value
   */
  get context() {
    return this.#context
  }

  /**
   * The operator kind name (Function or ActionBuilder).
   *
   * @returns {string} - Kind name extracted via Data.typeOf
   */
  get opKind() {
    return Data.typeOf(this.#op)
  }

  /**
   * The operator to execute (function or nested ActionBuilder).
   *
   * @returns {(context: unknown) => unknown|Promise<unknown>|ActionBuilder} - Activity operation
   */
  get op() {
    return this.#op
  }

  /**
   * The splitter function for SPLIT activities.
   *
   * @returns {((context: unknown) => unknown)?} Splitter function or null
   */
  get splitter() {
    return this.#splitter
  }

  /**
   * The rejoiner function for SPLIT activities.
   *
   * @returns {((originalContext: unknown, splitResults: unknown) => unknown)?} Rejoiner function or null
   */
  get rejoiner() {
    return this.#rejoiner
  }

  /**
   * The action instance this activity belongs to.
   *
   * @returns {unknown} - Bound action instance
   */
  get action() {
    return this.#action
  }

  /**
   * Get the ActionWrapper containing this activity.
   * Used by BREAK/CONTINUE to signal the parent loop.
   *
   * @returns {ActionWrapper?} The wrapper or null
   */
  get wrapper() {
    return this.#wrapper ?? null
  }

  /**
   * Execute the activity with before/after hooks.
   *
   * @param {unknown} context - Mutable context flowing through the pipeline
   * @returns {Promise<unknown>} - Activity result
   */
  async run(context) {
    // before hook
    await this.#hooks?.callHook("before", this.#name, context)

    // not a hook
    const result = await this.#op.call(this.#action, context)

    // after hook
    await this.#hooks?.callHook("after", this.#name, result, context)

    return result
  }

  /**
   * Attach hooks to this activity instance.
   *
   * @param {ActionHooks} hooks - Hooks instance with optional before$/after$ methods
   * @returns {this} - This activity for chaining
   */
  setActionHooks(hooks) {
    if(hooks)
      this.#hooks = hooks

    return this
  }

  /**
   * Get the hooks instance attached to this activity.
   *
   * @returns {ActionHooks?} The hooks instance or null
   */
  get hooks() {
    return this.#hooks
  }
}
