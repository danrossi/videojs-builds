/*! @videojs/html - v10.0.0-rc.2 - Thu Sep 17 2026
 * HTML library for building media players
 * player
 * Copyright (c) 2026 Video.JS
 * Released under Apache-2.0 license
 */
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __esmMin = (fn, res, err) => () => {
	if (err) throw err[0];
	try {
		return fn && (res = fn(fn = 0)), res;
	} catch (e) {
		throw err = [e], e;
	}
};
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region node_modules/@videojs/html/dist/default/registration/safe-define.js
function safeDefine(element, tagName = element.tagName) {
	const registry = globalThis.customElements;
	if (!registry || registry.get(tagName)) return;
	registry.define(tagName, element);
}
//#endregion
//#region node_modules/@lit/context/lib/context-request-event.js
var s$2 = class extends Event {
	constructor(s, t, e, o) {
		super("context-request", {
			bubbles: !0,
			composed: !0
		}), this.context = s, this.contextTarget = t, this.callback = e, this.subscribe = o ?? !1;
	}
};
//#endregion
//#region node_modules/@lit/context/lib/create-context.js
function n(n) {
	return n;
}
//#endregion
//#region node_modules/@lit/context/lib/controllers/context-consumer.js
var s$1 = class {
	constructor(t, s, i, h) {
		if (this.subscribe = !1, this.provided = !1, this.value = void 0, this.t = (t, s) => {
			this.unsubscribe && (this.unsubscribe !== s && (this.provided = !1, this.unsubscribe()), this.subscribe || this.unsubscribe()), this.value = t, this.host.requestUpdate(), this.provided && !this.subscribe || (this.provided = !0, this.callback && this.callback(t, s)), this.unsubscribe = s;
		}, this.host = t, void 0 !== s.context) {
			const t = s;
			this.context = t.context, this.callback = t.callback, this.subscribe = t.subscribe ?? !1;
		} else this.context = s, this.callback = i, this.subscribe = h ?? !1;
		this.host.addController(this);
	}
	hostConnected() {
		this.dispatchRequest();
	}
	hostDisconnected() {
		this.unsubscribe && (this.unsubscribe(), this.unsubscribe = void 0);
	}
	dispatchRequest() {
		this.host.dispatchEvent(new s$2(this.context, this.host, this.t, this.subscribe));
	}
};
//#endregion
//#region node_modules/@lit/context/lib/value-notifier.js
var s = class {
	get value() {
		return this.o;
	}
	set value(s) {
		this.setValue(s);
	}
	setValue(s, t = !1) {
		const i = t || !Object.is(s, this.o);
		this.o = s, i && this.updateObservers();
	}
	constructor(s) {
		this.subscriptions = new Map(), this.updateObservers = () => {
			for (const [s, { disposer: t }] of this.subscriptions) s(this.o, t);
		}, void 0 !== s && (this.value = s);
	}
	addCallback(s, t, i) {
		if (!i) return void s(this.value);
		this.subscriptions.has(s) || this.subscriptions.set(s, {
			disposer: () => {
				this.subscriptions.delete(s);
			},
			consumerHost: t
		});
		const { disposer: h } = this.subscriptions.get(s);
		s(this.value, h);
	}
	clearCallbacks() {
		this.subscriptions.clear();
	}
};
//#endregion
//#region node_modules/@lit/context/lib/controllers/context-provider.js
var e = class extends Event {
	constructor(t, s) {
		super("context-provider", {
			bubbles: !0,
			composed: !0
		}), this.context = t, this.contextTarget = s;
	}
};
var i = class extends s {
	constructor(s, e, i) {
		super(void 0 !== e.context ? e.initialValue : i), this.onContextRequest = (t) => {
			if (t.context !== this.context) return;
			const s = t.contextTarget ?? t.composedPath()[0];
			s !== this.host && (t.stopPropagation(), this.addCallback(t.callback, s, t.subscribe));
		}, this.onProviderRequest = (s) => {
			if (s.context !== this.context) return;
			if ((s.contextTarget ?? s.composedPath()[0]) === this.host) return;
			const e = new Set();
			for (const [s, { consumerHost: i }] of this.subscriptions) e.has(s) || (e.add(s), i.dispatchEvent(new s$2(this.context, i, s, !0)));
			s.stopPropagation();
		}, this.host = s, void 0 !== e.context ? this.context = e.context : this.context = e, this.attachListeners(), this.host.addController?.(this);
	}
	attachListeners() {
		this.host.addEventListener("context-request", this.onContextRequest), this.host.addEventListener("context-provider", this.onProviderRequest);
	}
	hostConnected() {
		this.host.dispatchEvent(new e(this.context, this.host));
	}
};
var playerContext = n(Symbol.for("@videojs/player"));
var mediaContext = n(Symbol.for("@videojs/media"));
var containerContext = n(Symbol.for("@videojs/container"));
//#endregion
//#region node_modules/@videojs/utils/dist/predicate/predicate.js
function isString(value) {
	return typeof value === "string";
}
function isNumber(value) {
	return typeof value === "number";
}
function isBoolean(value) {
	return typeof value === "boolean";
}
function isFunction(value) {
	return typeof value === "function";
}
function isNull(value) {
	return value === null;
}
function isUndefined(value) {
	return typeof value === "undefined";
}
function isNil(value) {
	return value == null;
}
function isObject(value) {
	return value !== null && typeof value === "object";
}
//#endregion
//#region node_modules/@videojs/utils/dist/object/defaults.js
function defaults(object, defaultValues) {
	const result = { ...defaultValues };
	for (const key of Object.keys(defaultValues)) {
		const value = object[key];
		if (!isUndefined(value)) result[key] = value;
	}
	return result;
}
//#endregion
//#region node_modules/@videojs/utils/dist/object/flatten.js
function flatten(object, options = {}) {
	const { prefix = "" } = options;
	const result = {};
	for (const [key, value] of Object.entries(object)) {
		const fullKey = prefix ? `${prefix}.${key}` : key;
		if (value !== null && typeof value === "object" && !Array.isArray(value)) Object.assign(result, flatten(value, { prefix: fullKey }));
		else result[fullKey] = value;
	}
	return result;
}
//#endregion
//#region node_modules/@videojs/utils/dist/object/pick.js
function pick(obj, keys) {
	const result = {};
	for (const key of keys) if (Object.hasOwn(obj, key)) result[key] = obj[key];
	return result;
}
//#endregion
//#region node_modules/@videojs/utils/dist/object/shallow-equal.js
var hasOwn = Object.prototype.hasOwnProperty;
function shallowEqual(a, b) {
	if (Object.is(a, b)) return true;
	if (typeof a !== "object" || a === null || typeof b !== "object" || b === null) return false;
	const keysA = Reflect.ownKeys(a);
	const keysB = Reflect.ownKeys(b);
	if (keysA.length !== keysB.length) return false;
	for (const key of keysA) if (!hasOwn.call(b, key) || !Object.is(a[key], b[key])) return false;
	return true;
}
//#endregion
//#region node_modules/@videojs/utils/dist/function/noop.js
function noop(..._args) {}
//#endregion
//#region node_modules/@videojs/utils/dist/function/throttle.js
function throttle(fn, ms, options) {
	const leading = options?.leading ?? false;
	let timerId = null;
	let latestArgs;
	let hasPending = false;
	function startCooldown() {
		timerId = setTimeout(() => {
			timerId = null;
			if (hasPending) {
				hasPending = false;
				fn(...latestArgs);
				startCooldown();
			}
		}, ms);
	}
	const throttled = (...args) => {
		latestArgs = args;
		if (leading) if (timerId === null) {
			fn(...latestArgs);
			startCooldown();
		} else hasPending = true;
		else {
			if (timerId !== null) return;
			timerId = setTimeout(() => {
				timerId = null;
				fn(...latestArgs);
			}, ms);
		}
	};
	throttled.cancel = () => {
		if (timerId !== null) {
			clearTimeout(timerId);
			timerId = null;
		}
		hasPending = false;
	};
	return throttled;
}
//#endregion
//#region node_modules/@videojs/store/dist/default/html/controllers/snapshot-controller.js
var SnapshotController = class {
	#host;
	#selector;
	#state;
	#cached;
	#unsubscribe = noop;
	constructor(host, state, selector) {
		this.#host = host;
		this.#state = state;
		this.#selector = selector;
		host.addController(this);
	}
	get value() {
		if (!this.#selector) return this.#state.current;
		this.#cached ??= this.#selector(this.#state.current);
		return this.#cached;
	}
	track(state) {
		this.#state = state;
		this.#subscribe();
	}
	hostConnected() {
		this.#subscribe();
	}
	hostDisconnected() {
		this.#unsubscribe();
		this.#unsubscribe = noop;
		this.#cached = void 0;
	}
	#subscribe() {
		this.#unsubscribe();
		if (!this.#selector) {
			this.#unsubscribe = this.#state.subscribe(() => this.#host.requestUpdate());
			return;
		}
		const selector = this.#selector;
		this.#cached = selector(this.#state.current);
		this.#unsubscribe = this.#state.subscribe(() => {
			const next = selector(this.#state.current);
			if (!shallowEqual(this.#cached, next)) {
				this.#cached = next;
				this.#host.requestUpdate();
			}
		});
	}
};
//#endregion
//#region node_modules/@videojs/utils/dist/events/abort.js
function anyAbortSignal(signals) {
	if ("any" in AbortSignal) return AbortSignal.any(signals);
	const controller = new AbortController();
	for (const signal of signals) {
		if (signal.aborted) {
			controller.abort(signal.reason);
			return controller.signal;
		}
		signal.addEventListener("abort", () => controller.abort(signal.reason), { signal: controller.signal });
	}
	return controller.signal;
}
//#endregion
//#region node_modules/@videojs/store/dist/default/core/abort-controller-registry.js
var AbortControllerRegistry = class {
	#base;
	#keys = new Map();
	get base() {
		return (this.#base ??= new AbortController()).signal;
	}
	clear() {
		for (const controller of this.#keys.values()) controller.abort();
		this.#keys.clear();
	}
	reset() {
		this.clear();
		this.#base?.abort();
		this.#base = void 0;
	}
	supersede(key) {
		this.#keys.get(key)?.abort();
		const controller = new AbortController();
		this.#keys.set(key, controller);
		return anyAbortSignal([this.base, controller.signal]);
	}
};
//#endregion
//#region node_modules/@videojs/store/dist/default/core/errors.js
var StoreError = class extends Error {
	code;
	cause;
	constructor(code, options) {
		super(options?.message ?? code);
		this.name = "StoreError";
		this.code = code;
		this.cause = options?.cause;
	}
};
function throwNoTargetError() {
	throw new StoreError("NO_TARGET");
}
function throwDestroyedError() {
	throw new StoreError("DESTROYED");
}
//#endregion
//#region node_modules/@videojs/store/dist/default/core/state.js
var isFlushScheduled = false;
function scheduleFlush() {
	if (isFlushScheduled) return;
	isFlushScheduled = true;
	queueMicrotask(flush$1);
}
var pendingContainers = new Set();
function flush$1() {
	isFlushScheduled = false;
	for (const container of pendingContainers) container.flush();
	pendingContainers.clear();
}
var hasOwnProp$1 = Object.prototype.hasOwnProperty;
var StateContainer = class {
	#current;
	#listeners = new Set();
	#pending = false;
	constructor(initial) {
		this.#current = Object.freeze({ ...initial });
	}
	get current() {
		return this.#current;
	}
	patch(partial) {
		const next = { ...this.#current };
		let changed = false;
		for (const key of Reflect.ownKeys(partial)) {
			if (!hasOwnProp$1.call(partial, key)) continue;
			const value = partial[key];
			if (!Object.is(this.#current[key], value)) {
				next[key] = value;
				changed = true;
			}
		}
		if (changed) {
			this.#current = Object.freeze(next);
			this.#markPending();
		}
	}
	replace(next) {
		if (shallowEqual(this.#current, next)) return;
		this.#current = Object.freeze({ ...next });
		this.#markPending();
	}
	subscribe(callback, options) {
		const signal = options?.signal;
		if (signal?.aborted) return noop;
		this.#listeners.add(callback);
		if (!signal) return () => this.#listeners.delete(callback);
		const onAbort = () => this.#listeners.delete(callback);
		signal.addEventListener("abort", onAbort, { once: true });
		return () => {
			signal.removeEventListener("abort", onAbort);
			this.#listeners.delete(callback);
		};
	}
	flush() {
		if (!this.#pending) return;
		this.#pending = false;
		for (const fn of this.#listeners) fn();
	}
	#markPending() {
		this.#pending = true;
		pendingContainers.add(this);
		scheduleFlush();
	}
};
function createState(initial) {
	return new StateContainer(initial);
}
//#endregion
//#region node_modules/@videojs/store/dist/default/core/store.js
var STORE_SYMBOL = Symbol.for("@videojs/store");
var hasOwnProp = Object.prototype.hasOwnProperty;
function createStore() {
	return ((slice, options = {}) => {
		let target = null;
		let destroyed = false;
		const setupAbort = new AbortController();
		const signals = new AbortControllerRegistry();
		let sourceState;
		let state;
		function validate() {
			if (destroyed) throwDestroyedError();
			if (!target) throwNoTargetError();
		}
		const initialSourceState = freezeCopy(slice.state({
			target: () => {
				validate();
				return target;
			},
			signals,
			get: () => sourceState,
			set: (partial) => setSource(partial)
		}));
		sourceState = initialSourceState;
		const initialDerivedState = derive(sourceState);
		state = createState(publish(sourceState, initialDerivedState));
		const store = {
			[STORE_SYMBOL]: true,
			get $state() {
				return state;
			},
			get target() {
				return target;
			},
			get destroyed() {
				return destroyed;
			},
			get state() {
				return state.current;
			},
			attach,
			destroy,
			subscribe
		};
		for (const key of Object.keys(state.current)) Object.defineProperty(store, key, {
			get: () => state.current[key],
			enumerable: true
		});
		for (const key of Object.getOwnPropertySymbols(sourceState)) {
			if (typeof sourceState[key] !== "function") continue;
			Object.defineProperty(store, key, { get: () => sourceState[key] });
		}
		try {
			options.onSetup?.({
				store,
				signal: setupAbort.signal
			});
		} catch (error) {
			reportError(error);
		}
		return store;
		function derive(source) {
			const result = {};
			const definitions = slice.derived;
			if (!definitions) return result;
			const ctx = { get: () => source };
			for (const key of Object.keys(definitions)) result[key] = definitions[key](ctx);
			return result;
		}
		function publish(source, derived) {
			const result = {};
			for (const key of Object.keys(source)) result[key] = source[key];
			return Object.assign(result, derived);
		}
		function setSource(partial) {
			const patched = patchSource(sourceState, partial);
			if (!patched) return;
			const nextDerived = derive(patched.next);
			sourceState = patched.next;
			state.replace(publish(sourceState, nextDerived));
		}
		function attach(newTarget) {
			if (destroyed) throwDestroyedError();
			signals.reset();
			target = newTarget;
			const attachContext = {
				target: newTarget,
				signal: signals.base,
				get: () => sourceState,
				set: (partial) => {
					try {
						setSource(partial);
					} catch (error) {
						reportError(error);
					}
				},
				reportError,
				store: {
					get state() {
						return state.current;
					},
					subscribe
				}
			};
			try {
				slice.attach?.(attachContext);
			} catch (error) {
				reportError(error);
			}
			try {
				options.onAttach?.({
					store,
					target: newTarget,
					signal: signals.base
				});
			} catch (error) {
				reportError(error);
			}
			return detach;
		}
		function detach() {
			if (isNull(target)) return;
			signals.reset();
			target = null;
			const resetState = { ...initialSourceState };
			for (const key of slice.preserve ?? []) resetState[key] = sourceState[key];
			setSource(resetState);
		}
		function destroy() {
			if (destroyed) return;
			destroyed = true;
			detach();
			setupAbort.abort();
		}
		function subscribe(callback, options) {
			return state.subscribe(callback, options);
		}
		function reportError(error) {
			if (options.onError) options.onError({
				store,
				error
			});
			else console.error("[vjs-store]", error);
		}
	});
}
function freezeCopy(value) {
	return Object.freeze({ ...value });
}
function patchSource(current, partial) {
	const next = { ...current };
	let changed = false;
	for (const key of Reflect.ownKeys(partial)) {
		if (!hasOwnProp.call(partial, key)) continue;
		const value = partial[key];
		if (Object.is(current[key], value)) continue;
		next[key] = value;
		changed = true;
	}
	return changed ? { next: Object.freeze(next) } : null;
}
function isStore(value) {
	return isObject(value) && STORE_SYMBOL in value;
}
//#endregion
//#region node_modules/@videojs/store/dist/default/html/store-accessor.js
var StoreAccessor = class {
	#onAvailable;
	#consumer;
	#directStore;
	constructor(host, source, onAvailable) {
		this.#onAvailable = onAvailable ?? noop;
		if (isStore(source)) {
			this.#directStore = source;
			this.#consumer = null;
		} else {
			this.#directStore = null;
			this.#consumer = new s$1(host, {
				context: source,
				callback: (store) => this.#onAvailable(store),
				subscribe: false
			});
		}
		host.addController(this);
	}
	get value() {
		if (this.#consumer) return this.#consumer.value ?? null;
		return this.#directStore;
	}
	hostConnected() {
		if (this.#directStore) this.#onAvailable(this.#directStore);
	}
};
//#endregion
//#region node_modules/@videojs/store/dist/default/html/controllers/store-controller.js
var StoreController = class {
	#host;
	#selector;
	#accessor;
	#snapshot = null;
	constructor(host, source, selector) {
		this.#host = host;
		this.#selector = selector;
		this.#accessor = new StoreAccessor(host, source, (store) => this.#connect(store));
		host.addController(this);
	}
	get value() {
		const store = this.#accessor.value;
		if (isNull(store)) throw new Error("Store not available");
		if (isUndefined(this.#selector)) return store;
		return this.#snapshot.value;
	}
	hostConnected() {}
	#connect(store) {
		if (isUndefined(this.#selector)) return;
		if (!this.#snapshot) this.#snapshot = new SnapshotController(this.#host, store.$state, this.#selector);
		else this.#snapshot.track(store.$state);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/player/controller.js
var PlayerController = class {
	#host;
	#selector;
	#consumer;
	#store = null;
	constructor(host, context, selector) {
		this.#host = host;
		this.#selector = selector;
		this.#consumer = new s$1(host, {
			context,
			callback: (ctx) => this.#connect(ctx),
			subscribe: true
		});
		host.addController(this);
	}
	get value() {
		const store = this.#consumer.value;
		if (!store) return void 0;
		if (!this.#selector) return store;
		return this.#store?.value;
	}
	get displayName() {
		return this.#selector?.displayName;
	}
	hostConnected() {
		const store = this.#consumer.value;
		if (store) this.#connect(store);
	}
	hostDisconnected() {
		this.#store = null;
	}
	#connect(store) {
		if (!this.#store && this.#selector) this.#store = new StoreController(this.#host, store, this.#selector);
	}
};
function createPlayerController(context) {
	class ConfiguredPlayerController extends PlayerController {
		constructor(host, selector) {
			if (selector) super(host, context, selector);
			else super(host, context);
		}
	}
	return ConfiguredPlayerController;
}
//#endregion
//#region node_modules/@videojs/element/dist/default/destroy-mixin.js
function DestroyMixin(SuperClass) {
	class DestroyableElement extends SuperClass {
		#destroyed = false;
		#trackedControllers = new Set();
		get destroyed() {
			return this.#destroyed;
		}
		destroy() {
			if (this.#destroyed) return;
			this.#destroyed = true;
			this.destroyCallback();
		}
		destroyCallback() {
			for (const c of this.#trackedControllers) c.hostDestroyed?.();
		}
		addController(controller) {
			super.addController(controller);
			this.#trackedControllers.add(controller);
		}
		removeController(controller) {
			super.removeController(controller);
			this.#trackedControllers.delete(controller);
		}
		connectedCallback() {
			if (this.#destroyed) return;
			super.connectedCallback();
		}
		disconnectedCallback() {
			super.disconnectedCallback();
			if (!this.#destroyed && !this.hasAttribute("keep-alive")) requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					if (!this.isConnected) this.destroy();
				});
			});
		}
		performUpdate() {
			if (this.#destroyed) return;
			super.performUpdate();
		}
	}
	return DestroyableElement;
}
//#endregion
//#region node_modules/@videojs/element/dist/default/reactive-element.js
var cache$1 = new WeakMap();
var propertyKeys = new Map();
var HTMLElementBase$1 = globalThis.HTMLElement ?? class {};
var ReactiveElement = class extends HTMLElementBase$1 {
	static {
		this.properties = {};
	}
	static get observedAttributes() {
		return [...resolve(this).attrToProp.keys()];
	}
	#controllers;
	#changedProperties;
	#instanceProperties;
	#propertiesUpgraded;
	#updatePromise;
	constructor() {
		super();
		this.#controllers = new Set();
		this.#changedProperties = new Map();
		this.#propertiesUpgraded = false;
		this.isUpdatePending = false;
		this.hasUpdated = false;
		this.#updatePromise = new Promise((res) => this.enableUpdating = res);
		const { props } = resolve(this.constructor);
		for (const name of props.keys()) if (Object.hasOwn(this, name)) {
			(this.#instanceProperties ??= new Map()).set(name, this[name]);
			delete this[name];
		}
		this.requestUpdate();
	}
	enableUpdating(_requestedUpdate) {}
	addController(controller) {
		this.#controllers.add(controller);
		if (this.isConnected) controller.hostConnected?.();
	}
	removeController(controller) {
		this.#controllers.delete(controller);
	}
	connectedCallback() {
		this.#upgradeProperties();
		this.enableUpdating(true);
		for (const c of this.#controllers) c.hostConnected?.();
	}
	disconnectedCallback() {
		for (const c of this.#controllers) c.hostDisconnected?.();
	}
	attributeChangedCallback(attr, oldValue, newValue) {
		if (oldValue === newValue) return;
		const { props, attrToProp } = resolve(this.constructor);
		const propName = attrToProp.get(attr);
		if (!propName) return;
		const decl = props.get(propName);
		if (!decl) return;
		let value = newValue;
		if (decl.type === Boolean) value = newValue !== null;
		else if (decl.type === Number) value = newValue === null ? null : Number(newValue);
		this[propName] = value;
	}
	requestUpdate(name, oldValue) {
		if (name !== void 0 && !this.#changedProperties.has(name)) this.#changedProperties.set(name, oldValue);
		if (this.isUpdatePending) return;
		this.#updatePromise = this.#enqueueUpdate();
	}
	async #enqueueUpdate() {
		this.isUpdatePending = true;
		try {
			await this.#updatePromise;
		} catch (e) {
			Promise.reject(e);
		}
		const result = this.scheduleUpdate();
		if (result != null) await result;
		return !this.isUpdatePending;
	}
	scheduleUpdate() {
		this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		const changed = this.#changedProperties;
		this.willUpdate(changed);
		for (const c of this.#controllers) c.hostUpdate?.();
		this.update(changed);
		this.#changedProperties = new Map();
		this.isUpdatePending = false;
		for (const c of this.#controllers) c.hostUpdated?.();
		if (!this.hasUpdated) {
			this.hasUpdated = true;
			this.firstUpdated(changed);
		}
		this.updated(changed);
	}
	willUpdate(_changed) {}
	update(_changed) {}
	firstUpdated(_changed) {}
	updated(_changed) {}
	get updateComplete() {
		return this.#updatePromise;
	}
	#upgradeProperties() {
		if (this.#propertiesUpgraded) return;
		this.#propertiesUpgraded = true;
		const { props } = resolve(this.constructor);
		for (const name of props.keys()) {
			const hasSavedValue = this.#instanceProperties?.has(name) ?? false;
			const hasOwnValue = Object.hasOwn(this, name);
			if (!hasSavedValue && !hasOwnValue) continue;
			const value = hasSavedValue ? this.#instanceProperties?.get(name) : Reflect.get(this, name);
			if (hasOwnValue) Reflect.deleteProperty(this, name);
			Reflect.set(this, name, value);
		}
		this.#instanceProperties = void 0;
	}
};
function resolve(ctor) {
	const existing = cache$1.get(ctor);
	if (existing) return existing;
	const props = new Map();
	const attrToProp = new Map();
	for (const [name, decl] of Object.entries(ctor.properties)) {
		props.set(name, decl);
		attrToProp.set(decl.attribute ?? name, name);
		if (!Object.getOwnPropertyDescriptor(ctor.prototype, name)?.get) {
			let key = propertyKeys.get(name);
			if (!key) {
				key = Symbol(name);
				propertyKeys.set(name, key);
			}
			Object.defineProperty(ctor.prototype, name, {
				get() {
					return this[key];
				},
				set(value) {
					const old = this[key];
					this[key] = value;
					if (!Object.is(old, value)) this.requestUpdate(name, old);
				},
				configurable: true,
				enumerable: true
			});
		}
	}
	const meta = {
		props,
		attrToProp
	};
	cache$1.set(ctor, meta);
	return meta;
}
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/ui-element.js
var UIElement = class extends DestroyMixin(ReactiveElement) {};
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/feature.js
function definePlayerFeature(definition) {
	const preserved = Object.values(definition.config ?? {}).map((entry) => entry.state);
	return {
		...definition,
		...preserved.length > 0 ? { preserve: preserved } : {}
	};
}
function combinePlayerFeatureConfigs(features) {
	const definitions = features.map((feature) => feature.config ?? {});
	return Object.assign({}, ...definitions);
}
function setPlayerConfigValue(store, entry, value) {
	const action = store[entry.action];
	if (typeof action !== "function") throw new TypeError(`Missing config action "${String(entry.action)}"`);
	action(value);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/media-action-value.js
function getMediaInputActionValue(action, key, value) {
	if (!isUndefined(value)) return value;
	const normalizedKey = key?.toLowerCase();
	if (action === "seekStep") return normalizedKey === "arrowleft" || normalizedKey === "j" ? -10 : 10;
	if (action === "volumeStep") return normalizedKey === "arrowdown" ? -.05 : 5 / 100;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/gesture/action-value.js
function getGestureActionValue(action, region, value) {
	if (action === "seekStep" && isUndefined(value) && region === "left") return -10;
	return getMediaInputActionValue(action, void 0, value);
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/attributes.js
function snapshotAttributes(element, names) {
	return [...names].map((name) => ({
		name,
		value: element.getAttribute(name)
	}));
}
function restoreAttributes(element, snapshot) {
	for (const { name, value } of snapshot) if (value === null) element.removeAttribute(name);
	else element.setAttribute(name, value);
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/children.js
function getElementChildren(parent, predicate) {
	const children = [];
	for (let index = 0; index < parent.children.length; index++) {
		const child = parent.children.item(index);
		if (child && predicate(child, index)) children.push(child);
	}
	return children;
}
function findElementChild(parent, predicate) {
	for (let index = 0; index < parent.children.length; index++) {
		const child = parent.children.item(index);
		if (child && predicate(child, index)) return child;
	}
	return null;
}
function getComposedChildren(parent) {
	if (parent instanceof HTMLSlotElement) {
		const assigned = parent.assignedElements();
		if (assigned.length > 0) return assigned;
	}
	return [...parent.children];
}
function findComposedElement(root, predicate) {
	const children = getComposedChildren(root);
	for (const [index, child] of children.entries()) {
		if (predicate(child, index)) return child;
		const nested = findComposedElement(child, predicate);
		if (nested) return nested;
	}
	return null;
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/listen.js
function listen(target, type, listener, options) {
	target.addEventListener(type, listener, options);
	return () => target.removeEventListener(type, listener, options);
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/direction.js
function isRTL(element) {
	const dir = element.closest("[dir]")?.getAttribute("dir")?.toLowerCase();
	if (dir === "rtl" || dir === "ltr") return dir === "rtl";
	return getComputedStyle(element).direction === "rtl";
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/event.js
function resolveEventTarget(event) {
	const path = event.composedPath();
	return path.length > 0 ? path[0] : event.target;
}
function onEvent(target, type, options) {
	return new Promise((resolve, reject) => {
		const handleAbort = () => {
			reject(options?.signal?.reason ?? "Aborted");
		};
		if (options?.signal?.aborted) {
			handleAbort();
			return;
		}
		options?.signal?.addEventListener("abort", handleAbort, { once: true });
		target.addEventListener(type, (event) => {
			options?.signal?.removeEventListener("abort", handleAbort);
			resolve(event);
		}, {
			...options,
			once: true
		});
	});
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/predicates.js
function isDocument(value) {
	return value instanceof Node && value.nodeType === 9;
}
function isShadowRoot(value) {
	return value instanceof Node && value.nodeType === 11 && "host" in value;
}
function isHTMLImageElement(value) {
	return value instanceof HTMLImageElement;
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/walk-ancestors.js
function walkAncestors(start, callback, options = {}) {
	if (!start || typeof document === "undefined") return;
	let node = start;
	while (node) {
		const value = callback(node);
		if (!isUndefined(value)) return value;
		node = options.composed ? getComposedParent(node) : node.parentElement;
	}
}
function getComposedParent(element) {
	if (element.assignedSlot) return element.assignedSlot;
	if (element.parentElement) return element.parentElement;
	const root = element.getRootNode();
	return isShadowRoot(root) ? root.host : null;
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/focus.js
var TABBABLE_SELECTOR = [
	"a[href]",
	"button:not([disabled])",
	"input:not([disabled])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"audio[controls]",
	"video[controls]",
	"iframe",
	"[contenteditable]:not([contenteditable=\"false\"])",
	"[tabindex]:not([tabindex=\"-1\"])"
].join(",");
function getDeepActiveElement(root = document) {
	let active = root.activeElement;
	while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
	return active;
}
function getTabbableElements(root) {
	const tabbable = [];
	const visited = new Set();
	visitChildren(root);
	return tabbable;
	function visitChildren(parent) {
		for (const child of parent.children) visitElement(child);
	}
	function visitElement(element) {
		if (visited.has(element)) return;
		visited.add(element);
		if (element instanceof HTMLElement && isTabbableElement(element)) tabbable.push(element);
		if (element instanceof HTMLSlotElement) {
			const assigned = element.assignedElements({ flatten: true });
			if (assigned.length > 0) for (const child of assigned) visitElement(child);
			else visitChildren(element);
			return;
		}
		if (element.shadowRoot) visitChildren(element.shadowRoot);
		else visitChildren(element);
	}
}
function isTabbableElement(element) {
	if (!element.matches(TABBABLE_SELECTOR) || element.tabIndex < 0 || element.matches(":disabled")) return false;
	return !walkAncestors(element, (ancestor) => {
		if (ancestor instanceof HTMLElement && (ancestor.hidden || ancestor.hasAttribute("inert") || ancestor.getAttribute("aria-hidden") === "true")) return true;
	}, { composed: true });
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/supports.js
function supportsAnchorPositioning() {
	return typeof CSS !== "undefined" && CSS.supports("anchor-name: --a");
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/interactive.js
var INTERACTIVE_SELECTOR = [
	"button",
	"input",
	"select",
	"textarea",
	"a[href]",
	"[role=\"button\"]",
	"[role=\"menu\"]",
	"[role=\"menuitem\"]",
	"[role=\"menuitemcheckbox\"]",
	"[role=\"menuitemradio\"]",
	"[role=\"slider\"]",
	"[data-interactive]"
].join(",");
var EDITABLE_SELECTOR = [
	"textarea",
	"select",
	"input:not([type])",
	...[
		"text",
		"search",
		"url",
		"tel",
		"email",
		"password",
		"number"
	].map((type) => `input[type="${type}"]`),
	"[contenteditable]:not([contenteditable=\"false\"])"
].join(",");
function isEditableElement(el) {
	return el.matches(EDITABLE_SELECTOR);
}
function isEditableTarget(event) {
	const target = resolveEventTarget(event);
	return target instanceof Element && isEditableElement(target);
}
function isInteractiveTarget(event) {
	const target = resolveEventTarget(event);
	if (!(target instanceof Element)) return false;
	return target.closest(INTERACTIVE_SELECTOR) !== null;
}
var ACTIVATION_KEYS = new Set([" ", "Enter"]);
var ACTIVATABLE_SELECTOR = "button,a[href],[role=\"slider\"],[role=\"button\"]";
function isInteractiveActivation(event) {
	if (!ACTIVATION_KEYS.has(event.key)) return false;
	const target = resolveEventTarget(event);
	return target instanceof Element && target.matches(ACTIVATABLE_SELECTOR);
}
//#endregion
//#region node_modules/@videojs/utils/dist/string/casing.js
function pascalCase(str) {
	return str.replace(/[-_](.)/g, (_, c) => c.toUpperCase()).replace(/^(.)/, (_, c) => c.toUpperCase());
}
function camelCase(str) {
	return pascalCase(str).replace(/^(.)/, (_, c) => c.toLowerCase());
}
function kebabCase(str) {
	return str.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/style.js
function normalizeStyleProperty(property) {
	return property.startsWith("--") ? property : kebabCase(property);
}
function getAnchorNames(element) {
	const value = element.style.getPropertyValue("anchor-name").trim();
	if (!value || value === "none") return [];
	return value.split(",").map((name) => name.trim()).filter(Boolean);
}
function applyStyles(element, styles) {
	for (const [prop, value] of Object.entries(styles)) if (typeof value === "string") element.style.setProperty(normalizeStyleProperty(prop), value);
}
function snapshotInlineStyles(element, properties) {
	return [...properties].map((property) => {
		const normalizedProperty = normalizeStyleProperty(property);
		return {
			property: normalizedProperty,
			value: element.style.getPropertyValue(normalizedProperty),
			priority: element.style.getPropertyPriority(normalizedProperty)
		};
	});
}
function restoreInlineStyles(element, snapshot) {
	for (const { property, value, priority } of snapshot) if (value) element.style.setProperty(property, value, priority);
	else element.style.removeProperty(property);
}
function withInlineStyles(element, styles, callback) {
	const snapshot = snapshotInlineStyles(element, Object.keys(styles));
	try {
		applyStyles(element, styles);
		return callback();
	} finally {
		restoreInlineStyles(element, snapshot);
	}
}
function readCSSLength(element, property, { source = "inline-or-computed" } = {}) {
	const normalizedProperty = normalizeStyleProperty(property);
	let value = source !== "computed" && element instanceof HTMLElement ? element.style.getPropertyValue(normalizedProperty) : "";
	if (!value && source !== "inline") value = getComputedStyle(element).getPropertyValue(normalizedProperty);
	return value.trim() ? resolveCSSLength(element, value) : null;
}
function resolveCSSLength(el, value) {
	const trimmed = value.trim();
	if (!trimmed) return 0;
	const parsed = Number.parseFloat(trimmed);
	if (!Number.isNaN(parsed) && (/^-?\d*\.?\d+$/.test(trimmed) || trimmed.endsWith("px"))) return parsed;
	const doc = el.ownerDocument;
	const root = doc?.documentElement;
	if (!Number.isNaN(parsed) && trimmed.endsWith("rem")) return parsed * (root ? Number.parseFloat(getComputedStyle(root).fontSize) || 16 : 16);
	if (!Number.isNaN(parsed) && trimmed.endsWith("em")) return parsed * (el instanceof HTMLElement ? Number.parseFloat(getComputedStyle(el).fontSize) || 16 : 16);
	if (!doc) return Number.isNaN(parsed) ? 0 : parsed;
	const measurementEl = doc.createElement("div");
	measurementEl.style.position = "absolute";
	measurementEl.style.visibility = "hidden";
	measurementEl.style.pointerEvents = "none";
	measurementEl.style.inlineSize = trimmed;
	if (!measurementEl.style.inlineSize) return 0;
	measurementEl.style.blockSize = "0";
	measurementEl.style.padding = "0";
	measurementEl.style.border = "0";
	measurementEl.style.inset = "0";
	const computed = getComputedStyle(el);
	measurementEl.style.fontSize = computed.fontSize;
	for (let i = 0; i < computed.length; i++) {
		const name = computed.item(i);
		if (name.startsWith("--")) measurementEl.style.setProperty(name, computed.getPropertyValue(name));
	}
	const parent = doc.body ?? doc.documentElement;
	if (!parent) return Number.isNaN(parsed) ? 0 : parsed;
	parent.appendChild(measurementEl);
	if (getComputedStyle(measurementEl).inlineSize === "auto") {
		measurementEl.remove();
		return 0;
	}
	const pixels = measurementEl.getBoundingClientRect().width;
	measurementEl.remove();
	if (Number.isFinite(pixels)) return pixels;
	return Number.isNaN(parsed) ? 0 : parsed;
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/layout.js
function getElementSize(element, { box = "bounding", overflow = "none" } = {}) {
	const rect = element.getBoundingClientRect();
	let width = box === "layout" ? element.offsetWidth || rect.width : rect.width;
	let height = box === "layout" ? element.offsetHeight || rect.height : rect.height;
	if (overflow === "width" || overflow === "both") width = Math.max(width, element.scrollWidth);
	if (overflow === "height" || overflow === "both") height = Math.max(height, element.scrollHeight);
	return {
		width,
		height
	};
}
function measureElement(element, options = {}) {
	const { styles, ...sizeOptions } = options;
	const measure = () => getElementSize(element, sizeOptions);
	return styles ? withInlineStyles(element, styles, measure) : measure();
}
function getElementPadding(element) {
	const style = getComputedStyle(element);
	return {
		inlineStart: Number.parseFloat(style.paddingInlineStart) || 0,
		inlineEnd: Number.parseFloat(style.paddingInlineEnd) || 0,
		blockStart: Number.parseFloat(style.paddingBlockStart) || 0,
		blockEnd: Number.parseFloat(style.paddingBlockEnd) || 0
	};
}
function getInlineExtent(edges) {
	return edges.inlineStart + edges.inlineEnd;
}
function getBlockExtent(edges) {
	return edges.blockStart + edges.blockEnd;
}
function getPaddingOrigin(element) {
	const style = getComputedStyle(element);
	return {
		x: Number.parseFloat(style.paddingLeft) || 0,
		y: Number.parseFloat(style.paddingTop) || 0
	};
}
function defaultResolveChildrenSize(measurements) {
	if (measurements.length === 0) return {
		width: 0,
		height: 0
	};
	const width = Math.max(...measurements.map(({ offsetLeft, size }) => offsetLeft + size.width));
	const firstTop = measurements[0].offsetTop;
	return {
		width,
		height: measurements.some(({ offsetTop }) => offsetTop !== firstTop) ? Math.max(...measurements.map(({ offsetTop, size }) => offsetTop + size.height)) : measurements.reduce((total, { size }) => total + size.height, 0)
	};
}
function measureElementChildren(container, { children, includePadding = false, maxWidth = null, measure = (element, width) => measureElement(element, width === void 0 ? void 0 : { styles: { width: `${width}px` } }), resolveSize = defaultResolveChildrenSize } = {}) {
	const elements = [...children ?? Array.from(container.children).filter((child) => child instanceof HTMLElement)].filter((element) => !element.hidden);
	const padding = includePadding ? getElementPadding(container) : {
		inlineStart: 0,
		inlineEnd: 0,
		blockStart: 0,
		blockEnd: 0
	};
	const inlinePadding = getInlineExtent(padding);
	const blockPadding = getBlockExtent(padding);
	const paddingOrigin = includePadding ? getPaddingOrigin(container) : {
		x: 0,
		y: 0
	};
	if (elements.length === 0) return {
		width: inlinePadding,
		height: blockPadding
	};
	const collect = (width) => elements.map((element) => ({
		element,
		size: measure(element, width),
		offsetLeft: element.offsetLeft - paddingOrigin.x,
		offsetTop: element.offsetTop - paddingOrigin.y
	}));
	let measurements = collect();
	const naturalWidth = resolveSize(measurements).width + inlinePadding;
	const width = maxWidth === null ? naturalWidth : Math.min(naturalWidth, Math.max(0, maxWidth));
	if (width < naturalWidth) measurements = collect(Math.max(0, width - inlinePadding));
	return {
		width,
		height: resolveSize(measurements).height + blockPadding
	};
}
//#endregion
//#region node_modules/@videojs/utils/dist/i18n/direction.js
var RTL_SCRIPTS = new Set([
	"Adlm",
	"Arab",
	"Hebr",
	"Mand",
	"Mend",
	"Nkoo",
	"Rohg",
	"Samr",
	"Syrc",
	"Thaa",
	"Yezi"
]);
function getTextDirection(locale) {
	try {
		const script = new Intl.Locale(locale).maximize().script;
		return script && RTL_SCRIPTS.has(script) ? "rtl" : "ltr";
	} catch {
		return "ltr";
	}
}
//#endregion
//#region node_modules/@videojs/utils/dist/i18n.js
function isDefaultLocale(locale) {
	const tag = Array.isArray(locale) ? locale[0] : locale;
	if (!tag) return true;
	return tag === "en" || tag.startsWith(`en-`);
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/locale/effective-locale.js
function effectiveLocale(explicitLocale, ambientLang, fallback = "en") {
	if (!isUndefined(explicitLocale) && explicitLocale.trim() !== "") return explicitLocale;
	if (!isUndefined(ambientLang) && ambientLang.trim() !== "") return ambientLang;
	return fallback;
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/locale/find-nearest-lang.js
function getElementLang(node) {
	const fromAttribute = node.getAttribute("lang")?.trim();
	if (fromAttribute) return fromAttribute;
	if ("lang" in node && typeof node.lang === "string") {
		const fromProperty = node.lang.trim();
		if (fromProperty) return fromProperty;
	}
}
function findNearestLang(start) {
	return walkAncestors(start, getElementLang);
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/locale/merge-locale-overlays.js
async function mergeLocaleOverlays(locale, load, findKeys) {
	const chain = findKeys(locale);
	const layers = await Promise.all(chain.map((tag) => load(tag)));
	const loadedTags = [];
	const merged = {};
	for (let i = 0; i < chain.length; i++) {
		const layer = layers[i];
		if (layer && Object.keys(layer).length > 0) loadedTags.push(chain[i]);
	}
	for (let i = chain.length - 1; i >= 0; i--) {
		const layer = layers[i];
		if (layer) Object.assign(merged, layer);
	}
	return {
		merged,
		loadedTags
	};
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/locale/resolve-lang-attr.js
function resolveLangAttr(raw) {
	if (isUndefined(raw) || raw.trim() === "") return;
	return raw.trim();
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/locale/subscribe-ambient-lang.js
var subscribers = new Set();
var observer;
var queued = false;
var flush = () => {
	queued = false;
	for (const cb of subscribers) cb();
};
var schedule = () => {
	if (!queued) {
		queued = true;
		queueMicrotask(flush);
	}
};
function start() {
	if (observer || typeof document === "undefined") return;
	observer = new MutationObserver(schedule);
	observer.observe(document.documentElement, {
		subtree: true,
		attributes: true,
		attributeFilter: ["lang"],
		childList: true
	});
}
function stop() {
	if (subscribers.size || !observer) return;
	observer.disconnect();
	observer = void 0;
	queued = false;
}
function subscribeAmbientLang(onStoreChange) {
	if (typeof document === "undefined") return () => {};
	subscribers.add(onStoreChange);
	start();
	return () => {
		subscribers.delete(onStoreChange);
		stop();
	};
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/observe-elements.js
function observeResize(elements, callback) {
	if (typeof ResizeObserver === "undefined") return noop;
	const observer = new ResizeObserver(callback);
	const targets = Symbol.iterator in Object(elements) ? elements : [elements];
	for (const element of targets) observer.observe(element);
	return () => observer.disconnect();
}
function observeElements({ getElements, onChange, root, mutations }) {
	let stopObservingResize = noop;
	const observeCurrentElements = () => {
		stopObservingResize();
		stopObservingResize = observeResize(getElements(), onChange);
	};
	observeCurrentElements();
	let mutationObserver = null;
	if (root && mutations !== false && typeof MutationObserver !== "undefined") {
		mutationObserver = new MutationObserver(() => {
			observeCurrentElements();
			onChange();
		});
		mutationObserver.observe(root, mutations ?? { childList: true });
	}
	return () => {
		mutationObserver?.disconnect();
		stopObservingResize();
	};
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/platform.js
function isMacOS() {
	return typeof navigator !== "undefined" && /mac/i.test(navigator.userAgent);
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/popover.js
var ZERO_OFFSETS$1 = {
	sideOffset: 0,
	boundaryOffset: 0
};
var OPPOSITE_SIDE$1 = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
function getSideAvailable(triggerRect, boundaryRect, side, offsets) {
	const boundaryOffset = offsets.boundaryOffset ?? 0;
	switch (side) {
		case "top": return triggerRect.top - boundaryRect.top - boundaryOffset - offsets.sideOffset;
		case "bottom": return boundaryRect.bottom - triggerRect.bottom - boundaryOffset - offsets.sideOffset;
		case "left": return triggerRect.left - boundaryRect.left - boundaryOffset - offsets.sideOffset;
		case "right": return boundaryRect.right - triggerRect.right - boundaryOffset - offsets.sideOffset;
	}
}
function getPositionedSide(triggerRect, positionedRect, boundaryRect, opts, offsets = ZERO_OFFSETS$1) {
	const preferred = opts.side;
	const opposite = OPPOSITE_SIDE$1[preferred];
	const size = preferred === "top" || preferred === "bottom" ? positionedRect.height : positionedRect.width;
	const preferredSpace = getSideAvailable(triggerRect, boundaryRect, preferred, offsets);
	if (preferredSpace >= size) return preferred;
	return getSideAvailable(triggerRect, boundaryRect, opposite, offsets) > preferredSpace ? opposite : preferred;
}
function tryShowPopover(el) {
	try {
		el?.showPopover?.();
	} catch {}
}
function tryHidePopover(el) {
	try {
		el?.hidePopover?.();
	} catch {}
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/raf-throttle.js
function rafThrottle(fn) {
	let rafId = null;
	let latestArgs;
	const throttled = (...args) => {
		latestArgs = args;
		if (rafId !== null) return;
		rafId = requestAnimationFrame(() => {
			rafId = null;
			fn(...latestArgs);
		});
	};
	throttled.cancel = () => {
		if (rafId !== null) {
			cancelAnimationFrame(rafId);
			rafId = null;
		}
	};
	return throttled;
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/shadow-styles.js
function ensureGlobalStyle(id, css) {
	const doc = globalThis.document;
	if (!doc || doc.getElementById(id)) return;
	const style = doc.createElement("style");
	style.id = id;
	style.textContent = css;
	doc.head.appendChild(style);
}
function isConstructableStyleSheet(value) {
	return typeof globalThis.CSSStyleSheet !== "undefined" && value instanceof globalThis.CSSStyleSheet;
}
function getStyleText(style) {
	if (typeof style === "string") return style;
	return Array.from(style.cssRules).map((rule) => rule.cssText).join("\n");
}
function createShadowStyle(css) {
	if (typeof globalThis.CSSStyleSheet === "undefined") return css;
	const sheet = new globalThis.CSSStyleSheet();
	sheet.replaceSync(css);
	return sheet;
}
function applyShadowStyles(shadowRoot, styles) {
	if (styles.every(isConstructableStyleSheet) && "adoptedStyleSheets" in shadowRoot) {
		shadowRoot.adoptedStyleSheets = styles;
		return;
	}
	const doc = shadowRoot.ownerDocument;
	for (const styleText of styles.map(getStyleText)) {
		const style = doc.createElement("style");
		style.textContent = styleText;
		shadowRoot.appendChild(style);
	}
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/template.js
function createTemplate(html) {
	const doc = globalThis.document;
	if (!doc) return null;
	const template = doc.createElement("template");
	template.innerHTML = html;
	return template;
}
function getTemplateElement(container) {
	for (const child of container.children) if (child.localName === "template" && "content" in child) return child;
	return null;
}
function getTemplateRoot(template) {
	const root = template.content.firstElementChild;
	return root && !root.nextElementSibling ? root : null;
}
function cloneTemplateRoot(root, targetDocument = root.ownerDocument) {
	return targetDocument.importNode(root, true);
}
function renderTemplate(container, template) {
	container.appendChild(container.ownerDocument.importNode(template.content, true));
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/text-track.js
function isCaptionOrSubtitleTrack(track) {
	return track.kind === "captions" || track.kind === "subtitles";
}
function findTrackElement(media, track) {
	if (!(media instanceof HTMLElement)) return null;
	for (const el of media.querySelectorAll("track")) if (el.track === track) return el;
	return null;
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/time-ranges.js
function serializeTimeRanges(ranges) {
	const result = [];
	for (let i = 0; i < ranges.length; i++) result.push([ranges.start(i), ranges.end(i)]);
	return result;
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/tree.js
function containsComposed(root, element) {
	let current = element;
	while (current) {
		if (current === root || root.contains(current)) return true;
		const nodeRoot = current.getRootNode();
		current = isShadowRoot(nodeRoot) ? nodeRoot.host : current.parentNode;
	}
	return false;
}
//#endregion
//#region node_modules/@videojs/utils/dist/dom/webkit.js
function supportsWebKitAirPlay() {
	return "WebKitPlaybackTargetAvailabilityEvent" in globalThis;
}
function isWebKitAirPlayCapable(media) {
	return supportsWebKitAirPlay() && "webkitCurrentPlaybackTargetIsWireless" in media;
}
//#endregion
//#region node_modules/@videojs/media/dist/default/core/constants.js
var EMPTY_TIME_RANGES = Object.freeze({
	length: 0,
	start: () => 0,
	end: () => 0
});
var EMPTY_TEXT_TRACKS = Object.assign(new EventTarget(), {
	length: 0,
	*[Symbol.iterator]() {},
	getTrackById: () => null
});
var EMPTY_REMOTE = new EventTarget();
//#endregion
//#region node_modules/@videojs/media/dist/default/core/media-error.js
var MediaError = class MediaError extends Error {
	static MEDIA_ERR_ABORTED = 1;
	static MEDIA_ERR_NETWORK = 2;
	static MEDIA_ERR_DECODE = 3;
	static MEDIA_ERR_SRC_NOT_SUPPORTED = 4;
	static MEDIA_ERR_ENCRYPTED = 5;
	static MEDIA_ERR_CUSTOM = 100;
	static defaultMessages = {
		1: "You stopped media playback before it finished.",
		2: "This media could not be loaded due to a network or server issue.",
		3: "This media could not be played. It may be corrupted, or your browser may not support its format.",
		4: "This media could not be loaded. It may be unavailable, or your browser may not support its format.",
		5: "This media could not be played because it could not be decrypted."
	};
	name;
	code;
	context;
	fatal;
	data;
	constructor(message, code = MediaError.MEDIA_ERR_CUSTOM, fatal, context) {
		super(message);
		this.name = "MediaError";
		this.code = code;
		this.context = context;
		this.fatal = fatal ?? (code >= MediaError.MEDIA_ERR_NETWORK && code <= MediaError.MEDIA_ERR_ENCRYPTED);
		if (!this.message) this.message = MediaError.defaultMessages[this.code] ?? "";
	}
};
//#endregion
//#region node_modules/@videojs/media/dist/default/core/types.js
var MediaReadyState = {
	HAVE_NOTHING: 0,
	HAVE_METADATA: 1,
	HAVE_CURRENT_DATA: 2,
	HAVE_FUTURE_DATA: 3,
	HAVE_ENOUGH_DATA: 4
};
var MediaStreamTypes = {
	ON_DEMAND: "on-demand",
	LIVE: "live",
	UNKNOWN: "unknown"
};
//#endregion
//#region node_modules/@videojs/media/dist/default/core/predicate.js
function hasMetadata(media) {
	return media.readyState >= MediaReadyState.HAVE_METADATA;
}
function getTimeRangeEnd(media) {
	if (Number.isFinite(media.duration) && media.duration > 0) return media.duration;
	const end = media.seekable.at(-1)?.[1];
	if (end === void 0 || !Number.isFinite(end) || end <= 0) return 0;
	return end;
}
function hasTimeRange(media) {
	return getTimeRangeEnd(media) > 0;
}
function isMediaPauseCapable(value) {
	if (!isObject(value)) return false;
	const media = value;
	return !isUndefined(media.paused) && !isUndefined(media.ended) && isFunction(media.pause);
}
function isMediaSeekCapable(value) {
	if (!isObject(value)) return false;
	const media = value;
	return !isUndefined(media.currentTime) && !isUndefined(media.duration) && !isUndefined(media.seeking);
}
function isMediaSourceCapable(value) {
	if (!isObject(value)) return false;
	const media = value;
	return !isUndefined(media.src) && !isUndefined(media.currentSrc) && !isUndefined(media.readyState) && isFunction(media.load);
}
function isMediaVolumeCapable(value) {
	if (!isObject(value)) return false;
	const media = value;
	return !isUndefined(media.volume) && !isUndefined(media.muted);
}
function isMediaMutedCapable(value) {
	if (!isObject(value)) return false;
	return !isUndefined(value.muted);
}
function isMediaPlaybackRateCapable(value) {
	if (!isObject(value)) return false;
	return !isUndefined(value.playbackRate);
}
function isMediaPictureInPictureCapable(value) {
	if (!isObject(value)) return false;
	return isFunction(value.requestPictureInPicture);
}
function isMediaBufferCapable(value) {
	if (!isObject(value)) return false;
	const media = value;
	return !isUndefined(media.buffered) && media.buffered !== EMPTY_TIME_RANGES && !isUndefined(media.seekable) && media.seekable !== EMPTY_TIME_RANGES;
}
function isMediaErrorCapable(value) {
	if (!isObject(value)) return false;
	return !isUndefined(value.error);
}
function isMediaTextTrackCapable(value) {
	if (!isObject(value)) return false;
	const media = value;
	return !isUndefined(media.textTracks) && media.textTracks !== EMPTY_TEXT_TRACKS;
}
function isMediaVideoRenditionCapable(value) {
	if (!isObject(value)) return false;
	return !isUndefined(value.videoRenditions);
}
function isMediaAudioTrackCapable(value) {
	if (!isObject(value)) return false;
	return !isUndefined(value.audioTracks);
}
function isMediaVideoDimensionsCapable(value) {
	if (!isObject(value)) return false;
	const media = value;
	return !isUndefined(media.videoWidth) && !isUndefined(media.videoHeight);
}
function isMediaRemotePlaybackCapable(value) {
	if (!isObject(value)) return false;
	const media = value;
	return isObject(media.remote) && media.remote !== EMPTY_REMOTE;
}
function isMediaStreamTypeCapable(value) {
	if (!isObject(value)) return false;
	return !isUndefined(value.streamType);
}
function isMediaContentDataCapable(value) {
	if (!isObject(value)) return false;
	return !isUndefined(value.contentData);
}
function isMediaLiveCapable(value) {
	if (!isObject(value)) return false;
	const media = value;
	return !isUndefined(media.liveEdgeStart) && !isUndefined(media.targetLiveWindow);
}
function isQuerySelectorAllCapable(value) {
	return isObject(value) && "querySelectorAll" in value && isFunction(value.querySelectorAll);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/audio-track.js
function getTrackValue$1(track, index) {
	return track.id || String(index);
}
function toMediaTrack(track) {
	return {
		...track.id !== void 0 && { id: track.id },
		...track.kind !== void 0 && { kind: track.kind },
		label: track.label,
		language: track.language,
		enabled: track.enabled
	};
}
var audioTrackFeature = definePlayerFeature({
	name: "audioTrack",
	state: ({ target }) => ({
		audioTrackList: [],
		selectAudioTrack(value) {
			const { media } = target();
			if (!isMediaAudioTrackCapable(media)) return;
			const tracks = [...media.audioTracks];
			const track = tracks.find((candidate, index) => getTrackValue$1(candidate, index) === value);
			if (!track) return;
			for (const candidate of tracks) candidate.enabled = candidate === track;
		}
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		let audioTracks = null;
		let cleanup = null;
		const getAudioTracks = () => isMediaAudioTrackCapable(media) ? media.audioTracks : null;
		const sync = (list = getAudioTracks()) => {
			set({ audioTrackList: list ? [...list].map(toMediaTrack) : [] });
		};
		const bind = () => {
			const nextAudioTracks = getAudioTracks();
			if (nextAudioTracks === audioTracks) {
				sync(nextAudioTracks);
				return;
			}
			cleanup?.abort();
			cleanup = new AbortController();
			audioTracks = nextAudioTracks;
			if (audioTracks) {
				listen(audioTracks, "addtrack", () => sync(audioTracks), { signal: cleanup.signal });
				listen(audioTracks, "removetrack", () => sync(audioTracks), { signal: cleanup.signal });
				listen(audioTracks, "change", () => sync(audioTracks), { signal: cleanup.signal });
			}
			sync(audioTracks);
		};
		bind();
		listen(media, "loadstart", bind, { signal });
		signal.addEventListener("abort", () => cleanup?.abort(), { once: true });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/buffer.js
var bufferFeature = definePlayerFeature({
	name: "buffer",
	state: () => ({
		buffered: [],
		seekable: []
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		if (!isMediaBufferCapable(media)) return;
		const sync = () => set({
			buffered: serializeTimeRanges(media.buffered),
			seekable: serializeTimeRanges(media.seekable)
		});
		sync();
		listen(media, "loadedmetadata", sync, { signal });
		listen(media, "durationchange", sync, { signal });
		listen(media, "progress", sync, { signal });
		listen(media, "emptied", sync, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/interaction-lock.js
var locks = new WeakMap();
function lockInteractions(element) {
	locks.set(element, (locks.get(element) ?? 0) + 1);
	let released = false;
	return () => {
		if (released) return;
		released = true;
		const count = locks.get(element) ?? 0;
		if (count <= 1) locks.delete(element);
		else locks.set(element, count - 1);
	};
}
function isInteractionLocked(element) {
	return (locks.get(element) ?? 0) > 0;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/gesture/region.js
function resolveRegion(clientX, containerRect, activeRegions) {
	if (activeRegions.size === 0) return null;
	const relativeX = clientX - containerRect.left;
	const width = containerRect.width;
	if (width === 0) return null;
	const ratio = relativeX / width;
	if (activeRegions.size === 2 && activeRegions.has("left") && activeRegions.has("right")) return ratio < .5 ? "left" : "right";
	if (activeRegions.size === 3) {
		if (ratio < 1 / 3) return "left";
		if (ratio < 2 / 3) return "center";
		return "right";
	}
	if (activeRegions.has("left") && ratio < .5) return "left";
	if (activeRegions.has("right") && ratio >= .5) return "right";
	if (activeRegions.has("center")) {
		if (activeRegions.size === 1) return "center";
		if (ratio >= 1 / 3 && ratio < 2 / 3) return "center";
	}
	return null;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/gesture/coordinator.js
var TAP_THRESHOLD$1 = 250;
var GestureCoordinator = class {
	#target;
	#bindings = [];
	#recognizers = new Set();
	#disconnect = null;
	#subscribers = new Set();
	constructor(target) {
		this.#target = target;
	}
	get bindings() {
		return this.#bindings;
	}
	subscribe(callback) {
		this.#subscribers.add(callback);
		return () => this.#subscribers.delete(callback);
	}
	claimsTap(event, action) {
		if (isInteractionLocked(this.#target)) return true;
		if (isInteractiveTarget(event)) return false;
		return this.#bindings.some((b) => b.type === "tap" && b.action === action && (!b.pointer || b.pointer === event.pointerType));
	}
	add(binding) {
		const value = getGestureActionValue(binding.action ?? "", binding.region, binding.value);
		const wrapped = {
			...binding,
			value,
			onActivate: (event) => {
				if (this.#subscribers.size > 0) {
					const activateEvent = {
						type: binding.type,
						source: "gesture",
						action: binding.action,
						value,
						region: binding.region,
						pointer: binding.pointer,
						event
					};
					for (const cb of this.#subscribers) try {
						cb(activateEvent);
					} catch (error) {}
				}
				binding.onActivate(event);
			}
		};
		this.#bindings.push(wrapped);
		this.#recognizers.add(wrapped.recognizer);
		this.#connect();
		let removed = false;
		return () => {
			if (removed) return;
			removed = true;
			const idx = this.#bindings.indexOf(wrapped);
			if (idx !== -1) this.#bindings.splice(idx, 1);
			this.#maybeDisconnect();
		};
	}
	#connect() {
		if (this.#disconnect) return;
		this.#disconnect = new AbortController();
		const { signal } = this.#disconnect;
		let pointerDownTime = 0;
		listen(this.#target, "pointerdown", (event) => {
			if (isInteractionLocked(this.#target)) {
				pointerDownTime = 0;
				return;
			}
			if (event.button !== 0) return;
			pointerDownTime = Date.now();
		}, { signal });
		listen(this.#target, "pointerup", (event) => {
			if (isInteractionLocked(this.#target)) {
				pointerDownTime = 0;
				return;
			}
			if (event.button !== 0) return;
			if (Date.now() - pointerDownTime > TAP_THRESHOLD$1) return;
			if (isInteractiveTarget(event)) return;
			const pointerType = event.pointerType;
			const clientX = event.clientX;
			const target = this.#target;
			const bindings = this.#bindings;
			const matches = { resolve: (type) => matchBindings(bindings, type, pointerType, clientX, target) };
			for (const recognizer of this.#recognizers) recognizer.handleUp(matches, event);
		}, { signal });
	}
	#maybeDisconnect() {
		if (this.#bindings.length > 0) return;
		for (const recognizer of this.#recognizers) recognizer.reset();
		this.#recognizers.clear();
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
};
var coordinators$1 = new WeakMap();
function findGestureCoordinator(target) {
	return coordinators$1.get(target);
}
function getGestureCoordinator(target) {
	let coordinator = coordinators$1.get(target);
	if (!coordinator) {
		coordinator = new GestureCoordinator(target);
		coordinators$1.set(target, coordinator);
	}
	return coordinator;
}
function matchBindings(bindings, type, pointerType, clientX, target) {
	const rect = target.getBoundingClientRect();
	const activeRegions = getActiveRegions(bindings, type, pointerType);
	const region = activeRegions.size > 0 ? resolveRegion(clientX, rect, activeRegions) : null;
	const matches = [];
	for (const binding of bindings) {
		if (binding.disabled) continue;
		if (binding.type !== type) continue;
		if (binding.pointer && binding.pointer !== pointerType) continue;
		if (binding.region) {
			if (binding.region !== region) continue;
		} else if (region !== null) continue;
		matches.push(binding);
	}
	return matches;
}
function getActiveRegions(bindings, type, pointerType) {
	const regions = new Set();
	for (const binding of bindings) {
		if (binding.disabled) continue;
		if (binding.type !== type) continue;
		if (binding.pointer && binding.pointer !== pointerType) continue;
		if (binding.region) regions.add(binding.region);
	}
	return regions;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/presentation/remote-playback.js
function resolveRemote(media) {
	const target = media;
	if (isObject(target.remote) && "state" in target.remote && "prompt" in target.remote) return target.remote;
}
function isRemotePlaybackConnected(media) {
	return resolveRemote(media)?.state === "connected";
}
function isRemotePlaybackConnecting(media) {
	return resolveRemote(media)?.state === "connecting";
}
async function requestRemotePlayback(media) {
	const remote = resolveRemote(media);
	if (!remote) throw new DOMException("Remote playback not supported", "NotSupportedError");
	return remote.prompt();
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/controls.js
var IDLE_DELAY = 2e3;
var TAP_THRESHOLD = 250;
var TOUCH_SETTLE_DELAY = 500;
var controlsActionsByRequest = new WeakMap();
var controlsFeature = definePlayerFeature({
	name: "controls",
	state: ({ get, set }) => {
		const fallbackRequestControlsLock = () => {
			set({ controlsVisible: true });
			return () => {};
		};
		const fallbackToggleControls = () => {
			const next = !get().userActive;
			set({
				userActive: next,
				controlsVisible: next
			});
			return next;
		};
		const actions = createControlsActions(fallbackRequestControlsLock, fallbackToggleControls);
		controlsActionsByRequest.set(actions.requestControlsLock, actions);
		return {
			userActive: true,
			controlsVisible: true,
			requestControlsLock: actions.requestControlsLock,
			toggleControls: actions.toggleControls
		};
	},
	attach({ target, signal, get, set }) {
		const { media, container } = target;
		if (!isMediaPauseCapable(media) || isNull(container)) return;
		let idleTimer;
		let controlsLockCount = 0;
		const computeVisible = (userActive) => {
			return controlsLockCount > 0 || userActive || media.paused || isRemotePlaybackConnected(media) || isRemotePlaybackConnecting(media);
		};
		function clearIdle() {
			clearTimeout(idleTimer);
			idleTimer = void 0;
		}
		function scheduleIdle() {
			clearIdle();
			if (controlsLockCount > 0) return;
			idleTimer = setTimeout(setInactive, IDLE_DELAY);
		}
		function setActive() {
			if (!get().userActive) set({
				userActive: true,
				controlsVisible: true
			});
			scheduleIdle();
		}
		function setInactive() {
			clearIdle();
			set({
				userActive: false,
				controlsVisible: computeVisible(false)
			});
		}
		function requestControlsLock() {
			controlsLockCount++;
			clearIdle();
			if (!get().controlsVisible) set({ controlsVisible: true });
			let released = false;
			return () => {
				if (released || signal.aborted) return;
				released = true;
				controlsLockCount--;
				if (controlsLockCount === 0) setActive();
			};
		}
		function toggleControls() {
			if (get().controlsVisible) setInactive();
			else setActive();
			return get().controlsVisible;
		}
		const actions = controlsActionsByRequest.get(get().requestControlsLock);
		actions.setDelegates(requestControlsLock, toggleControls);
		let pointerDownTime = 0;
		let lastTouchAt = 0;
		const isRecentTouch = () => lastTouchAt > 0 && Date.now() - lastTouchAt < TOUCH_SETTLE_DELAY;
		function onPointerDown(event) {
			pointerDownTime = Date.now();
			if (event.pointerType === "touch") lastTouchAt = pointerDownTime;
		}
		function onPointerUp(event) {
			if (event.pointerType === "touch") lastTouchAt = Date.now();
			if (event.pointerType === "touch" && Date.now() - pointerDownTime < TAP_THRESHOLD) {
				if (findGestureCoordinator(container)?.claimsTap(event, "toggleControls")) return;
				const isMediaOrContainer = [media, container].includes(event.target);
				if (get().controlsVisible && isMediaOrContainer) setInactive();
				else setActive();
			} else setActive();
		}
		const onPlaybackChange = () => {
			const { userActive } = get();
			set({ controlsVisible: computeVisible(userActive) });
			if (!media.paused && userActive) scheduleIdle();
		};
		function onPointerMove(event) {
			if (event.pointerType === "touch") {
				if (get().userActive) scheduleIdle();
				return;
			}
			setActive();
		}
		listen(container, "pointermove", onPointerMove, { signal });
		listen(container, "pointerdown", onPointerDown, { signal });
		listen(container, "pointerup", onPointerUp, { signal });
		listen(container, "keydown", setActive, { signal });
		listen(container, "keyup", setActive, { signal });
		listen(container, "focusin", () => {
			if (isRecentTouch()) return;
			setActive();
		}, { signal });
		listen(container, "mouseleave", () => {
			if (isRecentTouch()) return;
			setInactive();
		}, { signal });
		listen(media, "play", onPlaybackChange, { signal });
		listen(media, "pause", onPlaybackChange, { signal });
		listen(media, "ended", onPlaybackChange, { signal });
		if (isMediaRemotePlaybackCapable(media)) {
			const onCastChange = () => {
				const { userActive } = get();
				set({ controlsVisible: computeVisible(userActive) });
			};
			listen(media.remote, "connect", onCastChange, { signal });
			listen(media.remote, "connecting", onCastChange, { signal });
			listen(media.remote, "disconnect", onCastChange, { signal });
		}
		signal.addEventListener("abort", () => {
			actions.reset();
			controlsLockCount = 0;
			clearIdle();
		}, { once: true });
		scheduleIdle();
	}
});
function createControlsActions(fallbackRequestControlsLock, fallbackToggleControls) {
	let requestControlsLockDelegate = fallbackRequestControlsLock;
	let toggleControlsDelegate = fallbackToggleControls;
	const locks = new Set();
	const requestControlsLock = () => {
		const lock = { release: requestControlsLockDelegate() };
		let released = false;
		locks.add(lock);
		return () => {
			if (released) return;
			released = true;
			locks.delete(lock);
			lock.release();
		};
	};
	const toggleControls = () => toggleControlsDelegate();
	const actions = {
		requestControlsLock,
		toggleControls,
		setDelegates(nextRequestControlsLock, nextToggleControls) {
			if (nextRequestControlsLock !== requestControlsLockDelegate) {
				requestControlsLockDelegate = nextRequestControlsLock;
				for (const lock of locks) {
					lock.release();
					lock.release = nextRequestControlsLock();
				}
			}
			toggleControlsDelegate = nextToggleControls;
		},
		reset() {
			actions.setDelegates(fallbackRequestControlsLock, fallbackToggleControls);
		}
	};
	return actions;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/error.js
var errorFeature = definePlayerFeature({
	name: "error",
	state: ({ set }) => ({
		error: null,
		dismissError() {
			set({ error: null });
		}
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		if (!isMediaErrorCapable(media)) return;
		const syncError = () => set({ error: media.error });
		listen(media, "error", syncError, { signal });
		listen(media, "emptied", () => set({ error: null }), { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/presentation/fullscreen.js
function isFullscreenEnabled() {
	const doc = document;
	if (doc.fullscreenEnabled || doc.webkitFullscreenEnabled) return true;
	return isFunction(document.createElement("video").webkitSetPresentationMode);
}
function getFullscreenElement() {
	const doc = document;
	return doc.fullscreenElement ?? doc.webkitFullscreenElement ?? null;
}
function matchesFullscreen(element) {
	if (!(element instanceof Element)) return false;
	try {
		return element.matches(":fullscreen");
	} catch {
		return false;
	}
}
function isFullscreen(container, media) {
	if (media.webkitPresentationMode === "fullscreen") return true;
	const fullscreenElement = getFullscreenElement();
	if (fullscreenElement && (fullscreenElement === container || fullscreenElement === media)) return true;
	if (matchesFullscreen(container) || matchesFullscreen(media)) return true;
	return media.isFullscreen ?? false;
}
async function requestFullscreen(container, media) {
	const doc = document;
	if (container && (doc.fullscreenEnabled || doc.webkitFullscreenEnabled)) {
		const el = container;
		if (isFunction(el.requestFullscreen)) return el.requestFullscreen();
		if (isFunction(el.webkitRequestFullscreen)) return el.webkitRequestFullscreen();
	}
	const webkitVideo = media;
	if (isFunction(webkitVideo.webkitSetPresentationMode)) {
		webkitVideo.webkitSetPresentationMode("fullscreen");
		return;
	}
	const video = media;
	if (isFunction(video.requestFullscreen)) return video.requestFullscreen();
}
async function exitFullscreen(media) {
	const doc = document;
	const webkitVideo = media;
	if (webkitVideo.webkitPresentationMode === "fullscreen" && isFunction(webkitVideo.webkitSetPresentationMode)) {
		webkitVideo.webkitSetPresentationMode("inline");
		return;
	}
	if (isFunction(doc.exitFullscreen)) return doc.exitFullscreen();
	if (isFunction(doc.webkitExitFullscreen)) return doc.webkitExitFullscreen();
	const video = media;
	if (isFunction(video.exitFullscreen)) return video.exitFullscreen();
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/presentation/pip.js
function isPictureInPictureEnabled() {
	if (document.pictureInPictureEnabled) {
		const isSafari = /.*Version\/.*Safari\/.*/.test(navigator.userAgent);
		const isPWA = typeof matchMedia === "function" && matchMedia("(display-mode: standalone)").matches;
		return !isSafari || !isPWA;
	}
	return isFunction(document.createElement("video").webkitSetPresentationMode);
}
function isPictureInPictureCapable(media) {
	if (isFunction(media.webkitSetPresentationMode)) return true;
	return isMediaPictureInPictureCapable(media);
}
function isPictureInPicture(media) {
	if (media.webkitPresentationMode === "picture-in-picture") return true;
	if (document.pictureInPictureElement === media) return true;
	return media.isPictureInPicture ?? false;
}
async function requestPictureInPicture(media) {
	const webkitVideo = media;
	if (isFunction(webkitVideo.webkitSetPresentationMode)) {
		webkitVideo.webkitSetPresentationMode("picture-in-picture");
		return;
	}
	const video = media;
	if (isFunction(video.requestPictureInPicture)) return video.requestPictureInPicture();
}
async function exitPictureInPicture(media) {
	const webkitVideo = media;
	if (webkitVideo.webkitPresentationMode === "picture-in-picture" && isFunction(webkitVideo.webkitSetPresentationMode)) {
		webkitVideo.webkitSetPresentationMode("inline");
		return;
	}
	if (isFunction(document.exitPictureInPicture)) return document.exitPictureInPicture();
	const video = media;
	if (isFunction(video.exitPictureInPicture)) return video.exitPictureInPicture();
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/fullscreen.js
var fullscreenFeature = definePlayerFeature({
	name: "fullscreen",
	state: ({ target }) => ({
		fullscreen: false,
		fullscreenAvailability: "unavailable",
		async requestFullscreen() {
			const { media, container } = target();
			if (isPictureInPicture(media)) await exitPictureInPicture(media);
			return requestFullscreen(container, media);
		},
		async exitFullscreen() {
			const { media } = target();
			return exitFullscreen(media);
		},
		async toggleFullscreen() {
			const { media, container } = target();
			if (isFullscreen(container, media)) return exitFullscreen(media);
			if (isPictureInPicture(media)) await exitPictureInPicture(media);
			return requestFullscreen(container, media);
		}
	}),
	attach({ target, signal, set }) {
		const { media, container } = target;
		set({ fullscreenAvailability: isFullscreenEnabled() ? "available" : "unsupported" });
		const sync = () => set({ fullscreen: isFullscreen(container, media) });
		sync();
		listen(document, "fullscreenchange", sync, { signal });
		listen(document, "webkitfullscreenchange", sync, { signal });
		if ("webkitPresentationMode" in media) listen(media, "webkitpresentationmodechanged", sync, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/live.js
var liveFeature = definePlayerFeature({
	name: "live",
	state: () => ({
		liveEdgeStart: NaN,
		targetLiveWindow: NaN
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		if (!isMediaLiveCapable(media)) return;
		const sync = () => set({
			liveEdgeStart: media.liveEdgeStart,
			targetLiveWindow: media.targetLiveWindow
		});
		sync();
		listen(media, "targetlivewindowchange", sync, { signal });
		listen(media, "streamtypechange", sync, { signal });
		listen(media, "loadedmetadata", sync, { signal });
		listen(media, "canplay", sync, { signal });
		listen(media, "progress", sync, { signal });
		listen(media, "durationchange", sync, { signal });
		listen(media, "timeupdate", sync, { signal });
		listen(media, "emptied", sync, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/metadata.js
var MEDIA_TITLE = Symbol("@videojs/media-title");
var USER_TITLE = Symbol("@videojs/user-title");
var SET_USER_TITLE = Symbol("@videojs/set-user-title");
var DEFAULT_TITLE = "";
var MEDIA_POSTER = Symbol("@videojs/media-poster");
var USER_POSTER = Symbol("@videojs/user-poster");
var SET_USER_POSTER = Symbol("@videojs/set-user-poster");
var DEFAULT_POSTER = "";
var metadataFeature = definePlayerFeature({
	name: "metadata",
	config: {
		title: {
			action: SET_USER_TITLE,
			state: USER_TITLE,
			html: { attribute: "content-title" }
		},
		poster: {
			action: SET_USER_POSTER,
			state: USER_POSTER
		}
	},
	state: ({ set }) => ({
		[MEDIA_TITLE]: void 0,
		[USER_TITLE]: void 0,
		[SET_USER_TITLE]: (value) => set({ [USER_TITLE]: value }),
		[MEDIA_POSTER]: void 0,
		[USER_POSTER]: void 0,
		[SET_USER_POSTER]: (value) => set({ [USER_POSTER]: value })
	}),
	derived: {
		title: ({ get }) => get()[USER_TITLE] ?? get()[MEDIA_TITLE] ?? DEFAULT_TITLE,
		poster: ({ get }) => get()[USER_POSTER] ?? get()[MEDIA_POSTER] ?? DEFAULT_POSTER
	},
	attach({ target, signal, set }) {
		const { media } = target;
		if (!isMediaContentDataCapable(media)) return;
		const sync = () => set({
			[MEDIA_TITLE]: media.contentData?.title,
			[MEDIA_POSTER]: media.contentData?.poster
		});
		sync();
		listen(media, "contentdatachange", sync, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/pip.js
var pipFeature = definePlayerFeature({
	name: "pip",
	state: ({ target }) => ({
		pip: false,
		pipAvailability: "unavailable",
		async requestPictureInPicture() {
			const { media, container } = target();
			if (!isMediaSourceCapable(media) || !hasMetadata(media)) return;
			if (isFullscreen(container, media)) await exitFullscreen(media);
			return requestPictureInPicture(media);
		},
		async exitPictureInPicture() {
			const { media } = target();
			return exitPictureInPicture(media);
		},
		async togglePictureInPicture() {
			const { media, container } = target();
			if (isPictureInPicture(media)) return exitPictureInPicture(media);
			if (!isMediaSourceCapable(media) || !hasMetadata(media)) return;
			if (isFullscreen(container, media)) await exitFullscreen(media);
			return requestPictureInPicture(media);
		}
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		const supported = isPictureInPictureEnabled() && isPictureInPictureCapable(media);
		const sync = () => set({
			pip: isPictureInPicture(media),
			pipAvailability: supported ? isMediaSourceCapable(media) && hasMetadata(media) ? "available" : "unavailable" : "unsupported"
		});
		sync();
		listen(media, "enterpictureinpicture", sync, { signal });
		listen(media, "leavepictureinpicture", sync, { signal });
		listen(media, "loadstart", sync, { signal });
		listen(media, "loadedmetadata", sync, { signal });
		listen(media, "emptied", sync, { signal });
		if ("webkitPresentationMode" in media) listen(media, "webkitpresentationmodechanged", sync, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/playback.js
var playbackFeature = definePlayerFeature({
	name: "playback",
	state: ({ target }) => ({
		paused: true,
		ended: false,
		started: false,
		waiting: false,
		play() {
			return target().media.play();
		},
		pause() {
			const { media } = target();
			if (isMediaPauseCapable(media)) media.pause();
		},
		togglePaused() {
			const media = target().media;
			if (!isMediaPauseCapable(media)) return false;
			if (media.paused) {
				media.play();
				return true;
			}
			media.pause();
			return false;
		}
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		if (!isMediaPauseCapable(media) || !isMediaSeekCapable(media) || !isMediaSourceCapable(media)) return;
		let starvedAt = null;
		const sync = () => {
			const starved = media.readyState < HTMLMediaElement.HAVE_FUTURE_DATA && !media.paused;
			if (!starved) starvedAt = null;
			else starvedAt ??= media.currentTime;
			set({
				paused: media.paused,
				ended: media.ended,
				started: !media.paused || media.currentTime > 0,
				waiting: starved && starvedAt === media.currentTime
			});
		};
		const starve = () => {
			starvedAt = media.currentTime;
			sync();
		};
		sync();
		listen(media, "emptied", starve, { signal });
		listen(media, "play", starve, { signal });
		listen(media, "pause", sync, { signal });
		listen(media, "ended", sync, { signal });
		listen(media, "playing", sync, { signal });
		listen(media, "waiting", starve, { signal });
		listen(media, "seeking", starve, { signal });
		listen(media, "seeked", sync, { signal });
		listen(media, "canplay", sync, { signal });
		listen(media, "timeupdate", sync, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/playback-rate.js
var DEFAULT_RATES = [
	.2,
	.5,
	.7,
	1,
	1.2,
	1.5,
	1.7,
	2
];
var playbackRateFeature = definePlayerFeature({
	name: "playbackRate",
	state: ({ target }) => ({
		playbackRates: DEFAULT_RATES,
		playbackRate: 1,
		setPlaybackRate(rate) {
			const { media } = target();
			if (isMediaPlaybackRateCapable(media)) media.playbackRate = rate;
		}
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		if (!isMediaPlaybackRateCapable(media)) return;
		const sync = () => set({ playbackRate: media.playbackRate });
		sync();
		listen(media, "ratechange", sync, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/quality.js
var QUALITY_AUTO_VALUE$1 = "auto";
function getRenditionValue$1(rendition, index) {
	return rendition.id || String(index);
}
function toMediaRendition(rendition) {
	return {
		...rendition.id !== void 0 && { id: rendition.id },
		...rendition.width !== void 0 && { width: rendition.width },
		...rendition.height !== void 0 && { height: rendition.height },
		...rendition.bitrate !== void 0 && { bitrate: rendition.bitrate },
		...rendition.frameRate !== void 0 && { frameRate: rendition.frameRate },
		...rendition.codec !== void 0 && { codec: rendition.codec },
		selected: rendition.selected
	};
}
function getSize(rendition) {
	if (rendition.width && rendition.height) return Math.min(rendition.width, rendition.height);
	return rendition.height ?? rendition.width;
}
var qualityFeature = definePlayerFeature({
	name: "quality",
	state: ({ target }) => ({
		videoRenditionList: [],
		activeVideoRendition: null,
		selectVideoRendition(value) {
			const { media } = target();
			if (!isMediaVideoRenditionCapable(media)) return;
			if (value === QUALITY_AUTO_VALUE$1) {
				media.videoRenditions.selectedIndex = -1;
				return;
			}
			const index = [...media.videoRenditions].findIndex((rendition, renditionIndex) => getRenditionValue$1(rendition, renditionIndex) === value);
			if (index !== -1) media.videoRenditions.selectedIndex = index;
		}
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		let videoRenditions = null;
		let cleanup = null;
		const getVideoRenditions = () => isMediaVideoRenditionCapable(media) ? media.videoRenditions : null;
		const getActiveRendition = (list) => {
			if (!list) return null;
			const renditions = [...list];
			const active = renditions.find((rendition) => rendition.active);
			if (active) return active;
			if (!isMediaVideoDimensionsCapable(media) || !media.videoWidth && !media.videoHeight) return null;
			const size = getSize({
				width: media.videoWidth || void 0,
				height: media.videoHeight || void 0
			});
			const matches = renditions.filter((rendition) => getSize(rendition) === size);
			return matches.length === 1 ? matches[0] : null;
		};
		const sync = (list = getVideoRenditions()) => {
			const active = getActiveRendition(list);
			set({
				videoRenditionList: list ? [...list].map(toMediaRendition) : [],
				activeVideoRendition: active ? toMediaRendition(active) : null
			});
		};
		const bind = () => {
			const nextVideoRenditions = getVideoRenditions();
			if (nextVideoRenditions === videoRenditions) {
				sync(nextVideoRenditions);
				return;
			}
			cleanup?.abort();
			cleanup = new AbortController();
			videoRenditions = nextVideoRenditions;
			if (videoRenditions) {
				listen(videoRenditions, "addrendition", () => sync(videoRenditions), { signal: cleanup.signal });
				listen(videoRenditions, "removerendition", () => sync(videoRenditions), { signal: cleanup.signal });
				listen(videoRenditions, "change", () => sync(videoRenditions), { signal: cleanup.signal });
				listen(videoRenditions, "activechange", () => sync(videoRenditions), { signal: cleanup.signal });
			}
			sync(videoRenditions);
		};
		bind();
		listen(media, "loadstart", bind, { signal });
		listen(media, "resize", () => sync(videoRenditions), { signal });
		signal.addEventListener("abort", () => cleanup?.abort(), { once: true });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/remote-playback.js
var remotePlaybackFeature = definePlayerFeature({
	name: "remotePlayback",
	state: ({ target }) => ({
		remotePlaybackState: "disconnected",
		remotePlaybackAvailability: "unsupported",
		async toggleRemotePlayback() {
			const { media, container } = target();
			if (isRemotePlaybackConnected(media)) return requestRemotePlayback(media);
			if (isFullscreen(container, media)) await exitFullscreen(media);
			return await requestRemotePlayback(media);
		}
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		if (!isMediaRemotePlaybackCapable(media)) return;
		if (isWebKitAirPlayCapable(media)) {
			const syncConnection = () => {
				set({ remotePlaybackState: media.webkitCurrentPlaybackTargetIsWireless ? "connected" : "disconnected" });
			};
			const syncAvailability = (event) => {
				const { availability } = event;
				set({ remotePlaybackAvailability: availability === "available" ? "available" : "unavailable" });
			};
			listen(media, "webkitplaybacktargetavailabilitychanged", syncAvailability, { signal });
			listen(media, "webkitcurrentplaybacktargetiswirelesschanged", syncConnection, { signal });
			syncConnection();
			return;
		}
		const syncState = () => set({ remotePlaybackState: media.remote.state });
		syncState();
		listen(media.remote, "connect", syncState, { signal });
		listen(media.remote, "connecting", syncState, { signal });
		listen(media.remote, "disconnect", syncState, { signal });
		media.remote.watchAvailability((available) => {
			set({ remotePlaybackAvailability: available ? "available" : "unavailable" });
		}).catch(() => {
			set({ remotePlaybackAvailability: "unsupported" });
		});
		signal.addEventListener("abort", () => {
			media.remote?.cancelWatchAvailability?.().catch(() => {});
		});
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/source.js
var sourceFeature = definePlayerFeature({
	name: "source",
	state: ({ target, signals }) => ({
		source: null,
		canPlay: false,
		loadSource(src) {
			signals.clear();
			const { media } = target();
			if (!isMediaSourceCapable(media)) return src;
			media.src = src;
			media.load();
			return src;
		}
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		if (!isMediaSourceCapable(media)) return;
		const sync = () => set({
			source: media.currentSrc || media.src || null,
			canPlay: media.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA
		});
		sync();
		listen(media, "canplay", sync, { signal });
		listen(media, "canplaythrough", sync, { signal });
		listen(media, "loadstart", sync, { signal });
		listen(media, "emptied", sync, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/stream-type.js
var streamTypeFeature = definePlayerFeature({
	name: "streamType",
	state: () => ({ streamType: MediaStreamTypes.UNKNOWN }),
	attach({ target, signal, set }) {
		const { media } = target;
		if (isMediaStreamTypeCapable(media)) {
			const sync = () => set({ streamType: media.streamType });
			sync();
			listen(media, "streamtypechange", sync, { signal });
			return;
		}
		if (!isMediaSeekCapable(media)) return;
		const detect = () => {
			const { duration } = media;
			if (duration === Number.POSITIVE_INFINITY) return MediaStreamTypes.LIVE;
			if (Number.isFinite(duration) && duration > 0) return MediaStreamTypes.ON_DEMAND;
			return MediaStreamTypes.UNKNOWN;
		};
		const sync = () => set({ streamType: detect() });
		sync();
		listen(media, "durationchange", sync, { signal });
		listen(media, "loadedmetadata", sync, { signal });
		listen(media, "emptied", sync, { signal });
		if (isMediaBufferCapable(media)) listen(media, "progress", sync, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/core/i18n/utils/flatten.js
function flattenTranslations(locale, options = {}) {
	return flatten(locale, options);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/i18n/registry.js
var I18N_REGISTRY_KEY = Symbol.for("@videojs/i18n-registry");
function getRegistry() {
	const host = globalThis;
	const existing = host[I18N_REGISTRY_KEY];
	if (existing) return existing;
	const registry = {
		layers: new Map(),
		subscribers: new Set()
	};
	host[I18N_REGISTRY_KEY] = registry;
	return registry;
}
function notify() {
	for (const cb of getRegistry().subscribers) cb();
}
function normalizeLocaleTag(tag) {
	return tag.trim().replaceAll("_", "-").toLowerCase();
}
function stripUnicodeExtensions(tag) {
	const xIdx = tag.indexOf("-x-");
	const uIdx = (xIdx === -1 ? tag : tag.slice(0, xIdx)).indexOf("-u-");
	if (uIdx === -1) return tag;
	return tag.slice(0, uIdx) + (xIdx === -1 ? "" : tag.slice(xIdx));
}
function chineseFallback(segments) {
	if (segments[0] !== "zh") return;
	const script = segments.find((segment) => segment === "hant" || segment === "hans");
	return script === "hant" ? "zh-tw" : script === "hans" ? "zh-cn" : void 0;
}
function getCanonicalLocaleKey(locale) {
	return stripUnicodeExtensions(normalizeLocaleTag(locale));
}
function findLocaleKeys(locale) {
	const base = getCanonicalLocaleKey(locale);
	if (!base) return ["en"];
	const segments = base.split("-").filter(Boolean);
	const chain = [];
	for (let len = segments.length; len >= 1; len--) chain.push(segments.slice(0, len).join("-"));
	const zhFallback = chineseFallback(segments);
	const zhIndex = chain.indexOf("zh");
	if (zhFallback && zhIndex !== -1) chain.splice(zhIndex, 0, zhFallback);
	const out = [];
	const seen = new Set();
	for (const tag of chain) if (!seen.has(tag)) {
		seen.add(tag);
		out.push(tag);
	}
	if (!seen.has("en")) out.push("en");
	return out;
}
function mergeI18nTranslations(chain) {
	const { layers } = getRegistry();
	const merged = {};
	for (let i = chain.length - 1; i >= 0; i--) {
		const tag = chain[i];
		const layer = layers.get(tag);
		if (layer) Object.assign(merged, layer);
	}
	return merged;
}
function registerI18n(locale, translations) {
	const { layers } = getRegistry();
	const tag = getCanonicalLocaleKey(locale);
	const existing = layers.get(tag) ?? {};
	layers.set(tag, {
		...existing,
		...flattenTranslations(translations)
	});
	notify();
}
function getI18nTranslations(locale) {
	return mergeI18nTranslations(findLocaleKeys(locale));
}
function onI18nRegistryChange(callback) {
	const { subscribers } = getRegistry();
	subscribers.add(callback);
	return () => {
		subscribers.delete(callback);
	};
}
function hasRegisteredLocale(locale) {
	return getRegistry().layers.has(getCanonicalLocaleKey(locale));
}
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/en.js
var en_default = {
	buttons: {
		play: "Play",
		pause: "Pause",
		replay: "Replay",
		mute: "Mute",
		unmute: "Unmute"
	},
	seek: {
		forward: "Seek forward {seconds} seconds",
		backward: "Seek backward {seconds} seconds"
	},
	fullscreen: {
		enter: "Enter fullscreen",
		exit: "Exit fullscreen"
	},
	captions: {
		enable: "Enable captions",
		disable: "Disable captions"
	},
	pip: {
		enter: "Enter picture-in-picture",
		exit: "Exit picture-in-picture"
	},
	live: {
		playing: "Playing live",
		seekToEdge: "Seek to live edge",
		badge: "Live"
	},
	cast: {
		start: "Start casting",
		stop: "Stop casting",
		connecting: "Connecting"
	},
	airplay: {
		start: "Start AirPlay",
		stop: "Stop AirPlay"
	},
	slider: { seek: "Seek" },
	time: {
		current: "Current time",
		duration: "Duration",
		remaining: "Remaining",
		elapsedSuffix: "{duration} elapsed",
		durationSuffix: "{duration} duration",
		remainingSuffix: "{duration} remaining",
		showElapsed: "Show elapsed time, {duration}.",
		showDuration: "Show duration, {duration}.",
		showRemaining: "Show remaining time, {duration}.",
		toggleElapsed: "Toggle between elapsed and remaining time.",
		toggleDuration: "Toggle between duration and remaining time.",
		position: "{current} of {duration}",
		unknown: "Media not loaded, unknown time."
	},
	playback: { rate: "Playback rate {rate}" },
	volume: {
		mutedValue: "{percent}, muted",
		muted: "Muted",
		label: "Volume",
		value: "Volume {value}"
	},
	status: {
		captionsOn: "Captions on",
		captionsOff: "Captions off",
		paused: "Paused",
		playing: "Playing",
		fullscreen: "Fullscreen",
		pip: "Picture in picture",
		exitPip: "Exit picture in picture",
		seekedTo: "Seeked to {time}"
	},
	container: { label: "Media player" },
	errors: {
		aborted: "You stopped media playback before it finished.",
		network: "This media could not be loaded due to a network or server issue.",
		decode: "This media could not be played. It may be corrupted, or your browser may not support its format.",
		source: "This media could not be loaded. It may be unavailable, or your browser may not support its format.",
		encrypted: "This media could not be played because it could not be decrypted.",
		unplayable: "This media is unsupported by the player.",
		title: "Something went wrong.",
		unexpected: "An unexpected error occurred."
	},
	common: {
		empty: "",
		ok: "OK"
	},
	menu: {
		settings: "Settings",
		quality: "Quality",
		audio: "Audio",
		default: "Default",
		speed: "Speed",
		captions: "Captions",
		playbackRate: "Playback rate",
		back: "Back",
		off: "Off",
		auto: "Auto",
		autoWithLabel: "Auto ({label})",
		subtitles: "Subtitles"
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/i18n/browser-translation.js
var NAMED_PLACEHOLDER = /\{([^{}]+)\}/g;
var INDEX_PLACEHOLDER = /\{\s*(\d+)\s*\}/g;
function maskNamedPlaceholders(source) {
	const slots = [];
	return {
		masked: source.replace(NAMED_PLACEHOLDER, (_, name) => {
			slots.push(name);
			return `{${slots.length - 1}}`;
		}),
		slots
	};
}
function restoreNamedPlaceholders(translated, slots) {
	return translated.replace(INDEX_PLACEHOLDER, (match, index) => {
		const name = slots[Number(index)];
		return name !== void 0 ? `{${name}}` : match;
	});
}
async function translateProtectingPlaceholders(translator, value) {
	const { masked, slots } = maskNamedPlaceholders(value);
	if (slots.length === 0) return translator.translate(value);
	return restoreNamedPlaceholders(await translator.translate(masked), slots);
}
var cache = new Map();
function getBrowserTranslator() {
	if (!("Translator" in globalThis)) return void 0;
	return globalThis.Translator;
}
function resolveBrowserTranslationTarget(locale) {
	for (const tag of findLocaleKeys(locale)) if (!isDefaultLocale(tag)) return tag;
}
function shouldAttemptBrowserTranslation(locale, loadedLazyTags, translations) {
	if (!resolveBrowserTranslationTarget(locale)) return false;
	if (loadedLazyTags.some((tag) => !isDefaultLocale(tag))) return translations !== void 0 && hasMissingEnglishTranslations(translations);
	return !findLocaleKeys(locale).some((tag) => !isDefaultLocale(tag) && hasRegisteredLocale(tag));
}
function hasMissingEnglishTranslations(translations) {
	const english = flattenTranslations(en_default);
	return Object.keys(english).some((key) => translations[key] === void 0);
}
async function getBrowserTranslations(locale, options) {
	const target = resolveBrowserTranslationTarget(locale);
	if (!target) return {};
	const cached = cache.get(target);
	if (cached) return cached;
	const Translator = getBrowserTranslator();
	if (!Translator) return {};
	const downloadIfNeeded = options?.downloadIfNeeded ?? false;
	const availability = await Translator.availability({
		sourceLanguage: "en",
		targetLanguage: target
	});
	if (availability === "unavailable") return {};
	if (!downloadIfNeeded && availability !== "available") return {};
	const needsDownload = downloadIfNeeded && (availability === "downloadable" || availability === "downloading");
	let downloadStarted = false;
	const notifyDownloadStart = () => {
		if (!needsDownload || downloadStarted) return;
		downloadStarted = true;
		options?.onModelDownload?.start?.(target);
	};
	notifyDownloadStart();
	const english = flattenTranslations(en_default);
	const keys = Object.keys(english);
	const translator = await Translator.create({
		sourceLanguage: "en",
		targetLanguage: target,
		...downloadIfNeeded ? { monitor(monitor) {
			monitor.addEventListener("downloadprogress", notifyDownloadStart);
		} } : {}
	});
	if (downloadStarted) options?.onModelDownload?.finish?.(target);
	const entries = await Promise.all(keys.map(async (key) => {
		const value = english[key];
		if (!value) return [key, ""];
		return [key, await translateProtectingPlaceholders(translator, value)];
	}));
	const result = Object.fromEntries(entries);
	cache.set(target, result);
	return result;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/ar.js
var ar_exports = __exportAll({ default: () => ar_default });
var ar_default;
var init_ar = __esmMin((() => {
	ar_default = {
		buttons: {
			play: "تشغيل",
			pause: "إيقاف",
			replay: "إعادة التشغيل",
			mute: "كتم",
			unmute: "إلغاء الكتم"
		},
		seek: {
			forward: "التخطي للأمام {seconds}",
			backward: "الرجوع للخلف {seconds}"
		},
		fullscreen: {
			enter: "ملء الشاشة",
			exit: "الخروج من ملء الشاشة"
		},
		captions: {
			enable: "تفعيل التسميات التوضيحية",
			disable: "إيقاف التسميات التوضيحية"
		},
		pip: {
			enter: "صورة داخل صورة",
			exit: "الخروج من وضع صورة داخل صورة"
		},
		live: {
			playing: "بث مباشر",
			seekToEdge: "الانتقال إلى البث المباشر",
			badge: "مباشر"
		},
		cast: {
			start: "بدء الإرسال",
			stop: "إيقاف الإرسال",
			connecting: "جارٍ الاتصال"
		},
		airplay: {
			start: "بدء AirPlay",
			stop: "إيقاف AirPlay"
		},
		slider: { seek: "تقديم" },
		time: {
			current: "الوقت الحالي",
			duration: "المدة",
			remaining: "الوقت المتبقي",
			elapsedSuffix: "{duration} من الوقت المنقضي",
			durationSuffix: "{duration} مدة",
			remainingSuffix: "متبقٍ {duration}",
			showElapsed: "عرض الوقت المنقضي, {duration}.",
			showDuration: "عرض المدة, {duration}.",
			showRemaining: "عرض الوقت المتبقي, {duration}.",
			toggleElapsed: "التبديل بين الوقت المنقضي والوقت المتبقي.",
			toggleDuration: "التبديل بين المدة والوقت المتبقي.",
			position: "{current} من {duration}",
			unknown: "الوسائط غير محملة، الوقت غير معلوم."
		},
		playback: { rate: "سرعة التشغيل {rate}" },
		volume: {
			mutedValue: "{percent}، مكتوم",
			muted: "صامت",
			label: "مستوى الصوت",
			value: "مستوى الصوت {value}"
		},
		status: {
			captionsOn: "الترجمة مفعّلة",
			captionsOff: "الترجمة متوقفة",
			paused: "متوقف مؤقتاً",
			playing: "قيد التشغيل",
			fullscreen: "ملء الشاشة",
			pip: "صورة داخل صورة",
			exitPip: "الخروج من صورة داخل صورة",
			seekedTo: "تم الانتقال إلى {time}"
		},
		container: { label: "مشغل الوسائط" },
		errors: {
			aborted: "لقد ألغيت تشغيل الفيديو",
			network: "تسبب خطأ في الشبكة بفشل تحميل الفيديو بالكامل.",
			decode: "تم إيقاف تشغيل الفيديو بسبب عدم صلاحية الفيديو أو لأن الفيديو المستخدم يستخدم ميزات غير مدعومة من متصفحك.",
			source: "لا يمكن تحميل الفيديو بسبب فشل في الخادم أو الشبكة ، أو بسبب عدم إمكانية قراءة تنسيق الفيديو.",
			encrypted: "الوسائط مشفرة وليس لدينا الرموز اللازمة لفك شفرتها.",
			unplayable: "هذه الوسائط غير مدعومة من قِبل المشغّل.",
			title: "حدث خطأ ما.",
			unexpected: "حدث خطأ. يُرجى المحاولة مرة أخرى."
		},
		common: {
			empty: "",
			ok: "أغلق"
		},
		menu: {
			settings: "الإعدادات",
			quality: "الجودة",
			audio: "الصوت",
			default: "افتراضي",
			speed: "السرعة",
			captions: "التسميات التوضيحية",
			playbackRate: "سرعة التشغيل",
			back: "رجوع",
			off: "إيقاف",
			auto: "تلقائي",
			autoWithLabel: "تلقائي ({label})",
			subtitles: "الترجمة"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/az.js
var az_exports = __exportAll({ default: () => az_default });
var az_default;
var init_az = __esmMin((() => {
	az_default = {
		buttons: {
			play: "Oynat",
			pause: "Pauza",
			replay: "Yenidən oynat",
			mute: "Səssizi qoş",
			unmute: "Səssizi söndür"
		},
		seek: {
			forward: "{seconds} saniyə qabağa keçin",
			backward: "{seconds} saniyə geriyə keçin"
		},
		fullscreen: {
			enter: "Tam ekran",
			exit: "Tam ekrandan çıx"
		},
		captions: {
			enable: "Altyazıları aktiv et",
			disable: "Altyazıları söndür"
		},
		pip: {
			enter: "Şəkil içində şəkil rejimi",
			exit: "Şəkil içində şəkil rejimindən çıxın"
		},
		live: {
			playing: "Canlı yayımda",
			seekToEdge: "Canlı yayıma keç",
			badge: "Canlı"
		},
		cast: {
			start: "Yayımı başlat",
			stop: "Yayımı durdur",
			connecting: "Qoşulur"
		},
		airplay: {
			start: "AirPlay-i başlat",
			stop: "AirPlay-i dayandır"
		},
		slider: { seek: "Sürüşdür" },
		time: {
			current: "Cari Vaxt",
			duration: "Müddət",
			remaining: "Qalan vaxt",
			elapsedSuffix: "{duration} keçən vaxt",
			durationSuffix: "{duration} müddət",
			remainingSuffix: "Qalan {duration}",
			showElapsed: "Keçən vaxtı göstər, {duration}.",
			showDuration: "Müddəti göstər, {duration}.",
			showRemaining: "Qalan vaxtı göstər, {duration}.",
			toggleElapsed: "Keçən vaxt və qalan vaxt arasında keçid edin.",
			toggleDuration: "Müddət və qalan vaxt arasında keçid edin.",
			position: "{current} / {duration}",
			unknown: "Media yüklənməyib, vaxt məlum deyil."
		},
		playback: { rate: "Oynatma sürəti {rate}" },
		volume: {
			mutedValue: "{percent}, səssiz",
			muted: "Səssiz",
			label: "Səs",
			value: "Səs {value}"
		},
		status: {
			captionsOn: "Başlıqlar aktiv",
			captionsOff: "Başlıqlar söndürülüb",
			paused: "Dayandırılıb",
			playing: "Oynadılır",
			fullscreen: "Tam ekran",
			pip: "Şəkil içində şəkil",
			exitPip: "Şəkil içində şəkildən çıxın",
			seekedTo: "{time} vaxtına keçildi"
		},
		container: { label: "Media pleyeri" },
		errors: {
			aborted: "Siz medianın oxudulmasını dayandırdınız",
			network: "Şəbəkə xətası səbəbindən medianın endirilməsi yarıda qaldı.",
			decode: "Media faylının korlanması səbəbilə və ya media faylın brauzerinizin dəstəkləmədiyi funksiyalardan istifadə etdiyinə görə medianın oxudulması dayandırılıb.",
			source: "Yükləmə xətası.",
			encrypted: "Media faylı şifrələnib və onun şifrəsini açmaq üçün açarlar yoxdur.",
			unplayable: "Bu media pleyer tərəfindən dəstəklənmir.",
			title: "Bir şey yanlış getdi.",
			unexpected: "Xəta baş verdi. Yenidən cəhd edin."
		},
		common: {
			empty: "",
			ok: "Bağla"
		},
		menu: {
			settings: "Parametrlər",
			quality: "Keyfiyyət",
			audio: "Səs",
			default: "Defolt",
			speed: "Sürət",
			captions: "Başlıqlar",
			playbackRate: "Oynatma sürəti",
			back: "Geri",
			off: "Söndür",
			auto: "Avtomatik",
			autoWithLabel: "Avtomatik ({label})",
			subtitles: "Altyazılar"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/bs.js
var bs_exports = __exportAll({ default: () => bs_default });
var bs_default;
var init_bs = __esmMin((() => {
	bs_default = {
		buttons: {
			play: "Pusti",
			pause: "Pauza",
			replay: "Ponovi",
			mute: "Prigušen",
			unmute: "Ne-prigušen"
		},
		seek: {
			forward: "Premotaj naprijed {seconds} sekundi",
			backward: "Premotaj nazad {seconds} sekundi"
		},
		fullscreen: {
			enter: "Puni ekran",
			exit: "Izlaz iz punog ekrana"
		},
		captions: {
			enable: "Uključi titlove",
			disable: "Isključi titlove"
		},
		pip: {
			enter: "Slika u slici",
			exit: "Izlaz iz slike u slici"
		},
		live: {
			playing: "Reprodukcija uživo",
			seekToEdge: "Idi na live",
			badge: "Uživo"
		},
		cast: {
			start: "Pokreni emitovanje",
			stop: "Zaustavi emitovanje",
			connecting: "Povezivanje"
		},
		airplay: {
			start: "Pokreni AirPlay",
			stop: "Zaustavi AirPlay"
		},
		slider: { seek: "Premotavanje" },
		time: {
			current: "Trenutno vrijeme",
			duration: "Vrijeme trajanja",
			remaining: "Preostalo vrijeme",
			elapsedSuffix: "{duration} proteklog vremena",
			durationSuffix: "{duration} trajanja",
			remainingSuffix: "Preostalo {duration}",
			showElapsed: "Prikaži proteklo vrijeme, {duration}.",
			showDuration: "Prikaži trajanje, {duration}.",
			showRemaining: "Prikaži preostalo vrijeme, {duration}.",
			toggleElapsed: "Prebacivanje između proteklog i preostalog vremena.",
			toggleDuration: "Prebacivanje između trajanja i preostalog vremena.",
			position: "{current} od {duration}",
			unknown: "Medij nije učitan, vrijeme nije poznato."
		},
		playback: { rate: "Stopa reprodukcije {rate}" },
		volume: {
			mutedValue: "{percent}, isključen zvuk",
			muted: "Isključen zvuk",
			label: "Glasnoća",
			value: "Glasnoća {value}"
		},
		status: {
			captionsOn: "Titlovi uključeni",
			captionsOff: "Titlovi isključeni",
			paused: "Pauzirano",
			playing: "Reprodukcija",
			fullscreen: "Puni ekran",
			pip: "Slika u slici",
			exitPip: "Izlaz iz slike u slici",
			seekedTo: "Premotano na {time}"
		},
		container: { label: "Medijski plejer" },
		errors: {
			aborted: "Isključili ste reprodukciju videa.",
			network: "Video se prestao preuzimati zbog greške na mreži.",
			decode: "Reprodukcija videa je zaustavljenja zbog greške u formatu ili zbog verzije vašeg pretraživača.",
			source: "Video se ne može reproducirati zbog servera, greške u mreži ili je format ne podržan.",
			encrypted: "Medij je šifriran i nema ključeva za dešifriranje.",
			unplayable: "Plejer ne podržava ovaj medij.",
			title: "Nešto je pošlo po krivu.",
			unexpected: "Došlo je do greške. Pokušajte ponovo."
		},
		common: {
			empty: "",
			ok: "OK"
		},
		menu: {
			settings: "Postavke",
			quality: "Kvalitet",
			audio: "Zvuk",
			default: "Zadano",
			speed: "Brzina",
			captions: "Titlovi",
			playbackRate: "Brzina reprodukcije",
			back: "Nazad",
			off: "Isključeno",
			auto: "Automatski",
			autoWithLabel: "Automatski ({label})",
			subtitles: "Titlovi"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/bg.js
var bg_exports = __exportAll({ default: () => bg_default });
var bg_default;
var init_bg = __esmMin((() => {
	bg_default = {
		buttons: {
			play: "Възпроизвеждане",
			pause: "Пауза",
			replay: "Повтори",
			mute: "Без звук",
			unmute: "Със звук"
		},
		seek: {
			forward: "Превъртане напред с {seconds} секунди",
			backward: "Превъртане назад с {seconds} секунди"
		},
		fullscreen: {
			enter: "Цял екран",
			exit: "Изход от цял екран"
		},
		captions: {
			enable: "Включи субтитри",
			disable: "Изключи субтитри"
		},
		pip: {
			enter: "Картина в картина",
			exit: "Изход от картина в картина"
		},
		live: {
			playing: "На живо",
			seekToEdge: "Към живото предаване",
			badge: "На живо"
		},
		cast: {
			start: "Започни излъчване",
			stop: "Спри излъчването",
			connecting: "Свързване"
		},
		airplay: {
			start: "Стартиране на AirPlay",
			stop: "Спиране на AirPlay"
		},
		slider: { seek: "Превъртане" },
		time: {
			current: "Текущо време",
			duration: "Продължителност",
			remaining: "Оставащо време",
			elapsedSuffix: "{duration} изминало време",
			durationSuffix: "{duration} продължителност",
			remainingSuffix: "Остават {duration}",
			showElapsed: "Показване на изминалото време, {duration}.",
			showDuration: "Показване на продължителността, {duration}.",
			showRemaining: "Показване на оставащото време, {duration}.",
			toggleElapsed: "Превключване между изминалото и оставащото време.",
			toggleDuration: "Превключване между продължителността и оставащото време.",
			position: "{current} от {duration}",
			unknown: "Медията не е заредена, времето е неизвестно."
		},
		playback: { rate: "Скорост на възпроизвеждане {rate}" },
		volume: {
			mutedValue: "{percent}, без звук",
			muted: "Без звук",
			label: "Сила на звука",
			value: "Сила на звука {value}"
		},
		status: {
			captionsOn: "Субтитри включени",
			captionsOff: "Субтитри изключени",
			paused: "На пауза",
			playing: "Възпроизвеждане",
			fullscreen: "Цял екран",
			pip: "Картина в картина",
			exitPip: "Изход от картина в картина",
			seekedTo: "Преместено на {time}"
		},
		container: { label: "Медиен плейър" },
		errors: {
			aborted: "Спряхте възпроизвеждането на видеото",
			network: "Грешка в мрежата провали изтеглянето на видеото.",
			decode: "Възпроизвеждането на видеото беше прекъснато заради проблем с файла или защото видеото използва опции които браузърът Ви не поддържа.",
			source: "Видеото не може да бъде заредено заради проблем със сървъра или мрежата или защото този формат не е поддържан.",
			encrypted: "Медията е шифрована и няма ключове за дешифриране.",
			unplayable: "Този медиен файл не се поддържа от плейъра.",
			title: "Нещо се обърка.",
			unexpected: "Възникна грешка. Моля, опитайте отново."
		},
		common: {
			empty: "",
			ok: "OK"
		},
		menu: {
			settings: "Настройки",
			quality: "Качество",
			audio: "Аудио",
			default: "По подразбиране",
			speed: "Скорост",
			captions: "Надписи",
			playbackRate: "Скорост на възпроизвеждане",
			back: "Назад",
			off: "Изкл.",
			auto: "Авто",
			autoWithLabel: "Авто ({label})",
			subtitles: "Субтитри"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/bn.js
var bn_exports = __exportAll({ default: () => bn_default });
var bn_default;
var init_bn = __esmMin((() => {
	bn_default = {
		buttons: {
			play: "প্লে করুন",
			pause: "বিরতি",
			replay: "পুনরায় চালান",
			mute: "মিউট",
			unmute: "আনমিউট"
		},
		seek: {
			forward: "{seconds} সেকেন্ড আগান",
			backward: "{seconds} সেকেন্ড পেছান"
		},
		fullscreen: {
			enter: "ফুলস্ক্রিন",
			exit: "ফুলস্ক্রিন বন্ধ করুন"
		},
		captions: {
			enable: "ক্যাপশন",
			disable: "ক্যাপশন বন্ধ করুন"
		},
		pip: {
			enter: "পিকচার-ইন-পিকচার",
			exit: "পিকচার-ইন-পিকচার বন্ধ করুন"
		},
		live: {
			playing: "লাইভ চলছে",
			seekToEdge: "লাইভে যান",
			badge: "লাইভ"
		},
		cast: {
			start: "কাস্টিং শুরু করুন",
			stop: "কাস্টিং বন্ধ করুন",
			connecting: "সংযুক্ত হচ্ছে"
		},
		airplay: {
			start: "AirPlay শুরু করুন",
			stop: "AirPlay বন্ধ করুন"
		},
		slider: { seek: "পজিশন পরিবর্তন" },
		time: {
			current: "বর্তমান সময়",
			duration: "মোট সময়",
			remaining: "অবশিষ্ট সময়",
			elapsedSuffix: "{duration} অতিক্রান্ত সময়",
			durationSuffix: "{duration} মোট সময়",
			remainingSuffix: "বাকি {duration}",
			showElapsed: "অতিক্রান্ত সময় দেখান, {duration}.",
			showDuration: "মোট সময় দেখান, {duration}.",
			showRemaining: "বাকি সময় দেখান, {duration}.",
			toggleElapsed: "অতিক্রান্ত সময় ও বাকি সময়ের মধ্যে টগল করুন।",
			toggleDuration: "মোট সময় ও বাকি সময়ের মধ্যে টগল করুন।",
			position: "{duration} এর মধ্যে {current}",
			unknown: "মিডিয়া লোড হয়নি, সময় অজানা।"
		},
		playback: { rate: "প্লেব্যাক রেট {rate}" },
		volume: {
			mutedValue: "{percent}, নিঃশব্দ",
			muted: "নিঃশব্দ",
			label: "ভলিউম",
			value: "ভলিউম {value}"
		},
		status: {
			captionsOn: "ক্যাপশন চালু",
			captionsOff: "ক্যাপশন বন্ধ",
			paused: "বিরতি",
			playing: "চলছে",
			fullscreen: "ফুলস্ক্রিন",
			pip: "পিকচার-ইন-পিকচার",
			exitPip: "পিকচার-ইন-পিকচার বন্ধ করুন",
			seekedTo: "{time}-এ যাওয়া হয়েছে"
		},
		container: { label: "মিডিয়া প্লেয়ার" },
		errors: {
			aborted: "আপনি মিডিয়া প্লেব্যাক বাতিল করেছেন",
			network: "নেটওয়ার্ক ত্রুটির কারণে মিডিয়া ডাউনলোড আংশিকভাবে ব্যর্থ হয়েছে।",
			decode: "কোনো সমস্যার কারণে অথবা আপনার ব্রাউজার সাপোর্ট না করায় মিডিয়া প্লেব্যাক বাতিল করা হয়েছে।",
			source: "সার্ভার বা নেটওয়ার্কের সমস্যা অথবা ফাইল ফরম্যাট সাপোর্ট না করায় মিডিয়া লোড করা যায়নি।",
			encrypted: "মিডিয়াটি এনক্রিপ্ট করা, যা ডিক্রিপ্ট করা সম্ভব নয়।",
			unplayable: "এই মিডিয়াটি প্লেয়ারে সাপোর্ট করছে না।",
			title: "কিছু একটা ভুল হয়েছে।",
			unexpected: "একটি ত্রুটি ঘটেছে। আবার চেষ্টা করুন।"
		},
		common: {
			empty: "",
			ok: "ঠিক আছে"
		},
		menu: {
			settings: "সেটিংস",
			quality: "কোয়ালিটি",
			audio: "অডিও",
			default: "ডিফল্ট",
			speed: "গতি",
			captions: "ক্যাপশন",
			playbackRate: "প্লেব্যাক গতি",
			back: "পেছনে",
			off: "বন্ধ",
			auto: "স্বয়ংক্রিয়",
			autoWithLabel: "স্বয়ংক্রিয় ({label})",
			subtitles: "সাবটাইটেল"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/ca.js
var ca_exports = __exportAll({ default: () => ca_default });
var ca_default;
var init_ca = __esmMin((() => {
	ca_default = {
		buttons: {
			play: "Reproduir",
			pause: "Pausa",
			replay: "Repetir",
			mute: "Silenciar",
			unmute: "Activar el so"
		},
		seek: {
			forward: "Salta endavant {seconds} segons",
			backward: "Salta enrere {seconds} segons"
		},
		fullscreen: {
			enter: "Pantalla completa",
			exit: "Surt de pantalla completa"
		},
		captions: {
			enable: "Activa subtítols",
			disable: "Desactiva subtítols"
		},
		pip: {
			enter: "Imatge en imatge",
			exit: "Sortir de la imatge en imatge"
		},
		live: {
			playing: "Reproducció en directe",
			seekToEdge: "Anar al directe",
			badge: "En directe"
		},
		cast: {
			start: "Comença a emetre",
			stop: "Atura la transmissió",
			connecting: "Connectant"
		},
		airplay: {
			start: "Inicia AirPlay",
			stop: "Atura AirPlay"
		},
		slider: { seek: "Desplaçament" },
		time: {
			current: "Temps actual",
			duration: "Durada",
			remaining: "Temps restant",
			elapsedSuffix: "{duration} de temps transcorregut",
			durationSuffix: "{duration} de durada",
			remainingSuffix: "Queden {duration}",
			showElapsed: "Mostra el temps transcorregut, {duration}.",
			showDuration: "Mostra la durada, {duration}.",
			showRemaining: "Mostra el temps restant, {duration}.",
			toggleElapsed: "Alterna entre el temps transcorregut i el temps restant.",
			toggleDuration: "Alterna entre la durada i el temps restant.",
			position: "{current} de {duration}",
			unknown: "Contingut multimèdia no carregat, temps desconegut."
		},
		playback: { rate: "Velocitat de reproducció {rate}" },
		volume: {
			mutedValue: "{percent}, silenciat",
			muted: "Silenciat",
			label: "Volum",
			value: "Volum {value}"
		},
		status: {
			captionsOn: "Llegendes activades",
			captionsOff: "Llegendes desactivades",
			paused: "En pausa",
			playing: "Reproduint",
			fullscreen: "Pantalla completa",
			pip: "Imatge en imatge",
			exitPip: "Surt de la imatge en imatge",
			seekedTo: "S'ha saltat a {time}"
		},
		container: { label: "Reproductor multimèdia" },
		errors: {
			aborted: "Has interromput la reproducció del contingut",
			network: "Un error de xarxa ha interromput la descàrrega del contingut.",
			decode: "La reproducció del contingut s'ha interromput a causa d'un problema de corrupció o perquè el contingut fa servir funcions que el teu navegador no suporta.",
			source: "No s'ha pogut carregar el contingut, ja sigui perquè el servidor o la xarxa han fallat o perquè el format no està suportat.",
			encrypted: "El contingut està xifrat i no disposem de les claus per desxifrar-lo.",
			unplayable: "El reproductor no admet aquest mitjà.",
			title: "Alguna cosa ha anat malament.",
			unexpected: "S'ha produït un error. Torneu-ho a intentar."
		},
		common: {
			empty: "",
			ok: "Tancar"
		},
		menu: {
			settings: "Configuració",
			quality: "Qualitat",
			audio: "Àudio",
			default: "Predeterminat",
			speed: "Velocitat",
			captions: "Subtítols",
			playbackRate: "Velocitat de reproducció",
			back: "Enrere",
			off: "Desactivat",
			auto: "Automàtic",
			autoWithLabel: "Automàtic ({label})",
			subtitles: "Subtítols"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/cs.js
var cs_exports = __exportAll({ default: () => cs_default });
var cs_default;
var init_cs = __esmMin((() => {
	cs_default = {
		buttons: {
			play: "Přehrát",
			pause: "Pozastavit",
			replay: "Přehrát znovu",
			mute: "Ztlumit",
			unmute: "Zrušit ztlumení"
		},
		seek: {
			forward: "Posunout vpřed o {seconds} sekund",
			backward: "Posunout zpět o {seconds} sekund"
		},
		fullscreen: {
			enter: "Celá obrazovka",
			exit: "Ukončit celou obrazovku"
		},
		captions: {
			enable: "Zapnout titulky",
			disable: "Vypnout titulky"
		},
		pip: {
			enter: "Obraz v obraze",
			exit: "Ukončit obraz v obraze"
		},
		live: {
			playing: "Přehrává se živě",
			seekToEdge: "Přejít na živé vysílání",
			badge: "Živě"
		},
		cast: {
			start: "Začít přenášet",
			stop: "Zastavit přenos",
			connecting: "Připojování"
		},
		airplay: {
			start: "Spustit AirPlay",
			stop: "Zastavit AirPlay"
		},
		slider: { seek: "Posun" },
		time: {
			current: "Aktuální čas",
			duration: "Doba trvání",
			remaining: "Zbývající čas",
			elapsedSuffix: "{duration} uplynulého času",
			durationSuffix: "{duration} doby trvání",
			remainingSuffix: "Zbývá {duration}",
			showElapsed: "Zobrazit uplynulý čas, {duration}.",
			showDuration: "Zobrazit délku, {duration}.",
			showRemaining: "Zobrazit zbývající čas, {duration}.",
			toggleElapsed: "Přepínání mezi uplynulým a zbývajícím časem.",
			toggleDuration: "Přepínání mezi dobou trvání a zbývajícím časem.",
			position: "{current} z {duration}",
			unknown: "Médium se nenačetlo, čas není známý."
		},
		playback: { rate: "Rychlost přehrávání {rate}" },
		volume: {
			mutedValue: "{percent}, ztlumeno",
			muted: "Ztlumeno",
			label: "Hlasitost",
			value: "Hlasitost {value}"
		},
		status: {
			captionsOn: "Popisky zapnuty",
			captionsOff: "Popisky vypnuty",
			paused: "Pozastaveno",
			playing: "Přehrávání",
			fullscreen: "Celá obrazovka",
			pip: "Obraz v obraze",
			exitPip: "Ukončit obraz v obraze",
			seekedTo: "Přesunuto na {time}"
		},
		container: { label: "Přehrávač médií" },
		errors: {
			aborted: "Přehrávání videa bylo přerušeno.",
			network: "Video nemohlo být načteno kvůli chybě v síti.",
			decode: "Váš prohlížeč nepodporuje tento formát videa.",
			source: "Video nemohlo být načteno, buď kvůli chybě serveru, sítě nebo proto, že daný formát není podporován.",
			encrypted: "Chyba při dešifrování videa.",
			unplayable: "Toto médium přehrávač nepodporuje.",
			title: "Něco se pokazilo.",
			unexpected: "Došlo k chybě. Zkuste to prosím znovu."
		},
		common: {
			empty: "",
			ok: "Zavřít"
		},
		menu: {
			settings: "Nastavení",
			quality: "Kvalita",
			audio: "Zvuk",
			default: "Výchozí",
			speed: "Rychlost",
			captions: "Titulky",
			playbackRate: "Rychlost přehrávání",
			back: "Zpět",
			off: "Vypnuto",
			auto: "Automaticky",
			autoWithLabel: "Automaticky ({label})",
			subtitles: "Titulky"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/cy.js
var cy_exports = __exportAll({ default: () => cy_default });
var cy_default;
var init_cy = __esmMin((() => {
	cy_default = {
		buttons: {
			play: "Chwarae",
			pause: "Oedi",
			replay: "Ailchwarae",
			mute: "Pylu",
			unmute: "Dad-bylu"
		},
		seek: {
			forward: "Neidla ymlaen {seconds} eiliad",
			backward: "Neidla yn ôl {seconds} eiliad"
		},
		fullscreen: {
			enter: "Sgrîn Lawn",
			exit: "Gadael sgrîn lawn"
		},
		captions: {
			enable: "Galluogi capsiynau",
			disable: "Analluogi capsiynau"
		},
		pip: {
			enter: "Llun mewn llun",
			exit: "Gadael llun mewn llun"
		},
		live: {
			playing: "Yn chwarae’n fyw",
			seekToEdge: "Mynd i’r ymyl byw",
			badge: "Yn fyw"
		},
		cast: {
			start: "Dechrau bwrw",
			stop: "Stopio bwrw",
			connecting: "Cysylltu"
		},
		airplay: {
			start: "Cychwyn AirPlay",
			stop: "Stopio AirPlay"
		},
		slider: { seek: "Chwilio" },
		time: {
			current: "Amser Cyfredol",
			duration: "Parhad",
			remaining: "Amser ar ôl",
			elapsedSuffix: "{duration} o'r amser a aeth heibio",
			durationSuffix: "{duration} o hyd",
			remainingSuffix: "{duration} yn weddill",
			showElapsed: "Dangos yr amser a aeth heibio, {duration}.",
			showDuration: "Dangos hyd, {duration}.",
			showRemaining: "Dangos yr amser sy'n weddill, {duration}.",
			toggleElapsed: "Toglo rhwng yr amser a aeth heibio a'r amser sy'n weddill.",
			toggleDuration: "Toglo rhwng yr hyd a'r amser sy'n weddill.",
			position: "{current} o {duration}",
			unknown: "Nid yw'r cyfrwng wedi llwytho, amser anhysbys."
		},
		playback: { rate: "Cyfradd Chwarae {rate}" },
		volume: {
			mutedValue: "{percent}, mud",
			muted: "Mud",
			label: "Sain",
			value: "Sain {value}"
		},
		status: {
			captionsOn: "Capsiynau ymlaen",
			captionsOff: "Capsiynau i ffwrdd",
			paused: "Wedi oedi",
			playing: "Yn chwarae",
			fullscreen: "Sgrîn lawn",
			pip: "Llun mewn llun",
			exitPip: "Gadael llun mewn llun",
			seekedTo: "Wedi symud i {time}"
		},
		container: { label: "Chwaraewr cyfryngau" },
		errors: {
			aborted: "Atalwyd y fideo gennych",
			network: "Mae gwall rhwydwaith wedi achosi methiant lawrlwytho.",
			decode: "Atalwyd y fideo oherwydd problem llygredd data neu oherwydd nid yw'ch porwr yn cefnogi nodweddion penodol o'r fideo.",
			source: "Ni lwythodd y fideo, oherwydd methiant gweinydd neu rwydwaith, neu achos nid yw'r system yn cefnogi'r fformat.",
			encrypted: "Mae'r fideo wedi ei amgryptio ac nid oes allweddion gennym.",
			unplayable: "Nid yw'r chwaraewr yn cefnogi'r cyfrwng hwn.",
			title: "Aeth rhywbeth o'i le.",
			unexpected: "Digwyddodd gwall. Ceisiwch eto."
		},
		common: {
			empty: "",
			ok: "Cau"
		},
		menu: {
			settings: "Gosodiadau",
			quality: "Ansawdd",
			audio: "Sain",
			default: "Rhagosodedig",
			speed: "Cyflymder",
			captions: "Capsiynau",
			playbackRate: "Cyfradd chwarae",
			back: "Yn ôl",
			off: "I ffwrdd",
			auto: "Awtomatig",
			autoWithLabel: "Awtomatig ({label})",
			subtitles: "Isdeitlau"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/da.js
var da_exports = __exportAll({ default: () => da_default });
var da_default;
var init_da = __esmMin((() => {
	da_default = {
		buttons: {
			play: "Afspil",
			pause: "Pause",
			replay: "Afspil igen",
			mute: "Uden lyd",
			unmute: "Med lyd"
		},
		seek: {
			forward: "Spring {seconds} sekunder frem",
			backward: "Spring {seconds} sekunder tilbage"
		},
		fullscreen: {
			enter: "Fuldskærm",
			exit: "Luk fuldskærm"
		},
		captions: {
			enable: "Aktivér undertekster",
			disable: "Deaktiver undertekster"
		},
		pip: {
			enter: "Billede-i-billede",
			exit: "Afslut billede-i-billede"
		},
		live: {
			playing: "Afspiller live",
			seekToEdge: "Gå til live",
			badge: "Live"
		},
		cast: {
			start: "Start afsendelse",
			stop: "Stop afsendelse",
			connecting: "Forbinder"
		},
		airplay: {
			start: "Start AirPlay",
			stop: "Stop AirPlay"
		},
		slider: { seek: "Spol" },
		time: {
			current: "Aktuel tid",
			duration: "Varighed",
			remaining: "Resterende tid",
			elapsedSuffix: "{duration} forløbet tid",
			durationSuffix: "{duration} varighed",
			remainingSuffix: "{duration} tilbage",
			showElapsed: "Vis forløbet tid, {duration}.",
			showDuration: "Vis varighed, {duration}.",
			showRemaining: "Vis resterende tid, {duration}.",
			toggleElapsed: "Skift mellem forløbet og resterende tid.",
			toggleDuration: "Skift mellem varighed og resterende tid.",
			position: "{current} af {duration}",
			unknown: "Mediet er ikke indlæst, tidspunktet er ukendt."
		},
		playback: { rate: "Afspilningsrate {rate}" },
		volume: {
			mutedValue: "{percent}, lydløs",
			muted: "Lydløs",
			label: "Lydstyrke",
			value: "Lydstyrke {value}"
		},
		status: {
			captionsOn: "Undertekster til",
			captionsOff: "Undertekster fra",
			paused: "Pauseret",
			playing: "Afspiller",
			fullscreen: "Fuldskærm",
			pip: "Billede i billede",
			exitPip: "Afslut billede i billede",
			seekedTo: "Sprunget til {time}"
		},
		container: { label: "Medieafspiller" },
		errors: {
			aborted: "Du afbrød videoafspilningen.",
			network: "En netværksfejl fik download af videoen til at fejle.",
			decode: "Videoafspilningen blev afbrudt på grund af ødelagte data eller fordi videoen benyttede faciliteter som din browser ikke understøtter.",
			source: "Videoen kunne ikke indlæses, enten fordi serveren eller netværket fejlede, eller fordi formatet ikke er understøttet.",
			encrypted: "Mediet er krypteret, og der er ingen nøgler til at dekryptere det.",
			unplayable: "Denne mediefil understøttes ikke af afspilleren.",
			title: "Noget gik galt.",
			unexpected: "Der opstod en fejl. Prøv igen."
		},
		common: {
			empty: "",
			ok: "OK"
		},
		menu: {
			settings: "Indstillinger",
			quality: "Kvalitet",
			audio: "Lyd",
			default: "Standard",
			speed: "Hastighed",
			captions: "Undertekster",
			playbackRate: "Afspilningshastighed",
			back: "Tilbage",
			off: "Fra",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Undertekster"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/de.js
var de_exports = __exportAll({ default: () => de_default });
var de_default;
var init_de = __esmMin((() => {
	de_default = {
		buttons: {
			play: "Wiedergabe",
			pause: "Pause",
			replay: "Erneut abspielen",
			mute: "Stumm schalten",
			unmute: "Ton einschalten"
		},
		seek: {
			forward: "{seconds} Sekunden vorwärts",
			backward: "{seconds} Sekunden zurück"
		},
		fullscreen: {
			enter: "Vollbild",
			exit: "Vollbild beenden"
		},
		captions: {
			enable: "Untertitel einschalten",
			disable: "Untertitel ausschalten"
		},
		pip: {
			enter: "Bild-im-Bild-Modus",
			exit: "Bild-im-Bild-Modus beenden"
		},
		live: {
			playing: "Wird live wiedergegeben",
			seekToEdge: "Zum Live-Rand springen",
			badge: "Live"
		},
		cast: {
			start: "Übertragung starten",
			stop: "Übertragung beenden",
			connecting: "Verbinden"
		},
		airplay: {
			start: "AirPlay starten",
			stop: "AirPlay stoppen"
		},
		slider: { seek: "Spule" },
		time: {
			current: "Aktueller Zeitpunkt",
			duration: "Dauer",
			remaining: "Verbleibende Zeit",
			elapsedSuffix: "{duration} verstrichene Zeit",
			durationSuffix: "{duration} Dauer",
			remainingSuffix: "Noch {duration}",
			showElapsed: "Verstrichene Zeit anzeigen, {duration}.",
			showDuration: "Dauer anzeigen, {duration}.",
			showRemaining: "Verbleibende Zeit anzeigen, {duration}.",
			toggleElapsed: "Zwischen verstrichener und verbleibender Zeit wechseln.",
			toggleDuration: "Zwischen Dauer und verbleibender Zeit wechseln.",
			position: "{current} von {duration}",
			unknown: "Medien nicht geladen, unbekannte Zeit."
		},
		playback: { rate: "Wiedergabegeschwindigkeit {rate}" },
		volume: {
			mutedValue: "{percent}, stummgeschaltet",
			muted: "Stummgeschaltet",
			label: "Lautstärke",
			value: "Lautstärke {value}"
		},
		status: {
			captionsOn: "Untertitel ein",
			captionsOff: "Untertitel aus",
			paused: "Pausiert",
			playing: "Wird wiedergegeben",
			fullscreen: "Vollbild",
			pip: "Bild-in-Bild",
			exitPip: "Bild-in-Bild beenden",
			seekedTo: "Zu {time} gesprungen"
		},
		container: { label: "Mediaplayer" },
		errors: {
			aborted: "Sie haben die Videowiedergabe abgebrochen.",
			network: "Der Videodownload ist aufgrund eines Netzwerkfehlers fehlgeschlagen.",
			decode: "Die Videowiedergabe wurde entweder wegen eines Problems mit einem beschädigten Video oder wegen verwendeten Funktionen, die vom Browser nicht unterstützt werden, abgebrochen.",
			source: "Das Video konnte nicht geladen werden, da entweder ein Server- oder Netzwerkfehler auftrat oder das Format nicht unterstützt wird.",
			encrypted: "Die Entschlüsselungsschlüssel für den verschlüsselten Medieninhalt sind nicht verfügbar.",
			unplayable: "Dieses Medium wird vom Player nicht unterstützt.",
			title: "Etwas ist schiefgelaufen.",
			unexpected: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut."
		},
		common: {
			empty: "",
			ok: "Schließen"
		},
		menu: {
			settings: "Einstellungen",
			quality: "Qualität",
			audio: "Ton",
			default: "Standard",
			speed: "Geschwindigkeit",
			captions: "Untertitel",
			playbackRate: "Wiedergabegeschwindigkeit",
			back: "Zurück",
			off: "Aus",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Untertitel"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/el.js
var el_exports = __exportAll({ default: () => el_default });
var el_default;
var init_el = __esmMin((() => {
	el_default = {
		buttons: {
			play: "Aναπαραγωγή",
			pause: "Παύση",
			replay: "Επανάληψη",
			mute: "Σίγαση",
			unmute: "Kατάργηση σίγασης"
		},
		seek: {
			forward: "Μεταβείτε μπροστά {seconds} δευτερόλεπτα",
			backward: "Μεταβείτε πίσω {seconds} δευτερόλεπτα"
		},
		fullscreen: {
			enter: "Πλήρης οθόνη",
			exit: "Έξοδος από πλήρη οθόνη"
		},
		captions: {
			enable: "Ενεργοποίηση υποτίτλων",
			disable: "Απενεργοποίηση υποτίτλων"
		},
		pip: {
			enter: "Εικόνα-μέσα-σε-Εικόνα",
			exit: "Έξοδος από την Εικόνα-μέσα-σε-Εικόνα"
		},
		live: {
			playing: "Αναπαραγωγή ζωντανά",
			seekToEdge: "Μετάβαση στο ζωντανό",
			badge: "Ζωντανά"
		},
		cast: {
			start: "Έναρξη μετάδοσης",
			stop: "Διακοπή μετάδοσης",
			connecting: "Σύνδεση"
		},
		airplay: {
			start: "Έναρξη AirPlay",
			stop: "Διακοπή AirPlay"
		},
		slider: { seek: "Μετακίνηση" },
		time: {
			current: "Τρέχων χρόνος",
			duration: "Συνολικός χρόνος",
			remaining: "Υπολοιπόμενος χρόνος",
			elapsedSuffix: "{duration} χρόνος που πέρασε",
			durationSuffix: "{duration} διάρκεια",
			remainingSuffix: "Απομένουν {duration}",
			showElapsed: "Εμφάνιση χρόνου που πέρασε, {duration}.",
			showDuration: "Εμφάνιση διάρκειας, {duration}.",
			showRemaining: "Εμφάνιση υπολειπόμενου χρόνου, {duration}.",
			toggleElapsed: "Εναλλαγή μεταξύ χρόνου που πέρασε και χρόνου που απομένει.",
			toggleDuration: "Εναλλαγή μεταξύ διάρκειας και χρόνου που απομένει.",
			position: "{current} από {duration}",
			unknown: "Το πολυμέσο δεν φορτώθηκε, άγνωστη διάρκεια."
		},
		playback: { rate: "Ρυθμός αναπαραγωγής {rate}" },
		volume: {
			mutedValue: "{percent}, σε σίγαση",
			muted: "Σε σίγαση",
			label: "Ένταση",
			value: "Ένταση {value}"
		},
		status: {
			captionsOn: "Λεζάντες ενεργές",
			captionsOff: "Λεζάντες ανενεργές",
			paused: "Σε παύση",
			playing: "Αναπαραγωγή",
			fullscreen: "Πλήρης οθόνη",
			pip: "Εικόνα μέσα σε εικόνα",
			exitPip: "Έξοδος από εικόνα μέσα σε εικόνα",
			seekedTo: "Μετάβαση σε {time}"
		},
		container: { label: "Πρόγραμμα αναπαραγωγής πολυμέσων" },
		errors: {
			aborted: "Ακυρώσατε την αναπαραγωγή",
			network: "Ένα σφάλμα δικτύου προκάλεσε την αποτυχία μεταφόρτωσης του αρχείου προς αναπαραγωγή.",
			decode: "Η αναπαραγωγή ακυρώθηκε είτε λόγω κατεστραμμένου αρχείου, είτε γιατί το αρχείο απαιτεί λειτουργίες που δεν υποστηρίζονται από το πρόγραμμα περιήγησης που χρησιμοποιείτε.",
			source: "Το αρχείο προς αναπαραγωγή δεν ήταν δυνατό να φορτωθεί είτε γιατί υπήρξε σφάλμα στον διακομιστή ή το δίκτυο, είτε γιατί ο τύπος του αρχείου δεν υποστηρίζεται.",
			encrypted: "Το αρχείο προς αναπαραγωγή είναι κρυπτογραφημένo και δεν υπάρχουν τα απαραίτητα κλειδιά αποκρυπτογράφησης.",
			unplayable: "Αυτό το μέσο δεν υποστηρίζεται από το πρόγραμμα αναπαραγωγής.",
			title: "Κάτι πήγε στραβά.",
			unexpected: "Παρουσιάστηκε σφάλμα. Δοκιμάστε ξανά."
		},
		common: {
			empty: "",
			ok: "Κλείσιμο"
		},
		menu: {
			settings: "Ρυθμίσεις",
			quality: "Ποιότητα",
			audio: "Ήχος",
			default: "Προεπιλογή",
			speed: "Ταχύτητα",
			captions: "Λεζάντες",
			playbackRate: "Ρυθμός αναπαραγωγής",
			back: "Πίσω",
			off: "Απενεργοποίηση",
			auto: "Αυτόματα",
			autoWithLabel: "Αυτόματα ({label})",
			subtitles: "Υπότιτλοι"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/es.js
var es_exports = __exportAll({ default: () => es_default });
var es_default;
var init_es = __esmMin((() => {
	es_default = {
		buttons: {
			play: "Reproducir",
			pause: "Pausa",
			replay: "Volver a reproducir",
			mute: "Desactivar el sonido",
			unmute: "Activar el sonido"
		},
		seek: {
			forward: "Avanza {seconds} segundos",
			backward: "Retrocede {seconds} segundos"
		},
		fullscreen: {
			enter: "Pantalla completa",
			exit: "Salir de pantalla completa"
		},
		captions: {
			enable: "Activar subtítulos",
			disable: "Desactivar subtítulos"
		},
		pip: {
			enter: "Imagen sobre imagen",
			exit: "Salir de imagen sobre imagen"
		},
		live: {
			playing: "Reproduciendo en directo",
			seekToEdge: "Ir al directo",
			badge: "Directo"
		},
		cast: {
			start: "Iniciar transmisión",
			stop: "Detener transmisión",
			connecting: "Conectando"
		},
		airplay: {
			start: "Iniciar AirPlay",
			stop: "Detener AirPlay"
		},
		slider: { seek: "Buscar" },
		time: {
			current: "Tiempo reproducido",
			duration: "Duración total",
			remaining: "Tiempo restante",
			elapsedSuffix: "{duration} de tiempo transcurrido",
			durationSuffix: "{duration} de duración",
			remainingSuffix: "Quedan {duration}",
			showElapsed: "Mostrar tiempo transcurrido, {duration}.",
			showDuration: "Mostrar duración, {duration}.",
			showRemaining: "Mostrar tiempo restante, {duration}.",
			toggleElapsed: "Alternar entre el tiempo transcurrido y el tiempo restante.",
			toggleDuration: "Alternar entre la duración y el tiempo restante.",
			position: "{current} de {duration}",
			unknown: "Contenido multimedia no cargado, tiempo desconocido."
		},
		playback: { rate: "Velocidad de reproducción {rate}" },
		volume: {
			mutedValue: "{percent}, silenciado",
			muted: "Silenciado",
			label: "Volumen",
			value: "Volumen {value}"
		},
		status: {
			captionsOn: "Subtítulos activados",
			captionsOff: "Subtítulos desactivados",
			paused: "En pausa",
			playing: "Reproduciendo",
			fullscreen: "Pantalla completa",
			pip: "Imagen en imagen",
			exitPip: "Salir de imagen en imagen",
			seekedTo: "Se ha saltado a {time}"
		},
		container: { label: "Reproductor multimedia" },
		errors: {
			aborted: "Ha interrumpido la reproducción del vídeo.",
			network: "Un error de red ha interrumpido la descarga del vídeo.",
			decode: "La reproducción de vídeo se ha interrumpido por un problema de corrupción de datos o porque el vídeo precisa funciones que su navegador no ofrece.",
			source: "No se ha podido cargar el vídeo debido a un fallo de red o del servidor o porque el formato es incompatible.",
			encrypted: "El material audiovisual está cifrado y no tenemos las claves para descifrarlo.",
			unplayable: "El reproductor no admite este medio.",
			title: "Algo ha salido mal.",
			unexpected: "Se ha producido un error. Inténtalo de nuevo."
		},
		common: {
			empty: "",
			ok: "Cerrar"
		},
		menu: {
			settings: "Configuración",
			quality: "Calidad",
			audio: "Audio",
			default: "Predeterminado",
			speed: "Velocidad",
			captions: "Subtítulos",
			playbackRate: "Velocidad de reproducción",
			back: "Atrás",
			off: "Desactivado",
			auto: "Automático",
			autoWithLabel: "Automático ({label})",
			subtitles: "Subtítulos"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/et.js
var et_exports = __exportAll({ default: () => et_default });
var et_default;
var init_et = __esmMin((() => {
	et_default = {
		buttons: {
			play: "Esita",
			pause: "Paus",
			replay: "Esita uuesti",
			mute: "Vaigista",
			unmute: "Lõpeta vaigistus"
		},
		seek: {
			forward: "Liigu edasi {seconds} sekundit",
			backward: "Liigu tagasi {seconds} sekundit"
		},
		fullscreen: {
			enter: "Täisekraan",
			exit: "Välju täisekraanist"
		},
		captions: {
			enable: "Lülita subtiitrid sisse",
			disable: "Lülita subtiitrid välja"
		},
		pip: {
			enter: "Pilt pildis",
			exit: "Välju funktsioonist pilt pildis"
		},
		live: {
			playing: "Mängib reaalajas",
			seekToEdge: "Mine otseülekande äärele",
			badge: "Otse"
		},
		cast: {
			start: "Alusta ülekandmist",
			stop: "Lõpeta ülekandmine",
			connecting: "Ühendumine"
		},
		airplay: {
			start: "Käivita AirPlay",
			stop: "Peata AirPlay"
		},
		slider: { seek: "Kerimine" },
		time: {
			current: "Praegune aeg",
			duration: "Kestus",
			remaining: "Järelejäänud aeg",
			elapsedSuffix: "{duration} möödunud aega",
			durationSuffix: "{duration} kestust",
			remainingSuffix: "Jäänud {duration}",
			showElapsed: "Kuva möödunud aeg, {duration}.",
			showDuration: "Kuva kestus, {duration}.",
			showRemaining: "Kuva järelejäänud aeg, {duration}.",
			toggleElapsed: "Lülita möödunud ja järelejäänud aja vahel.",
			toggleDuration: "Lülita kestuse ja järelejäänud aja vahel.",
			position: "{current} / {duration}",
			unknown: "Meedium pole laaditud, aeg teadmata."
		},
		playback: { rate: "Taasesituse kiirus {rate}" },
		volume: {
			mutedValue: "{percent}, vaigistatud",
			muted: "Vaigistatud",
			label: "Helitugevus",
			value: "Helitugevus {value}"
		},
		status: {
			captionsOn: "Pealdised sees",
			captionsOff: "Pealdised väljas",
			paused: "Pausitud",
			playing: "Esitamine",
			fullscreen: "Täisekraan",
			pip: "Pilt pildis",
			exitPip: "Välju funktsioonist pilt pildis",
			seekedTo: "Liigutud ajale {time}"
		},
		container: { label: "Meediumipleier" },
		errors: {
			aborted: "Katkestasid taasesituse",
			network: "Võrguvea tõttu nurjus meediumifaili allalaadimine poole pealt.",
			decode: "Meediumifaili taasesitamine katkestati, kuna fail on rikutud või see kasutab funktsiooni, mida sinu brauser ei toeta.",
			source: "Seda meediumifaili ei õnnestunud laadida, kuna serveris või võrgus esines tõrge või kuna vormingut ei toetata.",
			encrypted: "See meediumifail on krüpteeritud ja meil pole dekrüpteerimiseks vajalikku võtit.",
			unplayable: "Pleier ei toeta seda meediat.",
			title: "Midagi läks valesti.",
			unexpected: "Esines viga. Palun proovige uuesti."
		},
		common: {
			empty: "",
			ok: "Sule"
		},
		menu: {
			settings: "Seaded",
			quality: "Kvaliteet",
			audio: "Heli",
			default: "Vaikimisi",
			speed: "Kiirus",
			captions: "Subtiitrid",
			playbackRate: "Taasesituse kiirus",
			back: "Tagasi",
			off: "Väljas",
			auto: "Automaatne",
			autoWithLabel: "Automaatne ({label})",
			subtitles: "Subtiitrid"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/eu.js
var eu_exports = __exportAll({ default: () => eu_default });
var eu_default;
var init_eu = __esmMin((() => {
	eu_default = {
		buttons: {
			play: "Hasi",
			pause: "Gelditu",
			replay: "Berriz hasi",
			mute: "Ixildu",
			unmute: "Soinua jarri"
		},
		seek: {
			forward: "Joan aurrera {seconds} segundo",
			backward: "Joan atzera {seconds} segundo"
		},
		fullscreen: {
			enter: "Pantaila osoa",
			exit: "Irten pantaila osotik"
		},
		captions: {
			enable: "Aktibatu azpitituluak",
			disable: "Desaktibatu azpitituluak"
		},
		pip: {
			enter: "Irudiz-irudi",
			exit: "Irten irudiz-irudiztik"
		},
		live: {
			playing: "Zuzenean erreproduzitzen",
			seekToEdge: "Zuzeneko ertzeraino joan",
			badge: "Zuzenean"
		},
		cast: {
			start: "Hasi emankizuna",
			stop: "Gelditu emankizuna",
			connecting: "Konektatzen"
		},
		airplay: {
			start: "Hasi AirPlay",
			stop: "Gelditu AirPlay"
		},
		slider: { seek: "Bilatu" },
		time: {
			current: "Uneko denbora",
			duration: "Iraupena",
			remaining: "Gelditzen den denbora",
			elapsedSuffix: "{duration} igarotako denbora",
			durationSuffix: "{duration} iraupena",
			remainingSuffix: "Geratzen den {duration}",
			showElapsed: "Erakutsi igarotako denbora, {duration}.",
			showDuration: "Erakutsi iraupena, {duration}.",
			showRemaining: "Erakutsi geratzen den denbora, {duration}.",
			toggleElapsed: "Txandakatu igarotako denboraren eta geratzen den denboraren artean.",
			toggleDuration: "Txandakatu iraupenaren eta geratzen den denboraren artean.",
			position: "{current} / {duration}",
			unknown: "Multimedia ez da kargatu, ordu ezezaguna."
		},
		playback: { rate: "Abiadura {rate}" },
		volume: {
			mutedValue: "{percent}, isilarazia",
			muted: "Isilarazia",
			label: "Bolumena",
			value: "Bolumena {value}"
		},
		status: {
			captionsOn: "Oharrak aktibo",
			captionsOff: "Oharrak ez aktibo",
			paused: "Geldituta",
			playing: "Erreproduzitzen",
			fullscreen: "Pantaila osoa",
			pip: "Irudiz irudi",
			exitPip: "Irten irudiz irudiztik",
			seekedTo: "{time} denborara jauzi egin da"
		},
		container: { label: "Multimedia-erreproduzitzailea" },
		errors: {
			aborted: "Bertan behera utzi duzu",
			network: "Sare errore batek deskargak huts egitea eragin du.",
			decode: "Bertan behera gelditu da fitxategia ondo ez dagoelako edo zure nabigatzailean erabili ezin diren ezaugarriak dituelako.",
			source: "Media ezin izan da kargatu, zerbitzariak edo sareak huts egin duelako edo formatu horretako media erabili ezin delako.",
			encrypted: "Media zifratuta dago eta ez ditugu beharrezko gakoak.",
			unplayable: "Erreproduzitzaileak ez du media hau onartzen.",
			title: "Zerbait gaizki joan da.",
			unexpected: "Errore bat gertatu da. Saiatu berriro."
		},
		common: {
			empty: "",
			ok: "Itxi"
		},
		menu: {
			settings: "Ezarpenak",
			quality: "Kalitatea",
			audio: "Audioa",
			default: "Lehenetsia",
			speed: "Abiadura",
			captions: "Azpitituluak",
			playbackRate: "Erreprodukzio-abiadura",
			back: "Atzera",
			off: "Desaktibatuta",
			auto: "Automatikoa",
			autoWithLabel: "Automatikoa ({label})",
			subtitles: "Azpitituluak"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/fa.js
var fa_exports = __exportAll({ default: () => fa_default });
var fa_default;
var init_fa = __esmMin((() => {
	fa_default = {
		buttons: {
			play: "پخش",
			pause: "توقف",
			replay: "پخش مجدد",
			mute: "بی‌صدا",
			unmute: "صدادار"
		},
		seek: {
			forward: "{seconds} ثانیه بعد",
			backward: "{seconds} ثانیه قبل"
		},
		fullscreen: {
			enter: "تمام‌صفحه",
			exit: "خروج از تمام‌صفحه"
		},
		captions: {
			enable: "فعال‌سازی زیرنویس",
			disable: "غیرفعال‌سازی زیرنویس"
		},
		pip: {
			enter: "تصویر در تصویر",
			exit: "خروج از حالت تصویر در تصویر"
		},
		live: {
			playing: "پخش زنده",
			seekToEdge: "رفتن به پخش زنده",
			badge: "زنده"
		},
		cast: {
			start: "شروع پخش به تلویزیون",
			stop: "توقف پخش به تلویزیون",
			connecting: "در حال اتصال"
		},
		airplay: {
			start: "شروع AirPlay",
			stop: "توقف AirPlay"
		},
		slider: { seek: "جستجو" },
		time: {
			current: "زمان فعلی",
			duration: "مدت",
			remaining: "زمان باقی‌مانده",
			elapsedSuffix: "{duration} زمان سپری‌شده",
			durationSuffix: "{duration} مدت‌زمان",
			remainingSuffix: "{duration} باقی‌مانده",
			showElapsed: "نمایش زمان سپری‌شده, {duration}.",
			showDuration: "نمایش مدت, {duration}.",
			showRemaining: "نمایش زمان باقی‌مانده, {duration}.",
			toggleElapsed: "تغییر بین زمان سپری‌شده و زمان باقی‌مانده.",
			toggleDuration: "تغییر بین مدت‌زمان و زمان باقی‌مانده.",
			position: "{current} از {duration}",
			unknown: "رسانه بارگذاری نشده، زمان نامشخص."
		},
		playback: { rate: "سرعت پخش {rate}" },
		volume: {
			mutedValue: "{percent}, بی‌صدا",
			muted: "بی‌صدا",
			label: "صدا",
			value: "صدا {value}"
		},
		status: {
			captionsOn: "توضیحات روشن",
			captionsOff: "توضیحات خاموش",
			paused: "متوقف شده",
			playing: "در حال پخش",
			fullscreen: "تمام‌صفحه",
			pip: "تصویر در تصویر",
			exitPip: "خروج از حالت تصویر در تصویر",
			seekedTo: "پرش به {time}"
		},
		container: { label: "پخش‌کننده رسانه" },
		errors: {
			aborted: "شما پخش رسانه را قطع نمودید",
			network: "وقوع مشکلی در شبکه باعث اختلال در دانلود رسانه شد.",
			decode: "پخش رسانه به‌علت اشکال در آن یا عدم پشتیبانی مرورگر شما قطع شد.",
			source: "رسانه قابل بارگیری نیست. ممکن است مشکلی در شبکه یا سرور رخ داده باشد یا قالب رسانه در دستگاه شما پشتیبانی نشود.",
			encrypted: "این رسانه رمزنگاری شده‌است و کلیدهای رمزگشایی آن موجود نیست.",
			unplayable: "این رسانه توسط پخش‌کننده پشتیبانی نمی‌شود.",
			title: "مشکلی پیش آمد.",
			unexpected: "خطایی رخ داد. لطفاً دوباره امتحان کنید."
		},
		common: {
			empty: "",
			ok: "بستن"
		},
		menu: {
			settings: "تنظیمات",
			quality: "کیفیت",
			audio: "صدا",
			default: "پیش‌فرض",
			speed: "سرعت",
			captions: "زیرنویس‌ها",
			playbackRate: "سرعت پخش",
			back: "بازگشت",
			off: "خاموش",
			auto: "خودکار",
			autoWithLabel: "خودکار ({label})",
			subtitles: "زیرنویس‌ها"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/fi.js
var fi_exports = __exportAll({ default: () => fi_default });
var fi_default;
var init_fi = __esmMin((() => {
	fi_default = {
		buttons: {
			play: "Toista",
			pause: "Keskeytä toisto",
			replay: "Toista uudelleen",
			mute: "Mykistä",
			unmute: "Poista mykistys"
		},
		seek: {
			forward: "Hyppää eteenpäin {seconds} sekuntia",
			backward: "Hyppää taaksepäin {seconds} sekuntia"
		},
		fullscreen: {
			enter: "Koko näytön tila",
			exit: "Poistu koko näytöltä"
		},
		captions: {
			enable: "Ota tekstitykset käyttöön",
			disable: "Poista tekstitykset käytöstä"
		},
		pip: {
			enter: "Kuva kuvassa -tila",
			exit: "Poistu kuva kuvassa -tilasta"
		},
		live: {
			playing: "Toistetaan livenä",
			seekToEdge: "Siirry liveen",
			badge: "Live"
		},
		cast: {
			start: "Aloita lähetys",
			stop: "Lopeta lähetys",
			connecting: "Yhdistetään"
		},
		airplay: {
			start: "Käynnistä AirPlay",
			stop: "Pysäytä AirPlay"
		},
		slider: { seek: "Kelaa" },
		time: {
			current: "Tämänhetkinen aika",
			duration: "Kokonaiskesto",
			remaining: "Jäljellä oleva aika",
			elapsedSuffix: "{duration} kulunutta aikaa",
			durationSuffix: "{duration} kesto",
			remainingSuffix: "{duration} jäljellä",
			showElapsed: "Näytä kulunut aika, {duration}.",
			showDuration: "Näytä kesto, {duration}.",
			showRemaining: "Näytä jäljellä oleva aika, {duration}.",
			toggleElapsed: "Vaihda kuluneen ja jäljellä olevan ajan välillä.",
			toggleDuration: "Vaihda keston ja jäljellä olevan ajan välillä.",
			position: "{current} / {duration}",
			unknown: "Mediaa ei ole ladattu, aika ei ole tiedossa."
		},
		playback: { rate: "Toistonopeus {rate}" },
		volume: {
			mutedValue: "{percent}, mykistetty",
			muted: "Mykistetty",
			label: "Äänenvoimakkuus",
			value: "Äänenvoimakkuus {value}"
		},
		status: {
			captionsOn: "Tekstitys päällä",
			captionsOff: "Tekstitys pois",
			paused: "Keskeytetty",
			playing: "Toistetaan",
			fullscreen: "Koko näyttö",
			pip: "Kuva kuvassa",
			exitPip: "Poistu kuva kuvassa -tilasta",
			seekedTo: "Siirrytty kohtaan {time}"
		},
		container: { label: "Mediasoitin" },
		errors: {
			aborted: "Olet keskeyttänyt videotoiston",
			network: "Verkkovirhe keskeytti videon latauksen.",
			decode: "Videon toisto keskeytyi, koska videotiedosto on vioittunut tai käyttää toimintoja, joita selaimesi ei tue.",
			source: "Videon lataus ei onnistunut joko palvelin- tai verkkovirheestä tai väärästä formaatista johtuen.",
			encrypted: "Media on salattu eikä siihen ole purkuavaimia.",
			unplayable: "Soitin ei tue tätä mediaa.",
			title: "Jotain meni pieleen.",
			unexpected: "Tapahtui virhe. Yritä uudelleen."
		},
		common: {
			empty: "",
			ok: "OK"
		},
		menu: {
			settings: "Asetukset",
			quality: "Laatu",
			audio: "Ääni",
			default: "Oletus",
			speed: "Nopeus",
			captions: "Tekstitykset",
			playbackRate: "Toistonopeus",
			back: "Takaisin",
			off: "Pois",
			auto: "Automaattinen",
			autoWithLabel: "Automaattinen ({label})",
			subtitles: "Tekstitykset"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/fr.js
var fr_exports = __exportAll({ default: () => fr_default });
var fr_default;
var init_fr = __esmMin((() => {
	fr_default = {
		buttons: {
			play: "Lecture",
			pause: "Pause",
			replay: "Revoir",
			mute: "Mettre en sourdine",
			unmute: "Activer le son"
		},
		seek: {
			forward: "Avancer de {seconds} secondes",
			backward: "Reculer de {seconds} secondes"
		},
		fullscreen: {
			enter: "Plein écran",
			exit: "Quitter le plein écran"
		},
		captions: {
			enable: "Activer les sous-titres",
			disable: "Désactiver les sous-titres"
		},
		pip: {
			enter: "Image dans l'image",
			exit: "Quitter le mode image dans l'image"
		},
		live: {
			playing: "Lecture en direct",
			seekToEdge: "Aller au direct",
			badge: "En direct"
		},
		cast: {
			start: "Démarrer la diffusion",
			stop: "Arrêter la diffusion",
			connecting: "Connexion"
		},
		airplay: {
			start: "Démarrer AirPlay",
			stop: "Arrêter AirPlay"
		},
		slider: { seek: "Barre de lecture" },
		time: {
			current: "Temps actuel",
			duration: "Durée",
			remaining: "Temps restant",
			elapsedSuffix: "{duration} de temps écoulé",
			durationSuffix: "{duration} de durée",
			remainingSuffix: "Il reste {duration}",
			showElapsed: "Afficher le temps écoulé, {duration}.",
			showDuration: "Afficher la durée, {duration}.",
			showRemaining: "Afficher le temps restant, {duration}.",
			toggleElapsed: "Basculer entre le temps écoulé et le temps restant.",
			toggleDuration: "Basculer entre la durée et le temps restant.",
			position: "{current} de {duration}",
			unknown: "Média non chargé, durée inconnue."
		},
		playback: { rate: "Vitesse de lecture {rate}" },
		volume: {
			mutedValue: "{percent}, son coupé",
			muted: "Son coupé",
			label: "Niveau de volume",
			value: "Niveau de volume {value}"
		},
		status: {
			captionsOn: "Sous-titres activés",
			captionsOff: "Sous-titres désactivés",
			paused: "En pause",
			playing: "Lecture en cours",
			fullscreen: "Plein écran",
			pip: "Image dans l’image",
			exitPip: "Quitter l’image dans l’image",
			seekedTo: "Position de lecture : {time}"
		},
		container: { label: "Lecteur multimédia" },
		errors: {
			aborted: "Vous avez interrompu la lecture de la vidéo.",
			network: "Une erreur de réseau a interrompu le téléchargement de la vidéo.",
			decode: "La lecture de la vidéo a été interrompue à cause d'un problème de corruption ou parce que la vidéo utilise des fonctionnalités non prises en charge par votre navigateur.",
			source: "Cette vidéo n'a pas pu être chargée, soit parce que le serveur ou le réseau a échoué ou parce que le format n'est pas reconnu.",
			encrypted: "Le média est chiffré et nous n'avons pas les clés pour le déchiffrer.",
			unplayable: "Ce média n'est pas pris en charge par le lecteur.",
			title: "Une erreur s’est produite.",
			unexpected: "Une erreur s’est produite. Veuillez réessayer."
		},
		common: {
			empty: "",
			ok: "Fermer"
		},
		menu: {
			settings: "Paramètres",
			quality: "Qualité",
			audio: "Audio",
			default: "Par défaut",
			speed: "Vitesse",
			captions: "Sous-titres",
			playbackRate: "Vitesse de lecture",
			back: "Retour",
			off: "Désactivé",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Sous-titres"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/gd.js
var gd_exports = __exportAll({ default: () => gd_default });
var gd_default;
var init_gd = __esmMin((() => {
	gd_default = {
		buttons: {
			play: "Cluich",
			pause: "Cuir ’na stad",
			replay: "Cluich a-rithist",
			mute: "Mùch",
			unmute: "Dì-mhùch"
		},
		seek: {
			forward: "Gluais air adhart {seconds} diog",
			backward: "Gluais air ais {seconds} diog"
		},
		fullscreen: {
			enter: "Làn-sgrìn",
			exit: "Fàg làn-sgrìn"
		},
		captions: {
			enable: "Cuir capsaidean air",
			disable: "Toir capsaidean dheth"
		},
		pip: {
			enter: "Dealbh beag anns a’ dealbh mhòr",
			exit: "Fàg dealbh beag anns a’ dealbh mhòr"
		},
		live: {
			playing: "A’ cluich beò",
			seekToEdge: "Tèarmann gu beò",
			badge: "Beò"
		},
		cast: {
			start: "Tòisich air tar-chur",
			stop: "Cuir stad air tar-chur",
			connecting: "A’ ceangal"
		},
		airplay: {
			start: "Tòisich AirPlay",
			stop: "Cuir stad air AirPlay"
		},
		slider: { seek: "Lorg" },
		time: {
			current: "An ùine làithreach",
			duration: "Faide",
			remaining: "An ùine air fhàgail",
			elapsedSuffix: "{duration} den ùine a chaidh seachad",
			durationSuffix: "{duration} de dh’fhaid",
			remainingSuffix: "{duration} air fhàgail",
			showElapsed: "Seall an ùine a chaidh seachad, {duration}.",
			showDuration: "Seall an ùine iomlan, {duration}.",
			showRemaining: "Seall an ùine air fhàgail, {duration}.",
			toggleElapsed: "Toglaich eadar an ùine a chaidh seachad agus an ùine air fhàgail.",
			toggleDuration: "Toglaich eadar an fhaid agus an ùine air fhàgail.",
			position: "{current} à {duration}",
			unknown: "Cha deach na meadhanan a luchdadh, àm neo-aithnichte."
		},
		playback: { rate: "Reat cluich {rate}" },
		volume: {
			mutedValue: "{percent}, air mùchadh",
			muted: "Air mùchadh",
			label: "Àirde na fuaime",
			value: "Àirde na fuaime {value}"
		},
		status: {
			captionsOn: "Caipseanan air",
			captionsOff: "Caipseanan dheth",
			paused: "Air stad",
			playing: "A’ cluich",
			fullscreen: "Làn-sgrìn",
			pip: "Dealbh beag anns a’ dealbh mhòr",
			exitPip: "Fàg dealbh beag",
			seekedTo: "Air a leum gu {time}"
		},
		container: { label: "Cluicheadair mheadhanan" },
		errors: {
			aborted: "Sguir thu de chluich a’ mheadhain",
			network: "Cha deach leinn an còrr dhen mheadhan a luchdadh a-nuas ri linn mearachd lìonraidh.",
			decode: "Sguir sinn de chluich a’ mheadhain – dh’fhaoidte gu bheil e coirbte no gu bheil gleus aig a’ mheadhan nach cuir am brabhsair taic ris.",
			source: "Cha b’ urrainn dhuinn am meadhan a luchdadh – dh’fhaoidte gun do dh’fhàillig leis an fhrithealaiche no an lìonra no nach cuir sinn taic ris an fhòrmat.",
			encrypted: "Tha am meadhan crioptaichte ’s chan eil iuchair dì-chrioptachaidh againn dha.",
			unplayable: "Cha toir an cluicheadair taic dhan mheadhan seo.",
			title: "Chaidh rudeigin ceàrr.",
			unexpected: "Thachair mearachd. Feuch ris a-rithist."
		},
		common: {
			empty: "",
			ok: "Dùin"
		},
		menu: {
			settings: "Roghainnean",
			quality: "Càileachd",
			audio: "Fuaim",
			default: "Bunaiteach",
			speed: "Astar",
			captions: "Caipseanan",
			playbackRate: "Reat cluich",
			back: "Air ais",
			off: "Dheth",
			auto: "Fèin-obrachail",
			autoWithLabel: "Fèin-obrachail ({label})",
			subtitles: "Fo-thiotalan"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/gl.js
var gl_exports = __exportAll({ default: () => gl_default });
var gl_default;
var init_gl = __esmMin((() => {
	gl_default = {
		buttons: {
			play: "Reproducir",
			pause: "Pausa",
			replay: "Repetir",
			mute: "Silenciar",
			unmute: "Son activado"
		},
		seek: {
			forward: "Avanzar {seconds} segundos",
			backward: "Retroceder {seconds} segundos"
		},
		fullscreen: {
			enter: "Pantalla completa",
			exit: "Saír da pantalla completa"
		},
		captions: {
			enable: "Activar subtítulos",
			disable: "Desactivar subtítulos"
		},
		pip: {
			enter: "Imaxe en imaxe",
			exit: "Saír de imaxe en imaxe"
		},
		live: {
			playing: "Reproducindo en directo",
			seekToEdge: "Ir ao directo",
			badge: "En directo"
		},
		cast: {
			start: "Iniciar emisión",
			stop: "Deter emisión",
			connecting: "Conectando"
		},
		airplay: {
			start: "Iniciar AirPlay",
			stop: "Deter AirPlay"
		},
		slider: { seek: "Buscar" },
		time: {
			current: "Tempo reproducido",
			duration: "Duración",
			remaining: "Tempo restante",
			elapsedSuffix: "{duration} de tempo transcorrido",
			durationSuffix: "{duration} de duración",
			remainingSuffix: "Quedan {duration}",
			showElapsed: "Amosar tempo transcorrido, {duration}.",
			showDuration: "Amosar duración, {duration}.",
			showRemaining: "Amosar tempo restante, {duration}.",
			toggleElapsed: "Alternar entre o tempo transcorrido e o tempo restante.",
			toggleDuration: "Alternar entre a duración e o tempo restante.",
			position: "{current} de {duration}",
			unknown: "Contido multimedia non cargado, tempo descoñecido."
		},
		playback: { rate: "Velocidade de reprodución {rate}" },
		volume: {
			mutedValue: "{percent}, silenciado",
			muted: "Silenciado",
			label: "Nivel do volume",
			value: "Nivel do volume {value}"
		},
		status: {
			captionsOn: "Subtítulos activados",
			captionsOff: "Subtítulos desactivados",
			paused: "En pausa",
			playing: "Reproducindo",
			fullscreen: "Pantalla completa",
			pip: "Imaxe en imaxe",
			exitPip: "Saír de imaxe en imaxe",
			seekedTo: "Saltouse a {time}"
		},
		container: { label: "Reprodutor multimedia" },
		errors: {
			aborted: "Vostede interrompeu a reprodución do medio.",
			network: "Un erro de rede interrompeu a descarga do medio.",
			decode: "Interrompeuse a reprodución do medio por mor dun problema de estragamento dos datos ou porque o medio precisa funcións que o seu navegador non ofrece.",
			source: "Non foi posíbel cargar o medio por mor dun fallo de rede ou do servidor ou porque o formato non é compatíbel.",
			encrypted: "O medio está cifrado e non temos as chaves para descifralo.",
			unplayable: "O reprodutor non admite este medio.",
			title: "Algo saíu mal.",
			unexpected: "Produciuse un erro. Por favor, ténteo de novo."
		},
		common: {
			empty: "",
			ok: "Pechar"
		},
		menu: {
			settings: "Axustes",
			quality: "Calidade",
			audio: "Son",
			default: "Predeterminado",
			speed: "Velocidade",
			captions: "Subtítulos para xordos",
			playbackRate: "Velocidade de reprodución",
			back: "Atrás",
			off: "Desactivado",
			auto: "Automático",
			autoWithLabel: "Automático ({label})",
			subtitles: "Subtítulos"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/he.js
var he_exports = __exportAll({ default: () => he_default });
var he_default;
var init_he = __esmMin((() => {
	he_default = {
		buttons: {
			play: "נַגֵּן",
			pause: "השהה",
			replay: "נַגֵּן שוב",
			mute: "השתק",
			unmute: "בטל השתקה"
		},
		seek: {
			forward: "דילוג קדימה {seconds} שניות",
			backward: "דילוג אחורה {seconds} שניות"
		},
		fullscreen: {
			enter: "מסך מלא",
			exit: "יציאה ממסך מלא"
		},
		captions: {
			enable: "הפעל כתוביות",
			disable: "כבה כתוביות"
		},
		pip: {
			enter: "תמונה בתוך תמונה",
			exit: "יציאה מתמונה בתוך תמונה"
		},
		live: {
			playing: "משדר חי",
			seekToEdge: "עבור לשידור חי",
			badge: "שידור חי"
		},
		cast: {
			start: "התחל שידור",
			stop: "עצור שידור",
			connecting: "מתחבר"
		},
		airplay: {
			start: "הפעלת AirPlay",
			stop: "עצירת AirPlay"
		},
		slider: { seek: "חיפוש" },
		time: {
			current: "זמן נוכחי",
			duration: "זמן כולל",
			remaining: "זמן נותר",
			elapsedSuffix: "{duration} זמן שחלף",
			durationSuffix: "{duration} משך זמן",
			remainingSuffix: "נותרו {duration}",
			showElapsed: "הצג זמן שחלף, {duration}.",
			showDuration: "הצג משך, {duration}.",
			showRemaining: "הצג זמן שנותר, {duration}.",
			toggleElapsed: "החלף בין הזמן שחלף לזמן שנותר.",
			toggleDuration: "החלף בין משך הזמן לזמן שנותר.",
			position: "{current} מתוך {duration}",
			unknown: "המדיה לא נטענה, זמן לא ידוע."
		},
		playback: { rate: "קצב ניגון {rate}" },
		volume: {
			mutedValue: "{percent}, מושתק",
			muted: "מושתק",
			label: "עוצמת קול",
			value: "עוצמת קול {value}"
		},
		status: {
			captionsOn: "כיתובים פועלים",
			captionsOff: "כיתובים כבויים",
			paused: "מושהה",
			playing: "מתנגן",
			fullscreen: "מסך מלא",
			pip: "תמונה בתוך תמונה",
			exitPip: "יציאה מתמונה בתוך תמונה",
			seekedTo: "דילוג אל {time}"
		},
		container: { label: "נגן מדיה" },
		errors: {
			aborted: "ביטלת את השמעת המדיה",
			network: "שגיאת רשת גרמה להורדת המדיה להיכשל באמצע.",
			decode: "השמעת המדיה בוטלה בשל בעית השחטת מידע או מכיוון שהמדיה עשתה שימוש בתכונות שהדפדפן שלך לא תמך בהן.",
			source: "לא ניתן לטעון את המדיה, או מכיוון שהרשת או השרת כשלו או מכיוון שהפורמט אינו נתמך.",
			encrypted: "המדיה מוצפנת ואין בידינו את המפתח כדי לפענח אותה.",
			unplayable: "המדיה הזו אינה נתמכת על ידי הנגן.",
			title: "אירעה שגיאה.",
			unexpected: "אירעה שגיאה. אנא נסה שוב."
		},
		common: {
			empty: "",
			ok: "סְגוֹר"
		},
		menu: {
			settings: "הגדרות",
			quality: "איכות",
			audio: "שמע",
			default: "ברירת מחדל",
			speed: "מהירות",
			captions: "כתוביות",
			playbackRate: "קצב ניגון",
			back: "חזרה",
			off: "כבוי",
			auto: "אוטומטי",
			autoWithLabel: "אוטומטי ({label})",
			subtitles: "כתוביות"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/hi.js
var hi_exports = __exportAll({ default: () => hi_default });
var hi_default;
var init_hi = __esmMin((() => {
	hi_default = {
		buttons: {
			play: "चलाएँ",
			pause: "रोकें",
			replay: "फिर से चलाएँ",
			mute: "म्यूट करें",
			unmute: "अनम्यूट करें"
		},
		seek: {
			forward: "{seconds} सेकंड आगे बढ़ें",
			backward: "{seconds} सेकंड पीछे जाएं"
		},
		fullscreen: {
			enter: "फ़ुल स्क्रीन",
			exit: "पूर्ण स्क्रीन से बाहर"
		},
		captions: {
			enable: "कैप्शन चालू करें",
			disable: "कैप्शन बंद करें"
		},
		pip: {
			enter: "पिक्चर-इन-पिक्चर",
			exit: "पिक्चर-इन-पिक्चर से बाहर निकलें"
		},
		live: {
			playing: "लाइव चल रहा है",
			seekToEdge: "लाइव पर जाएँ",
			badge: "लाइव"
		},
		cast: {
			start: "कास्टिंग शुरू करें",
			stop: "कास्टिंग बंद करें",
			connecting: "कनेक्ट हो रहा है"
		},
		airplay: {
			start: "AirPlay शुरू करें",
			stop: "AirPlay रोकें"
		},
		slider: { seek: "खोजें" },
		time: {
			current: "वर्तमान समय",
			duration: "अवधि",
			remaining: "शेष समय",
			elapsedSuffix: "{duration} बीता समय",
			durationSuffix: "{duration} अवधि",
			remainingSuffix: "{duration} शेष",
			showElapsed: "बीता समय दिखाएँ, {duration}.",
			showDuration: "अवधि दिखाएँ, {duration}.",
			showRemaining: "शेष समय दिखाएँ, {duration}.",
			toggleElapsed: "बीते समय और शेष समय के बीच टॉगल करें।",
			toggleDuration: "अवधि और शेष समय के बीच टॉगल करें।",
			position: "{duration} में से {current}",
			unknown: "मीडिया लोड नहीं हुआ, समय अज्ञात है।"
		},
		playback: { rate: "चलाने की दर {rate}" },
		volume: {
			mutedValue: "{percent}, म्यूट",
			muted: "म्यूट",
			label: "वॉल्यूम",
			value: "वॉल्यूम {value}"
		},
		status: {
			captionsOn: "कैप्शन चालू",
			captionsOff: "कैप्शन बंद",
			paused: "रोका गया",
			playing: "चल रहा है",
			fullscreen: "पूर्ण स्क्रीन",
			pip: "पिक्चर में पिक्चर",
			exitPip: "पिक्चर में पिक्चर से बाहर",
			seekedTo: "{time} पर पहुँचा"
		},
		container: { label: "मीडिया प्लेयर" },
		errors: {
			aborted: "आपने मीडिया प्लेबैक को रोक दिया",
			network: "एक नेटवर्क त्रुटि के कारण मीडिया डाउनलोड आंशिक रूप से विफल हो गया।",
			decode: "मीडिया प्लेबैक निरस्त कर दिया गया, कारण: दूषण की समस्या या मीडिया ने उन सुविधाओं का उपयोग किया था जिनका आपके ब्राउज़र ने समर्थन नहीं किया।",
			source: "मीडिया लोड नहीं किया जा सका, या तो सर्वर या नेटवर्क विफल होने के कारण या प्रारूप समर्थित नहीं होने के कारण।",
			encrypted: "मीडिया एन्क्रिप्टेड है और हमारे पास इसे डिक्रिप्ट करने की चाबी नहीं है।",
			unplayable: "यह मीडिया प्लेयर द्वारा समर्थित नहीं है।",
			title: "कुछ गलत हुआ।",
			unexpected: "एक त्रुटि हुई। कृपया पुनः प्रयास करें।"
		},
		common: {
			empty: "",
			ok: "बंद करें"
		},
		menu: {
			settings: "सेटिंग्स",
			quality: "रेज़ोल्यूशन",
			audio: "ऑडियो",
			default: "डिफ़ॉल्ट",
			speed: "गति",
			captions: "कैप्शन",
			playbackRate: "प्लेबैक दर",
			back: "वापस",
			off: "बंद",
			auto: "ऑटो",
			autoWithLabel: "ऑटो ({label})",
			subtitles: "उपशीर्षक"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/hr.js
var hr_exports = __exportAll({ default: () => hr_default });
var hr_default;
var init_hr = __esmMin((() => {
	hr_default = {
		buttons: {
			play: "Pusti",
			pause: "Pauza",
			replay: "Ponovi",
			mute: "Prigušen",
			unmute: "Ne-prigušen"
		},
		seek: {
			forward: "Preskoči naprijed {seconds} sekundi",
			backward: "Preskoči unatrag {seconds} sekundi"
		},
		fullscreen: {
			enter: "Puni ekran",
			exit: "Izađi iz cijelog zaslona"
		},
		captions: {
			enable: "Uključi titlove",
			disable: "Isključi titlove"
		},
		pip: {
			enter: "Slika u slici",
			exit: "Izađi iz slike u slici"
		},
		live: {
			playing: "Reprodukcija uživo",
			seekToEdge: "Prijeđi na live",
			badge: "Uživo"
		},
		cast: {
			start: "Pokreni emitiranje",
			stop: "Zaustavi emitiranje",
			connecting: "Povezivanje"
		},
		airplay: {
			start: "Pokreni AirPlay",
			stop: "Zaustavi AirPlay"
		},
		slider: { seek: "Premotavanje" },
		time: {
			current: "Trenutno vrijeme",
			duration: "Vrijeme trajanja",
			remaining: "Preostalo vrijeme",
			elapsedSuffix: "{duration} proteklog vremena",
			durationSuffix: "{duration} trajanja",
			remainingSuffix: "Preostalo {duration}",
			showElapsed: "Prikaži proteklo vrijeme, {duration}.",
			showDuration: "Prikaži trajanje, {duration}.",
			showRemaining: "Prikaži preostalo vrijeme, {duration}.",
			toggleElapsed: "Prebacivanje između proteklog i preostalog vremena.",
			toggleDuration: "Prebacivanje između trajanja i preostalog vremena.",
			position: "{current} od {duration}",
			unknown: "Medijski sadržaj nije učitan, vrijeme nije poznato."
		},
		playback: { rate: "Stopa reprodukcije {rate}" },
		volume: {
			mutedValue: "{percent}, utišano",
			muted: "Utišano",
			label: "Glasnoća",
			value: "Glasnoća {value}"
		},
		status: {
			captionsOn: "Titlovi uključeni",
			captionsOff: "Titlovi isključeni",
			paused: "Pauzirano",
			playing: "Reproducira se",
			fullscreen: "Cijeli zaslon",
			pip: "Slika u slici",
			exitPip: "Izađi iz slike u slici",
			seekedTo: "Premotano na {time}"
		},
		container: { label: "Medijski reproduktor" },
		errors: {
			aborted: "Isključili ste reprodukciju videa.",
			network: "Video se prestao preuzimati zbog greške na mreži.",
			decode: "Reprodukcija videa je zaustavljenja zbog greške u formatu ili zbog verzije vašeg pretraživača.",
			source: "Video se ne može reproducirati zbog servera, greške u mreži ili je format ne podržan.",
			encrypted: "Medij je šifriran i nema ključeva za dešifriranje.",
			unplayable: "Reproduktor ne podržava ovaj medij.",
			title: "Nešto je pošlo po zlu.",
			unexpected: "Došlo je do pogreške. Pokušajte ponovo."
		},
		common: {
			empty: "",
			ok: "Zatvori"
		},
		menu: {
			settings: "Postavke",
			quality: "Kvaliteta",
			audio: "Zvuk",
			default: "Zadano",
			speed: "Brzina",
			captions: "Titlovi",
			playbackRate: "Brzina reprodukcije",
			back: "Natrag",
			off: "Isključeno",
			auto: "Automatski",
			autoWithLabel: "Automatski ({label})",
			subtitles: "Titlovi"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/hu.js
var hu_exports = __exportAll({ default: () => hu_default });
var hu_default;
var init_hu = __esmMin((() => {
	hu_default = {
		buttons: {
			play: "Lejátszás",
			pause: "Szünet",
			replay: "Visszajátszás",
			mute: "Némítás",
			unmute: "Némítás kikapcsolva"
		},
		seek: {
			forward: "Ugrás előre {seconds} másodpercet",
			backward: "Ugrás vissza {seconds} másodpercet"
		},
		fullscreen: {
			enter: "Teljes képernyő",
			exit: "Kilépés teljes képernyőből"
		},
		captions: {
			enable: "Feliratok bekapcsolása",
			disable: "Feliratok kikapcsolása"
		},
		pip: {
			enter: "Kép a képben",
			exit: "Kilépés kép a képben módból"
		},
		live: {
			playing: "Élő adás",
			seekToEdge: "Ugrás az élő adáshoz",
			badge: "Élő"
		},
		cast: {
			start: "Vetítés indítása",
			stop: "Vetítés leállítása",
			connecting: "Csatlakozás"
		},
		airplay: {
			start: "AirPlay indítása",
			stop: "AirPlay leállítása"
		},
		slider: { seek: "Teke" },
		time: {
			current: "Aktuális időpont",
			duration: "Hossz",
			remaining: "Hátralévő idő",
			elapsedSuffix: "{duration} eltelt idő",
			durationSuffix: "{duration} időtartam",
			remainingSuffix: "{duration} van hátra",
			showElapsed: "Eltelt idő megjelenítése, {duration}.",
			showDuration: "Időtartam megjelenítése, {duration}.",
			showRemaining: "Hátralévő idő megjelenítése, {duration}.",
			toggleElapsed: "Váltás az eltelt és a hátralévő idő között.",
			toggleDuration: "Váltás az időtartam és a hátralévő idő között.",
			position: "{current} / {duration}",
			unknown: "A média nem töltődött be, ismeretlen hossz."
		},
		playback: { rate: "Lejátszási sebesség {rate}" },
		volume: {
			mutedValue: "{percent}, némítva",
			muted: "Némítva",
			label: "Hangerő",
			value: "Hangerő {value}"
		},
		status: {
			captionsOn: "Feliratok bekapcsolva",
			captionsOff: "Feliratok kikapcsolva",
			paused: "Szüneteltetve",
			playing: "Lejátszás",
			fullscreen: "Teljes képernyő",
			pip: "Kép a képben",
			exitPip: "Kilépés kép a képben módból",
			seekedTo: "Ugrás ide: {time}"
		},
		container: { label: "Médialejátszó" },
		errors: {
			aborted: "Leállította a lejátszást",
			network: "Hálózati hiba miatt a videó részlegesen töltődött le.",
			decode: "A lejátszás adatsérülés miatt leállt, vagy a videó egyes tulajdonságait a böngészője nem támogatja.",
			source: "A videó nem tölthető be hálózati vagy kiszolgálói hiba miatt, vagy a formátuma nem támogatott.",
			encrypted: "A média titkosítva van és nincsenek kulcsok a visszafejtéshez.",
			unplayable: "A lejátszó nem támogatja ezt a médiát.",
			title: "Valami hiba történt.",
			unexpected: "Hiba történt. Kérjük, próbálja újra."
		},
		common: {
			empty: "",
			ok: "Bezárás"
		},
		menu: {
			settings: "Beállítások",
			quality: "Minőség",
			audio: "Hang",
			default: "Alapértelmezett",
			speed: "Sebesség",
			captions: "Feliratok",
			playbackRate: "Lejátszási sebesség",
			back: "Vissza",
			off: "Ki",
			auto: "Automatikus",
			autoWithLabel: "Automatikus ({label})",
			subtitles: "Feliratok"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/id.js
var id_exports = __exportAll({ default: () => id_default });
var id_default;
var init_id = __esmMin((() => {
	id_default = {
		buttons: {
			play: "Putar",
			pause: "Jeda",
			replay: "Putar ulang",
			mute: "Bisukan",
			unmute: "Bunyikan"
		},
		seek: {
			forward: "Maju {seconds} detik",
			backward: "Mundur {seconds} detik"
		},
		fullscreen: {
			enter: "Masuk layar penuh",
			exit: "Keluar layar penuh"
		},
		captions: {
			enable: "Aktifkan teks",
			disable: "Nonaktifkan teks"
		},
		pip: {
			enter: "Masuk mode mini",
			exit: "Keluar dari mode mini"
		},
		live: {
			playing: "Sedang diputar langsung",
			seekToEdge: "Ke siaran langsung",
			badge: "Langsung"
		},
		cast: {
			start: "Mulai transmisi",
			stop: "Hentikan transmisi",
			connecting: "Menghubungkan"
		},
		airplay: {
			start: "Mulai AirPlay",
			stop: "Hentikan AirPlay"
		},
		slider: { seek: "Cari" },
		time: {
			current: "Waktu saat ini",
			duration: "Durasi",
			remaining: "Waktu tersisa",
			elapsedSuffix: "{duration} waktu berlalu",
			durationSuffix: "{duration} durasi",
			remainingSuffix: "{duration} tersisa",
			showElapsed: "Tampilkan waktu berlalu, {duration}.",
			showDuration: "Tampilkan durasi, {duration}.",
			showRemaining: "Tampilkan waktu tersisa, {duration}.",
			toggleElapsed: "Beralih antara waktu berlalu dan waktu tersisa.",
			toggleDuration: "Beralih antara durasi dan waktu tersisa.",
			position: "{current} dari {duration}",
			unknown: "Media belum dimuat, waktu tidak diketahui."
		},
		playback: { rate: "Kecepatan pemutaran {rate}" },
		volume: {
			mutedValue: "{percent}, dibisukan",
			muted: "Dibisukan",
			label: "Volume",
			value: "Volume {value}"
		},
		status: {
			captionsOn: "Teks aktif",
			captionsOff: "Teks nonaktif",
			paused: "Dijeda",
			playing: "Sedang diputar",
			fullscreen: "Layar penuh",
			pip: "Mode mini",
			exitPip: "Keluar dari mode mini",
			seekedTo: "Melompat ke {time}"
		},
		container: { label: "Pemutar media" },
		errors: {
			aborted: "Anda menghentikan pemutaran media sebelum selesai.",
			network: "Media tidak dapat dimuat karena masalah jaringan atau server.",
			decode: "Media tidak dapat diputar. Media mungkin rusak atau formatnya tidak didukung oleh peramban Anda.",
			source: "Media tidak dapat dimuat. Media mungkin tidak tersedia atau formatnya tidak didukung oleh peramban Anda.",
			encrypted: "Media tidak dapat diputar karena tidak dapat didekripsi.",
			unplayable: "Media ini tidak didukung oleh pemutar.",
			title: "Terjadi kesalahan.",
			unexpected: "Terjadi kesalahan yang tidak terduga."
		},
		common: {
			empty: "",
			ok: "OK"
		},
		menu: {
			settings: "Pengaturan",
			quality: "Kualitas",
			audio: "Audio",
			default: "Bawaan",
			speed: "Kecepatan",
			captions: "Pilihan teks",
			playbackRate: "Kecepatan pemutaran",
			back: "Kembali",
			off: "Nonaktif",
			auto: "Otomatis",
			autoWithLabel: "Otomatis ({label})",
			subtitles: "Teks"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/it.js
var it_exports = __exportAll({ default: () => it_default });
var it_default;
var init_it = __esmMin((() => {
	it_default = {
		buttons: {
			play: "Riproduci",
			pause: "Pausa",
			replay: "Riproduci di nuovo",
			mute: "Disattiva l’audio",
			unmute: "Attiva l’audio"
		},
		seek: {
			forward: "Avanti {seconds} secondi",
			backward: "Indietro {seconds} secondi"
		},
		fullscreen: {
			enter: "Schermo intero",
			exit: "Esci da schermo intero"
		},
		captions: {
			enable: "Attiva sottotitoli",
			disable: "Disattiva sottotitoli"
		},
		pip: {
			enter: "Riproduzione in finestra",
			exit: "Chiudi riproduzione in finestra"
		},
		live: {
			playing: "Riproduzione in diretta",
			seekToEdge: "Vai al live",
			badge: "In diretta"
		},
		cast: {
			start: "Avvia trasmissione",
			stop: "Interrompi trasmissione",
			connecting: "Connessione"
		},
		airplay: {
			start: "Avvia AirPlay",
			stop: "Arresta AirPlay"
		},
		slider: { seek: "Scorrimento" },
		time: {
			current: "Orario attuale",
			duration: "Durata",
			remaining: "Tempo rimanente",
			elapsedSuffix: "{duration} di tempo trascorso",
			durationSuffix: "{duration} di durata",
			remainingSuffix: "Restano {duration}",
			showElapsed: "Mostra tempo trascorso, {duration}.",
			showDuration: "Mostra durata, {duration}.",
			showRemaining: "Mostra tempo rimanente, {duration}.",
			toggleElapsed: "Alterna tra il tempo trascorso e il tempo rimanente.",
			toggleDuration: "Alterna tra la durata e il tempo rimanente.",
			position: "{current} di {duration}",
			unknown: "Contenuto multimediale non caricato, tempo sconosciuto."
		},
		playback: { rate: "Velocità di riproduzione {rate}" },
		volume: {
			mutedValue: "{percent}, audio disattivato",
			muted: "Audio disattivato",
			label: "Livello del volume",
			value: "Livello del volume {value}"
		},
		status: {
			captionsOn: "Sottotitoli attivi",
			captionsOff: "Sottotitoli disattivi",
			paused: "In pausa",
			playing: "In riproduzione",
			fullscreen: "Schermo intero",
			pip: "Riproduzione in finestra",
			exitPip: "Chiudi riproduzione in finestra",
			seekedTo: "Posizione di riproduzione: {time}"
		},
		container: { label: "Lettore multimediale" },
		errors: {
			aborted: "La riproduzione del contenuto multimediale è stata interrotta.",
			network: "Il download del contenuto multimediale è stato interrotto a causa di un problema rete.",
			decode: "La riproduzione del contenuto multimediale è stata interrotta a causa di un file danneggiato o per l’utilizzo di impostazioni non supportate dal browser.",
			source: "Il contenuto multimediale non può essere caricato a causa di un errore nel server o nella rete o perché il formato non viene supportato.",
			encrypted: "Il contenuto multimediale è criptato e non disponiamo delle chiavi per decifrarlo.",
			unplayable: "Questo contenuto multimediale non è supportato dal lettore.",
			title: "Qualcosa è andato storto.",
			unexpected: "Si è verificato un errore. Riprova."
		},
		common: {
			empty: "",
			ok: "Chiudi"
		},
		menu: {
			settings: "Impostazioni",
			quality: "Qualità",
			audio: "Audio",
			default: "Predefinito",
			speed: "Velocità",
			captions: "Sottotitoli",
			playbackRate: "Velocità di riproduzione",
			back: "Indietro",
			off: "Disattivato",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Sottotitoli"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/ja.js
var ja_exports = __exportAll({ default: () => ja_default });
var ja_default;
var init_ja = __esmMin((() => {
	ja_default = {
		buttons: {
			play: "再生",
			pause: "一時停止",
			replay: "もう一度見る",
			mute: "ミュート",
			unmute: "サウンドをオン"
		},
		seek: {
			forward: "{seconds}秒進む",
			backward: "{seconds}秒戻る"
		},
		fullscreen: {
			enter: "フルスクリーン",
			exit: "全画面表示解除"
		},
		captions: {
			enable: "字幕を表示",
			disable: "字幕を非表示"
		},
		pip: {
			enter: "ピクチャーインピクチャー",
			exit: "ピクチャーインピクチャー機能の終了"
		},
		live: {
			playing: "ライブ再生中",
			seekToEdge: "ライブ位置へ移動",
			badge: "ライブ"
		},
		cast: {
			start: "キャスト開始",
			stop: "キャスト停止",
			connecting: "接続中"
		},
		airplay: {
			start: "AirPlayを開始",
			stop: "AirPlayを停止"
		},
		slider: { seek: "シーク" },
		time: {
			current: "現在の時間",
			duration: "長さ",
			remaining: "残りの時間",
			elapsedSuffix: "{duration} の経過時間",
			durationSuffix: "{duration} の長さ",
			remainingSuffix: "残り {duration}",
			showElapsed: "経過時間を表示, {duration}.",
			showDuration: "再生時間を表示, {duration}.",
			showRemaining: "残り時間を表示, {duration}.",
			toggleElapsed: "経過時間と残り時間を切り替えます。",
			toggleDuration: "再生時間と残り時間を切り替えます。",
			position: "{duration}の{current}",
			unknown: "メディアが読み込まれていないため、時間は不明です。"
		},
		playback: { rate: "再生レート {rate}" },
		volume: {
			mutedValue: "{percent}、ミュート",
			muted: "ミュート",
			label: "音量",
			value: "音量 {value}"
		},
		status: {
			captionsOn: "字幕オン",
			captionsOff: "字幕オフ",
			paused: "一時停止",
			playing: "再生中",
			fullscreen: "全画面表示",
			pip: "ピクチャーインピクチャー表示",
			exitPip: "ピクチャーインピクチャー表示解除",
			seekedTo: "{time}に移動しました"
		},
		container: { label: "メディアプレイヤー" },
		errors: {
			aborted: "動画再生を中止しました",
			network: "ネットワーク エラーにより動画のダウンロードが途中で失敗しました",
			decode: "破損の問題、またはお使いのブラウザがサポートしていない機能が動画に使用されていたため、動画の再生が中止されました",
			source: "サーバーまたはネットワークのエラー、またはフォーマットがサポートされていないため、動画をロードできませんでした",
			encrypted: "メディアは暗号化されており、解読するためのキーがありません。",
			unplayable: "このメディアはメディアプレイヤーでサポートされていません。",
			title: "問題が発生しました。",
			unexpected: "エラーが発生しました。再度お試しください。"
		},
		common: {
			empty: "",
			ok: "閉じる"
		},
		menu: {
			settings: "設定",
			quality: "画質",
			audio: "音声",
			default: "デフォルト",
			speed: "速度",
			captions: "字幕",
			playbackRate: "再生速度",
			back: "戻る",
			off: "オフ",
			auto: "自動",
			autoWithLabel: "自動 ({label})",
			subtitles: "字幕"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/ko.js
var ko_exports = __exportAll({ default: () => ko_default });
var ko_default;
var init_ko = __esmMin((() => {
	ko_default = {
		buttons: {
			play: "재생",
			pause: "일시중지",
			replay: "다시 재생",
			mute: "음소거",
			unmute: "소리 활성화하기"
		},
		seek: {
			forward: "{seconds}초 앞으로",
			backward: "{seconds}초 뒤로"
		},
		fullscreen: {
			enter: "전체 화면",
			exit: "전체 화면 종료"
		},
		captions: {
			enable: "자막 켜기",
			disable: "자막 끄기"
		},
		pip: {
			enter: "화면 속 화면",
			exit: "화면 속 화면 종료"
		},
		live: {
			playing: "라이브 재생 중",
			seekToEdge: "라이브 지점으로 이동",
			badge: "라이브"
		},
		cast: {
			start: "전송 시작",
			stop: "전송 중지",
			connecting: "연결 중"
		},
		airplay: {
			start: "AirPlay 시작",
			stop: "AirPlay 중지"
		},
		slider: { seek: "탐색" },
		time: {
			current: "현재 시간",
			duration: "지정 기간",
			remaining: "남은 시간",
			elapsedSuffix: "{duration} 경과 시간",
			durationSuffix: "{duration} 재생 시간",
			remainingSuffix: "{duration} 남음",
			showElapsed: "경과 시간 표시, {duration}.",
			showDuration: "길이 표시, {duration}.",
			showRemaining: "남은 시간 표시, {duration}.",
			toggleElapsed: "경과 시간과 남은 시간 사이를 전환합니다.",
			toggleDuration: "재생 시간과 남은 시간 사이를 전환합니다.",
			position: "{duration} 중 {current}",
			unknown: "미디어를 불러오지 못했습니다. 재생 시간을 확인할 수 없습니다."
		},
		playback: { rate: "재생 속도 {rate}" },
		volume: {
			mutedValue: "{percent}, 음소거",
			muted: "음소거",
			label: "볼륨",
			value: "볼륨 {value}"
		},
		status: {
			captionsOn: "자막 켜짐",
			captionsOff: "자막 꺼짐",
			paused: "일시정지",
			playing: "재생 중",
			fullscreen: "전체 화면",
			pip: "화면 속 화면",
			exitPip: "화면 속 화면 종료",
			seekedTo: "이동 위치: {time}"
		},
		container: { label: "미디어 플레이어" },
		errors: {
			aborted: "비디오 재생을 취소했습니다.",
			network: "네트워크 오류로 인하여 비디오 일부를 다운로드하지 못 했습니다.",
			decode: "비디오 재생이 취소됐습니다. 비디오가 손상되었거나 비디오가 사용하는 기능을 브라우저에서 지원하지 않는 것 같습니다.",
			source: "비디오를 로드할 수 없습니다. 서버 혹은 네트워크 오류 때문이거나 지원되지 않는 형식 때문일 수 있습니다.",
			encrypted: "미디어는 암호화되어 있으며 이를 해독할 키를 갖고 있지 않습니다.",
			unplayable: "이 미디어는 플레이어에서 지원되지 않습니다.",
			title: "문제가 발생했습니다.",
			unexpected: "오류가 발생했습니다. 다시 시도해 주세요."
		},
		common: {
			empty: "",
			ok: "닫기"
		},
		menu: {
			settings: "설정",
			quality: "품질",
			audio: "오디오",
			default: "기본값",
			speed: "속도",
			captions: "캡션",
			playbackRate: "재생 속도",
			back: "뒤로",
			off: "끄기",
			auto: "자동",
			autoWithLabel: "자동 ({label})",
			subtitles: "자막"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/lt.js
var lt_exports = __exportAll({ default: () => lt_default });
var lt_default;
var init_lt = __esmMin((() => {
	lt_default = {
		buttons: {
			play: "Leisti",
			pause: "Pristabdyti",
			replay: "Leisti iš naujo",
			mute: "Išjungti garsą",
			unmute: "Įjungti garsą"
		},
		seek: {
			forward: "Persukti pirmyn {seconds} sek.",
			backward: "Persukti atgal {seconds} sek."
		},
		fullscreen: {
			enter: "Visas ekranas",
			exit: "Išeiti iš viso ekrano"
		},
		captions: {
			enable: "Įjungti subtitrus",
			disable: "Išjungti subtitrus"
		},
		pip: {
			enter: "Vaizdas vaizde",
			exit: "Išjungti vaizdą vaizde"
		},
		live: {
			playing: "Rodoma tiesiogiai",
			seekToEdge: "Pereiti prie tiesioginės transliacijos",
			badge: "Tiesiogiai"
		},
		cast: {
			start: "Pradėti perdavimą",
			stop: "Stabdyti perdavimą",
			connecting: "Prisijungiama"
		},
		airplay: {
			start: "Įjungti AirPlay",
			stop: "Išjungti AirPlay"
		},
		slider: { seek: "Persukimas" },
		time: {
			current: "Dabartinis laikas",
			duration: "Trukmė",
			remaining: "Likęs laikas",
			elapsedSuffix: "{duration} praėjusio laiko",
			durationSuffix: "{duration} trukmės",
			remainingSuffix: "Liko {duration}",
			showElapsed: "Rodyti praėjusį laiką, {duration}.",
			showDuration: "Rodyti trukmę, {duration}.",
			showRemaining: "Rodyti likusį laiką, {duration}.",
			toggleElapsed: "Perjungti praėjusį ir likusį laiką.",
			toggleDuration: "Perjungti trukmę ir likusį laiką.",
			position: "{current} / {duration}",
			unknown: "Medija neįkelta, laikas nežinomas."
		},
		playback: { rate: "Atkūrimo greitis {rate}" },
		volume: {
			mutedValue: "{percent}, garsas išjungtas",
			muted: "Garsas išjungtas",
			label: "Garsumas",
			value: "Garsumas {value}"
		},
		status: {
			captionsOn: "Subtitrai įjungti",
			captionsOff: "Subtitrai išjungti",
			paused: "Pristabdyta",
			playing: "Leidžiama",
			fullscreen: "Visas ekranas",
			pip: "Vaizdas vaizde",
			exitPip: "Vaizdas vaizde išjungtas",
			seekedTo: "Persukta: {time}"
		},
		container: { label: "Medijos leistuvė" },
		errors: {
			aborted: "Sustabdėte atkūrimą jam dar nepasibaigus.",
			network: "Šios medijos nepavyko įkelti dėl tinklo arba serverio klaidos.",
			decode: "Šios medijos nepavyko atkurti. Ji gali būti sugadinta arba naršyklė nepalaiko jos formato.",
			source: "Šios medijos nepavyko įkelti. Ji gali būti nepasiekiama arba naršyklė nepalaiko jos formato.",
			encrypted: "Šios medijos nepavyko atkurti, nes nepavyko jos iššifruoti.",
			unplayable: "Leistuvė nepalaiko šios medijos.",
			title: "Kažkas nutiko ne taip.",
			unexpected: "Įvyko nenumatyta klaida."
		},
		common: {
			empty: "",
			ok: "Uždaryti"
		},
		menu: {
			settings: "Nustatymai",
			quality: "Kokybė",
			audio: "Garso takelis",
			default: "Numatytasis",
			speed: "Greitis",
			captions: "Subtitrai",
			playbackRate: "Atkūrimo greitis",
			back: "Atgal",
			off: "Išjungta",
			auto: "Automatinė",
			autoWithLabel: "Automatinė ({label})",
			subtitles: "Subtitrai"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/lv.js
var lv_exports = __exportAll({ default: () => lv_default });
var lv_default;
var init_lv = __esmMin((() => {
	lv_default = {
		buttons: {
			play: "Atskaņot",
			pause: "Pauzēt",
			replay: "Atkārtot",
			mute: "Izslēgt skaņu",
			unmute: "Ieslēgt skaņu"
		},
		seek: {
			forward: "Pārtīt uz priekšu {seconds} sekundes",
			backward: "Pārtīt atpakaļ {seconds} sekundes"
		},
		fullscreen: {
			enter: "Pilnekrāna režīms",
			exit: "Iziet no pilnekrāna"
		},
		captions: {
			enable: "Ieslēgt parakstus",
			disable: "Izslēgt parakstus"
		},
		pip: {
			enter: "Attēls attēlā",
			exit: "Iziet no attēls attēlā"
		},
		live: {
			playing: "Tiešraide",
			seekToEdge: "Pāriet uz tiešraidi",
			badge: "Tiešraide"
		},
		cast: {
			start: "Sākt pārraidīšanu",
			stop: "Beigt pārraidīšanu",
			connecting: "Savienošanās"
		},
		airplay: {
			start: "Sākt AirPlay",
			stop: "Apturēt AirPlay"
		},
		slider: { seek: "Meklēt" },
		time: {
			current: "Esošais laiks",
			duration: "Ilgums",
			remaining: "Atlikušais laiks",
			elapsedSuffix: "{duration} pagājušā laika",
			durationSuffix: "{duration} ilgums",
			remainingSuffix: "Atlicis {duration}",
			showElapsed: "Rādīt pagājušo laiku, {duration}.",
			showDuration: "Rādīt ilgumu, {duration}.",
			showRemaining: "Rādīt atlikušo laiku, {duration}.",
			toggleElapsed: "Pārslēgties starp pagājušo un atlikušo laiku.",
			toggleDuration: "Pārslēgties starp ilgumu un atlikušo laiku.",
			position: "{current} no {duration}",
			unknown: "Multivide nav ielādēta, laiks nav zināms."
		},
		playback: { rate: "Atskaņošanas ātrums {rate}" },
		volume: {
			mutedValue: "{percent}, izslēgts",
			muted: "Skaņa izslēgta",
			label: "Skaļums",
			value: "Skaļums {value}"
		},
		status: {
			captionsOn: "Paraksti ieslēgti",
			captionsOff: "Paraksti izslēgti",
			paused: "Pauzēts",
			playing: "Atskaņo",
			fullscreen: "Pilnekrāna režīms",
			pip: "Attēls attēlā",
			exitPip: "Iziet no attēls attēlā",
			seekedTo: "Pārlēkts uz {time}"
		},
		container: { label: "Multivides atskaņotājs" },
		errors: {
			aborted: "Atskaņošana atcelta",
			network: "Tīkla kļūdas dēļ, multivides lejupielāde neizdevās.",
			decode: "Atskaņošana tika pārtraukta tīkla kļūmes dēļ vai pārlūkprogrammas iespēju trūkuma dēļ.",
			source: "Neizdevās ielādēt multividi, iespējams severa, vai tīkla kļūmes dēļ, vai neatbalstīta formāta dēļ.",
			encrypted: "Multividi nevar atskaņot, jo tas ir kriptēts un nav pieejama dekriptēšanas atslēga.",
			unplayable: "Atskaņotājs neatbalsta šo multividi.",
			title: "Kaut kas nogāja greizi.",
			unexpected: "Radās kļūda. Lūdzu, mēģiniet vēlreiz."
		},
		common: {
			empty: "",
			ok: "Aizvērt"
		},
		menu: {
			settings: "Iestatījumi",
			quality: "Kvalitāte",
			audio: "Skaņa",
			default: "Noklusējuma",
			speed: "Ātrums",
			captions: "Subtitri",
			playbackRate: "Atskaņošanas ātrums",
			back: "Atpakaļ",
			off: "Izslēgts",
			auto: "Automātiski",
			autoWithLabel: "Automātiski ({label})",
			subtitles: "Subtitri"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/mr.js
var mr_exports = __exportAll({ default: () => mr_default });
var mr_default;
var init_mr = __esmMin((() => {
	mr_default = {
		buttons: {
			play: "वाजवा",
			pause: "थांबा",
			replay: "पुन्हा वाजवा",
			mute: "म्यूट करा",
			unmute: "अनम्यूट करा"
		},
		seek: {
			forward: "पुढे जा {seconds} सेकंद",
			backward: "मागे जा {seconds} सेकंद"
		},
		fullscreen: {
			enter: "संपूर्ण पडदा",
			exit: "संपूर्ण पडद्यातून बाहेर"
		},
		captions: {
			enable: "मथळे",
			disable: "मथळे बंद"
		},
		pip: {
			enter: "पिक्चर-इन-पिक्चर",
			exit: "पिक्चर-इन-पिक्चरमधून बाहेर पडा"
		},
		live: {
			playing: "थेट प्रसारण सुरू आहे",
			seekToEdge: "थेट प्रसारणाकडे जा",
			badge: "थेट प्रसारण"
		},
		cast: {
			start: "कास्टिंग सुरू करा",
			stop: "कास्टिंग थांबवा",
			connecting: "कनेक्ट होत आहे"
		},
		airplay: {
			start: "AirPlay सुरू करा",
			stop: "AirPlay थांबवा"
		},
		slider: { seek: "शोध" },
		time: {
			current: "वर्तमान वेळ",
			duration: "कालावधी",
			remaining: "उर्वरित वेळ",
			elapsedSuffix: "{duration} गेलेला वेळ",
			durationSuffix: "{duration} कालावधी",
			remainingSuffix: "{duration} उर्वरित",
			showElapsed: "गेलेला वेळ दाखवा, {duration}.",
			showDuration: "कालावधी दाखवा, {duration}.",
			showRemaining: "उरलेला वेळ दाखवा, {duration}.",
			toggleElapsed: "गेलेला वेळ आणि उरलेला वेळ यांमध्ये टॉगल करा.",
			toggleDuration: "कालावधी आणि उरलेला वेळ यांमध्ये टॉगल करा.",
			position: "{duration} पैकी {current}",
			unknown: "मीडिया लोड झालेला नाही, वेळ अज्ञात आहे."
		},
		playback: { rate: "प्लेबॅक दर {rate}" },
		volume: {
			mutedValue: "{percent}, म्यूट केलेले",
			muted: "म्यूट केलेले",
			label: "आवाज",
			value: "आवाज {value}"
		},
		status: {
			captionsOn: "मथळे चालू",
			captionsOff: "मथळे बंद",
			paused: "थांबलेले",
			playing: "वाजत आहे",
			fullscreen: "संपूर्ण पडदा",
			pip: "पिक्चरमध्ये पिक्चर",
			exitPip: "पिक्चरमध्ये पिक्चरमधून बाहेर",
			seekedTo: "{time} वर पोहोचले"
		},
		container: { label: "मीडिया प्लेयर" },
		errors: {
			aborted: "तुम्ही मीडिया प्लेबॅक रद्द केला",
			network: "नेटवर्क त्रुटीमुळे मीडिया डाउनलोड अर्ध्यात अयशस्वी झाला.",
			decode: "मीडिया प्लेबॅक भ्रष्टाचाराच्या समस्येमुळे किंवा मीडियाने वापरलेल्या वैशिष्ट्यांमुळे तुमचा ब्राउझर सपोर्ट करत नसल्यामुळे रद्द करण्यात आला.",
			source: "मीडिया लोड करता आला नाही, एकतर सर्व्हर किंवा नेटवर्क अयशस्वी झाल्यामुळे किंवा फॉरमॅट समर्थित नसल्यामुळे.",
			encrypted: "मीडिया एन्क्रिप्ट केलेला आहे आणि तो डिक्रिप्ट करण्यासाठी आमच्याकडे कळा नाहीत.",
			unplayable: "हे मीडिया प्लेयरद्वारे समर्थित नाही.",
			title: "काहीतरी चुकले.",
			unexpected: "एक त्रुटी आली. कृपया पुन्हा प्रयत्न करा."
		},
		common: {
			empty: "",
			ok: "बंद"
		},
		menu: {
			settings: "सेटिंग्ज",
			quality: "गुणवत्ता",
			audio: "ऑडिओ",
			default: "डीफॉल्ट",
			speed: "गती",
			captions: "मथळे",
			playbackRate: "प्लेबॅक दर",
			back: "मागे",
			off: "बंद",
			auto: "स्वयंचलित",
			autoWithLabel: "स्वयंचलित ({label})",
			subtitles: "उपशीर्षके"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/nb.js
var nb_exports = __exportAll({ default: () => nb_default });
var nb_default;
var init_nb = __esmMin((() => {
	nb_default = {
		buttons: {
			play: "Spill",
			pause: "Pause",
			replay: "Spill om igjen",
			mute: "Lyd av",
			unmute: "Lyd på"
		},
		seek: {
			forward: "Hopp frem {seconds} sekunder",
			backward: "Hopp tilbake {seconds} sekunder"
		},
		fullscreen: {
			enter: "Fullskjerm",
			exit: "Avslutt fullskjerm"
		},
		captions: {
			enable: "Slå på teksting",
			disable: "Slå av teksting"
		},
		pip: {
			enter: "Bilde-i-bilde",
			exit: "Avslutt bilde-i-bilde"
		},
		live: {
			playing: "Spiller live",
			seekToEdge: "Gå til live",
			badge: "Direkte"
		},
		cast: {
			start: "Start sending",
			stop: "Stopp sending",
			connecting: "Kobler til"
		},
		airplay: {
			start: "Start AirPlay",
			stop: "Stopp AirPlay"
		},
		slider: { seek: "Spol" },
		time: {
			current: "Aktuell tid",
			duration: "Varighet",
			remaining: "Gjenstående tid",
			elapsedSuffix: "{duration} avspilt tid",
			durationSuffix: "{duration} varighet",
			remainingSuffix: "{duration} igjen",
			showElapsed: "Vis avspilt tid, {duration}.",
			showDuration: "Vis varighet, {duration}.",
			showRemaining: "Vis gjenstående tid, {duration}.",
			toggleElapsed: "Bytt mellom avspilt og gjenstående tid.",
			toggleDuration: "Bytt mellom varighet og gjenstående tid.",
			position: "{current} av {duration}",
			unknown: "Mediet er ikke lastet inn, ukjent tid."
		},
		playback: { rate: "Avspillingshastighet {rate}" },
		volume: {
			mutedValue: "{percent}, dempet",
			muted: "Dempet",
			label: "Volum",
			value: "Volum {value}"
		},
		status: {
			captionsOn: "Teksting på",
			captionsOff: "Teksting av",
			paused: "Satt på pause",
			playing: "Spiller",
			fullscreen: "Fullskjerm",
			pip: "Bilde i bilde",
			exitPip: "Avslutt bilde i bilde",
			seekedTo: "Hoppet til {time}"
		},
		container: { label: "Mediespiller" },
		errors: {
			aborted: "Du avbrøt avspillingen.",
			network: "En nettverksfeil avbrøt nedlasting av videoen.",
			decode: "Videoavspillingen ble avbrudt på grunn av ødelagte data eller fordi videoen ville gjøre noe som nettleseren din ikke har støtte for.",
			source: "Videoen kunne ikke lastes ned, på grunn av nettverksfeil eller serverfeil, eller fordi formatet ikke er støttet.",
			encrypted: "Mediefilen er kryptert og vi mangler nøkler for å dekryptere den.",
			unplayable: "Denne mediefilen støttes ikke av spilleren.",
			title: "Noe gikk galt.",
			unexpected: "En feil oppstod. Vennligst prøv igjen."
		},
		common: {
			empty: "",
			ok: "Lukk"
		},
		menu: {
			settings: "Innstillinger",
			quality: "Kvalitet",
			audio: "Lyd",
			default: "Standard",
			speed: "Hastighet",
			captions: "Teksting",
			playbackRate: "Avspillingshastighet",
			back: "Tilbake",
			off: "Av",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Undertekster"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/nl.js
var nl_exports = __exportAll({ default: () => nl_default });
var nl_default;
var init_nl = __esmMin((() => {
	nl_default = {
		buttons: {
			play: "Afspelen",
			pause: "Pauzeren",
			replay: "Opnieuw afspelen",
			mute: "Dempen",
			unmute: "Dempen uit"
		},
		seek: {
			forward: "{seconds} seconden vooruit",
			backward: "{seconds} seconden terug"
		},
		fullscreen: {
			enter: "Volledig scherm",
			exit: "Volledig scherm verlaten"
		},
		captions: {
			enable: "Ondertiteling inschakelen",
			disable: "Ondertiteling uitschakelen"
		},
		pip: {
			enter: "Beeld-in-beeld starten",
			exit: "Beeld-in-beeld stoppen"
		},
		live: {
			playing: "Speelt live",
			seekToEdge: "Ga naar live",
			badge: "Live"
		},
		cast: {
			start: "Casten starten",
			stop: "Casten stoppen",
			connecting: "Verbinden"
		},
		airplay: {
			start: "AirPlay starten",
			stop: "AirPlay stoppen"
		},
		slider: { seek: "Spoelen" },
		time: {
			current: "Huidige tijd",
			duration: "Tijdsduur",
			remaining: "Resterende tijd",
			elapsedSuffix: "{duration} verstreken tijd",
			durationSuffix: "{duration} duur",
			remainingSuffix: "Nog {duration}",
			showElapsed: "Verstreken tijd tonen, {duration}.",
			showDuration: "Duur tonen, {duration}.",
			showRemaining: "Resterende tijd tonen, {duration}.",
			toggleElapsed: "Schakel tussen verstreken en resterende tijd.",
			toggleDuration: "Schakel tussen duur en resterende tijd.",
			position: "{current} van {duration}",
			unknown: "Media niet geladen, onbekende tijd."
		},
		playback: { rate: "Afspeelsnelheid {rate}" },
		volume: {
			mutedValue: "{percent}, gedempt",
			muted: "Gedempt",
			label: "Geluidsniveau",
			value: "Geluidsniveau {value}"
		},
		status: {
			captionsOn: "Ondertiteling aan",
			captionsOff: "Ondertiteling uit",
			paused: "Gepauzeerd",
			playing: "Wordt afgespeeld",
			fullscreen: "Volledig scherm",
			pip: "Beeld-in-beeld",
			exitPip: "Beeld-in-beeld verlaten",
			seekedTo: "Gesprongen naar {time}"
		},
		container: { label: "Mediaspeler" },
		errors: {
			aborted: "U heeft het afspelen van de media afgebroken",
			network: "Een netwerkfout heeft ervoor gezorgd dat het downloaden van de media is mislukt.",
			decode: "Het afspelen van de media werd afgebroken vanwege een corruptieprobleem of omdat de uw browser de gebruikte mediafuncties niet ondersteund.",
			source: "De media kon niet worden geladen, doordat de server of het netwerk faalde of doordat het formaat niet wordt ondersteund.",
			encrypted: "De media is gecodeerd en we hebben niet de sleutels om het te decoderen.",
			unplayable: "Deze media wordt niet ondersteund door de speler.",
			title: "Er is iets misgegaan.",
			unexpected: "Er is een fout opgetreden. Probeer het opnieuw."
		},
		common: {
			empty: "",
			ok: "Sluiten"
		},
		menu: {
			settings: "Instellingen",
			quality: "Kwaliteit",
			audio: "Geluid",
			default: "Standaard",
			speed: "Snelheid",
			captions: "Ondertiteling",
			playbackRate: "Afspeelsnelheid",
			back: "Terug",
			off: "Uit",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Ondertiteling"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/nn.js
var nn_exports = __exportAll({ default: () => nn_default });
var nn_default;
var init_nn = __esmMin((() => {
	nn_default = {
		buttons: {
			play: "Spel",
			pause: "Pause",
			replay: "Spel om att",
			mute: "Lyd av",
			unmute: "Lyd på"
		},
		seek: {
			forward: "Hopp fram {seconds} sekund",
			backward: "Hopp tilbake {seconds} sekund"
		},
		fullscreen: {
			enter: "Fullskjerm",
			exit: "Stenga fullskjerm"
		},
		captions: {
			enable: "Slå på teksting",
			disable: "Slå av teksting"
		},
		pip: {
			enter: "Bilete-i-bilete",
			exit: "Avslutt bilete-i-bilete"
		},
		live: {
			playing: "Spelar live",
			seekToEdge: "Hopp til live",
			badge: "Direkte"
		},
		cast: {
			start: "Start sending",
			stop: "Stopp sending",
			connecting: "Koplar til"
		},
		airplay: {
			start: "Start AirPlay",
			stop: "Stopp AirPlay"
		},
		slider: { seek: "Spol" },
		time: {
			current: "Aktuell tid",
			duration: "Varigheit",
			remaining: "Tid attende",
			elapsedSuffix: "{duration} avspelt tid",
			durationSuffix: "{duration} varigheit",
			remainingSuffix: "{duration} att",
			showElapsed: "Vis avspelt tid, {duration}.",
			showDuration: "Vis lengd, {duration}.",
			showRemaining: "Vis tid att, {duration}.",
			toggleElapsed: "Byt mellom avspelt tid og tid att.",
			toggleDuration: "Byt mellom varigheit og tid att.",
			position: "{current} av {duration}",
			unknown: "Mediet er ikkje lasta inn, ukjend tid."
		},
		playback: { rate: "Avspelingshastigheit {rate}" },
		volume: {
			mutedValue: "{percent}, dempa",
			muted: "Dempa",
			label: "Volum",
			value: "Volum {value}"
		},
		status: {
			captionsOn: "Teksting på",
			captionsOff: "Teksting av",
			paused: "Satt på pause",
			playing: "Spelar",
			fullscreen: "Fullskjerm",
			pip: "Bilete i bilete",
			exitPip: "Avslutt bilete i bilete",
			seekedTo: "Hoppa til {time}"
		},
		container: { label: "Mediespelar" },
		errors: {
			aborted: "Du avbraut avspelinga.",
			network: "Ein nettverksfeil avbraut nedlasting av videoen.",
			decode: "Videoavspelinga blei broten på grunn av øydelagde data eller av di videoen ville gjera noe som nettlesaren din ikkje stodar.",
			source: "Videoen kunne ikkje lastas ned, på grunn av ein nettverksfeil eller serverfeil, eller av di formatet ikkje er stoda.",
			encrypted: "Mediefila er kryptert og vi manglar nyklar for å dekryptere ho.",
			unplayable: "Denne mediefila er ikkje støtta av spelaren.",
			title: "Noko gjekk gale.",
			unexpected: "Det oppstod ein feil. Ver venleg prøv igjen."
		},
		common: {
			empty: "",
			ok: "Lukk"
		},
		menu: {
			settings: "Innstillingar",
			quality: "Kvalitet",
			audio: "Lyd",
			default: "Standard",
			speed: "Fart",
			captions: "Teksting",
			playbackRate: "Avspelingshastigheit",
			back: "Tilbake",
			off: "Av",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Undertekstar"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/ne.js
var ne_exports = __exportAll({ default: () => ne_default });
var ne_default;
var init_ne = __esmMin((() => {
	ne_default = {
		buttons: {
			play: "चलाउनु",
			pause: "रोक्नु",
			replay: "फेरि चलाउनु",
			mute: "म्यूट गर्नुहोस्",
			unmute: "अनम्यूट गर्नुहोस्"
		},
		seek: {
			forward: "{seconds} सेकेन्ड अगाडि सार्नुहोस्",
			backward: "{seconds} सेकेन्ड पछाडि सार्नुहोस्"
		},
		fullscreen: {
			enter: "पूर्ण स्क्रिन",
			exit: "पूर्ण स्क्रिनबाट बाहिर"
		},
		captions: {
			enable: "क्याप्शन",
			disable: "क्याप्शन बंद"
		},
		pip: {
			enter: "पिक्चर-इन-पिक्चर",
			exit: "पिक्चर-इन-पिक्चरबाट बाहिर निस्कनुहोस्"
		},
		live: {
			playing: "लाइभ चलिरहेको छ",
			seekToEdge: "लाइभमा जानुहोस्",
			badge: "लाइव"
		},
		cast: {
			start: "कास्टिंग सुरू गर्नुहोस्",
			stop: "कास्टिंग रोक्नुहोस्",
			connecting: "जडान हुँदैछ"
		},
		airplay: {
			start: "AirPlay सुरु गर्नुहोस्",
			stop: "AirPlay रोक्नुहोस्"
		},
		slider: { seek: "खोज" },
		time: {
			current: "हालको समय",
			duration: "अवधि",
			remaining: "बाँकी समय",
			elapsedSuffix: "{duration} बितेको समय",
			durationSuffix: "{duration} अवधि",
			remainingSuffix: "{duration} बाँकी",
			showElapsed: "बितेको समय देखाउनुहोस्, {duration}.",
			showDuration: "अवधि देखाउनुहोस्, {duration}.",
			showRemaining: "बाँकी समय देखाउनुहोस्, {duration}.",
			toggleElapsed: "बितेको समय र बाँकी समयबीच टगल गर्नुहोस्।",
			toggleDuration: "अवधि र बाँकी समयबीच टगल गर्नुहोस्।",
			position: "{duration} मध्ये {current}",
			unknown: "मिडिया लोड भएको छैन, समय अज्ञात छ।"
		},
		playback: { rate: "प्लेब्याक दर {rate}" },
		volume: {
			mutedValue: "{percent}, म्यूट",
			muted: "म्यूट",
			label: "भोल्युम",
			value: "भोल्युम {value}"
		},
		status: {
			captionsOn: "क्याप्शन चालू",
			captionsOff: "क्याप्शन बंद",
			paused: "रोकिएको",
			playing: "चलिरहेको",
			fullscreen: "पूर्ण स्क्रिन",
			pip: "पिक्चर इन पिक्चर",
			exitPip: "पिक्चर इन पिक्चरबाट बाहिर",
			seekedTo: "{time} मा सारियो"
		},
		container: { label: "मिडिया प्लेयर" },
		errors: {
			aborted: "तपाईंले मिडिया प्लेब्याक रद्द गर्नुभयो",
			network: "नेटवर्क त्रुटिले मिडिया डाउनलोडलाई आधा मार्गमा असफल गर्यो।",
			decode: "मिडिया प्लेब्याक अवरुद्ध गरियो, कारण मिडिया दूषित भयो वा तपाईंको ब्राउजरले समर्थन नगरेको सुविधाहरू प्रयोग गर्यो।",
			source: "मिडिया लोड गर्न सकिएन, नेटवर्क वा सर्भर विफल भयो वा त्यसको प्रारूप समर्थित छैन।",
			encrypted: "मिडिया एन्क्रिप्ट गरिएको छ र हामीसँग डिक्रिप्ट गर्ने कुञ्जीहरू छैनन्।",
			unplayable: "यो मिडिया प्लेयरले समर्थन गर्दैन।",
			title: "केही गलत भयो।",
			unexpected: "एउटा त्रुटि भयो। कृपया पुन: प्रयास गर्नुहोस्।"
		},
		common: {
			empty: "",
			ok: "बन्द गर्नुहोस्"
		},
		menu: {
			settings: "सेटिङहरू",
			quality: "गुणस्तर",
			audio: "अडियो",
			default: "पूर्वनिर्धारित",
			speed: "गति",
			captions: "क्याप्शन",
			playbackRate: "प्लेब्याक दर",
			back: "पछाडि",
			off: "बन्द",
			auto: "स्वतः",
			autoWithLabel: "स्वतः ({label})",
			subtitles: "उपशीर्षक"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/oc.js
var oc_exports = __exportAll({ default: () => oc_default });
var oc_default;
var init_oc = __esmMin((() => {
	oc_default = {
		buttons: {
			play: "Lectura",
			pause: "Pausa",
			replay: "Tornar legir",
			mute: "Copar lo son",
			unmute: "Restablir lo son"
		},
		seek: {
			forward: "Avançar de {seconds} segondas",
			backward: "Recular de {seconds} segondas"
		},
		fullscreen: {
			enter: "Ecran complèt",
			exit: "Sortir de l'ecran complèt"
		},
		captions: {
			enable: "Activar los subtítols",
			disable: "Desactivar los subtítols"
		},
		pip: {
			enter: "Vidèo incrustada",
			exit: "Sortir de la vidèo incrustada"
		},
		live: {
			playing: "Lectura dirècta",
			seekToEdge: "Anar al dirècte",
			badge: "Dirècte"
		},
		cast: {
			start: "Anar en dirècte",
			stop: "Aturar la difusion",
			connecting: "Connexion en cors"
		},
		airplay: {
			start: "Aviar AirPlay",
			stop: "Arrestar AirPlay"
		},
		slider: { seek: "Desfilament" },
		time: {
			current: "Durada passada",
			duration: "Durada",
			remaining: "Temps restant",
			elapsedSuffix: "{duration} de temps passat",
			durationSuffix: "{duration} de durada",
			remainingSuffix: "Demòra {duration}",
			showElapsed: "Afichar lo temps passat, {duration}.",
			showDuration: "Afichar la durada, {duration}.",
			showRemaining: "Afichar lo temps que demòra, {duration}.",
			toggleElapsed: "Alternar entre lo temps passat e lo temps que demòra.",
			toggleDuration: "Alternar entre la durada e lo temps que demòra.",
			position: "{current} sus {duration}",
			unknown: "Mèdia pas cargat, temps desconegut."
		},
		playback: { rate: "Velocitat de lectura {rate}" },
		volume: {
			mutedValue: "{percent}, silenciat",
			muted: "Silenciat",
			label: "Volum",
			value: "Volum {value}"
		},
		status: {
			captionsOn: "Legendas activadas",
			captionsOff: "Legendas desactivadas",
			paused: "En pausa",
			playing: "En lectura",
			fullscreen: "Ecran complèt",
			pip: "Vidèo incrustada",
			exitPip: "Sortir de la vidèo incrustada",
			seekedTo: "Avançat fins a {time}"
		},
		container: { label: "Lector multimèdia" },
		errors: {
			aborted: "Avètz copat la lectura del mèdia.",
			network: "Una error de ret a provocat un fracàs del telecargament.",
			decode: "La lectura del mèdia es copada a causa d'un problèma de corrupcion o perque lo mèdia utiliza de foncionalitats pas suportadas pel navigador.",
			source: "Lo mèdia a pas pogut èsser cargat, siá perque lo servidor o lo ret a fracassat siá perque lo format es pas compatible.",
			encrypted: "Lo mèdia es chifrat e avèm pas las claus per lo deschifrar.",
			unplayable: "Aqueste mèdia es pas pres en carga pel lector.",
			title: "Quaucarèn s'es mal passat.",
			unexpected: "Una error s'es produsida. Provatz d'un autre còp."
		},
		common: {
			empty: "",
			ok: "Tampar"
		},
		menu: {
			settings: "Paramètres",
			quality: "Qualitat",
			audio: "Àudio",
			default: "Per defaut",
			speed: "Velocitat",
			captions: "Legendas",
			playbackRate: "Velocitat de lectura",
			back: "Retorn",
			off: "Desactivat",
			auto: "Automatic",
			autoWithLabel: "Automatic ({label})",
			subtitles: "Sostítols"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/pl.js
var pl_exports = __exportAll({ default: () => pl_default });
var pl_default;
var init_pl = __esmMin((() => {
	pl_default = {
		buttons: {
			play: "Odtwórz",
			pause: "Wstrzymaj",
			replay: "Odtwórz ponownie",
			mute: "Wycisz",
			unmute: "Wyłącz wyciszenie"
		},
		seek: {
			forward: "Przewiń do przodu o {seconds} s",
			backward: "Przewiń do tyłu o {seconds} s"
		},
		fullscreen: {
			enter: "Pełny ekran",
			exit: "Wyjdź z pełnego ekranu"
		},
		captions: {
			enable: "Włącz napisy",
			disable: "Wyłącz napisy"
		},
		pip: {
			enter: "Obraz w obrazie",
			exit: "Wyjdź z trybu obraz w obrazie"
		},
		live: {
			playing: "Odtwarzanie na żywo",
			seekToEdge: "Przejdź na transmisję na żywo",
			badge: "Na żywo"
		},
		cast: {
			start: "Rozpocznij przesyłanie",
			stop: "Zatrzymaj przesyłanie",
			connecting: "Łączenie"
		},
		airplay: {
			start: "Uruchom AirPlay",
			stop: "Zatrzymaj AirPlay"
		},
		slider: { seek: "Przewijanie" },
		time: {
			current: "Aktualny czas",
			duration: "Czas trwania",
			remaining: "Pozostały czas",
			elapsedSuffix: "{duration} czasu, który upłynął",
			durationSuffix: "{duration} czasu trwania",
			remainingSuffix: "Pozostało {duration}",
			showElapsed: "Pokaż upływ czasu, {duration}.",
			showDuration: "Pokaż czas trwania, {duration}.",
			showRemaining: "Pokaż pozostały czas, {duration}.",
			toggleElapsed: "Przełącz między czasem, który upłynął, a pozostałym czasem.",
			toggleDuration: "Przełącz między czasem trwania a pozostałym czasem.",
			position: "{current} z {duration}",
			unknown: "Multimedia nie zostały załadowane, czas jest nieznany."
		},
		playback: { rate: "Prędkość odtwarzania {rate}" },
		volume: {
			mutedValue: "{percent}, wyciszono",
			muted: "Wyciszono",
			label: "Głośność",
			value: "Głośność {value}"
		},
		status: {
			captionsOn: "Napisy włączone",
			captionsOff: "Napisy wyłączone",
			paused: "Wstrzymano",
			playing: "Odtwarzanie",
			fullscreen: "Pełny ekran",
			pip: "Obraz w obrazie",
			exitPip: "Wyjdź z obrazu w obrazie",
			seekedTo: "Przewinięto do {time}"
		},
		container: { label: "Odtwarzacz multimediów" },
		errors: {
			aborted: "Odtwarzanie zostało przerwane",
			network: "Błąd sieci spowodował częściowe niepowodzenie pobierania materiału wideo.",
			decode: "Odtwarzanie materiału wideo zostało przerwane z powodu uszkodzonego pliku wideo lub z powodu użycia funkcji multimediów nieobsługiwanych przez Twoją przeglądarkę.",
			source: "Materiał wideo nie może zostać załadowany, ponieważ wystąpił problem z serwerem lub siecią albo format materiału wideo nie jest obsługiwany",
			encrypted: "Materiał jest zaszyfrowany, a nie mamy kluczy do jego odszyfrowania.",
			unplayable: "Ten materiał nie jest obsługiwany przez odtwarzacz.",
			title: "Coś poszło nie tak.",
			unexpected: "Wystąpił błąd. Spróbuj ponownie."
		},
		common: {
			empty: "",
			ok: "Zamknij"
		},
		menu: {
			settings: "Ustawienia",
			quality: "Jakość",
			audio: "Dźwięk",
			default: "Domyślne",
			speed: "Szybkość",
			captions: "Napisy",
			playbackRate: "Prędkość odtwarzania",
			back: "Wstecz",
			off: "Wyłączone",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Napisy"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/pt-BR.js
var pt_BR_exports = __exportAll({ default: () => pt_BR_default });
var pt_BR_default;
var init_pt_BR = __esmMin((() => {
	pt_BR_default = {
		buttons: {
			play: "Tocar",
			pause: "Pausar",
			replay: "Tocar novamente",
			mute: "Mudo",
			unmute: "Ativar o som"
		},
		seek: {
			forward: "Avançar {seconds} segundos",
			backward: "Retroceder {seconds} segundos"
		},
		fullscreen: {
			enter: "Tela Cheia",
			exit: "Sair da tela cheia"
		},
		captions: {
			enable: "Ativar legendas",
			disable: "Desativar legendas"
		},
		pip: {
			enter: "Picture-in-Picture",
			exit: "Sair de Picture-in-Picture"
		},
		live: {
			playing: "Reproduzindo ao vivo",
			seekToEdge: "Ir para o ao vivo",
			badge: "Ao vivo"
		},
		cast: {
			start: "Iniciar transmissão",
			stop: "Parar transmissão",
			connecting: "Conectando"
		},
		airplay: {
			start: "Iniciar AirPlay",
			stop: "Parar AirPlay"
		},
		slider: { seek: "Buscar" },
		time: {
			current: "Tempo",
			duration: "Duração",
			remaining: "Tempo Restante",
			elapsedSuffix: "{duration} de tempo decorrido",
			durationSuffix: "{duration} de duração",
			remainingSuffix: "Restam {duration}",
			showElapsed: "Mostrar tempo decorrido, {duration}.",
			showDuration: "Mostrar duração, {duration}.",
			showRemaining: "Mostrar tempo restante, {duration}.",
			toggleElapsed: "Alternar entre o tempo decorrido e o tempo restante.",
			toggleDuration: "Alternar entre a duração e o tempo restante.",
			position: "{current} de {duration}",
			unknown: "Mídia não carregada, o tempo é desconhecido."
		},
		playback: { rate: "Velocidade {rate}" },
		volume: {
			mutedValue: "{percent}, silenciado",
			muted: "Silenciado",
			label: "Nível de volume",
			value: "Nível de volume {value}"
		},
		status: {
			captionsOn: "Legendas ativadas",
			captionsOff: "Legendas desativadas",
			paused: "Pausado",
			playing: "Reproduzindo",
			fullscreen: "Tela cheia",
			pip: "Picture-in-picture",
			exitPip: "Sair do picture-in-picture",
			seekedTo: "Posição alterada para {time}"
		},
		container: { label: "Reprodutor de mídia" },
		errors: {
			aborted: "Você parou a execução do vídeo.",
			network: "Um erro na rede causou falha durante o download da mídia.",
			decode: "A reprodução foi interrompida devido à um problema de mídia corrompida ou porque a mídia utiliza funções que seu navegador não suporta.",
			source: "A mídia não pode ser carregada, por uma falha de rede ou servidor ou o formato não é suportado.",
			encrypted: "A mídia está criptografada e não temos as chaves para descriptografar.",
			unplayable: "Esta mídia não é suportada pelo reprodutor.",
			title: "Algo deu errado.",
			unexpected: "Ocorreu um erro. Tente novamente."
		},
		common: {
			empty: "",
			ok: "Fechar"
		},
		menu: {
			settings: "Configurações",
			quality: "Qualidade",
			audio: "Áudio",
			default: "Padrão",
			speed: "Velocidade",
			captions: "Legendas",
			playbackRate: "Velocidade de reprodução",
			back: "Voltar",
			off: "Desativado",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Legendas"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/pt-PT.js
var pt_PT_exports = __exportAll({ default: () => pt_PT_default });
var pt_PT_default;
var init_pt_PT = __esmMin((() => {
	pt_PT_default = {
		buttons: {
			play: "Reproduzir",
			pause: "Pausar",
			replay: "Reiniciar",
			mute: "Desativar som",
			unmute: "Ativar som"
		},
		seek: {
			forward: "Avançar {seconds} segundos",
			backward: "Recuar {seconds} segundos"
		},
		fullscreen: {
			enter: "Ecrã inteiro",
			exit: "Sair de ecrã inteiro"
		},
		captions: {
			enable: "Ativar legendas",
			disable: "Desativar legendas"
		},
		pip: {
			enter: "Imagem em imagem",
			exit: "Sair de imagem em imagem"
		},
		live: {
			playing: "A reproduzir em direto",
			seekToEdge: "Ir para o em direto",
			badge: "Em direto"
		},
		cast: {
			start: "Iniciar transmissão",
			stop: "Parar transmissão",
			connecting: "A ligar"
		},
		airplay: {
			start: "Iniciar AirPlay",
			stop: "Parar AirPlay"
		},
		slider: { seek: "Procurar" },
		time: {
			current: "Tempo Atual",
			duration: "Duração",
			remaining: "Tempo Restante",
			elapsedSuffix: "{duration} de tempo decorrido",
			durationSuffix: "{duration} de duração",
			remainingSuffix: "Restam {duration}",
			showElapsed: "Mostrar tempo decorrido, {duration}.",
			showDuration: "Mostrar duração, {duration}.",
			showRemaining: "Mostrar tempo restante, {duration}.",
			toggleElapsed: "Alternar entre o tempo decorrido e o tempo restante.",
			toggleDuration: "Alternar entre a duração e o tempo restante.",
			position: "{current} de {duration}",
			unknown: "Conteúdo multimédia não carregado, tempo desconhecido."
		},
		playback: { rate: "Velocidade de reprodução {rate}" },
		volume: {
			mutedValue: "{percent}, sem som",
			muted: "Sem som",
			label: "Nível de volume",
			value: "Nível de volume {value}"
		},
		status: {
			captionsOn: "Legendas ativas",
			captionsOff: "Legendas desativadas",
			paused: "Em pausa",
			playing: "A reproduzir",
			fullscreen: "Ecrã inteiro",
			pip: "Imagem em imagem",
			exitPip: "Sair de imagem em imagem",
			seekedTo: "Posição alterada para {time}"
		},
		container: { label: "Reprodutor multimédia" },
		errors: {
			aborted: "Parou a reprodução do vídeo.",
			network: "Um erro na rede fez o vídeo falhar parcialmente.",
			decode: "A reprodução foi interrompida por um problema com o vídeo ou porque o formato não é compatível com o seu navegador.",
			source: "O vídeo não pode ser carregado, ou porque houve um problema na rede ou no servidor, ou porque o formato do vídeo não é compatível.",
			encrypted: "O vídeo está encriptado e não há uma chave para o desencriptar.",
			unplayable: "Este conteúdo multimédia não é suportado pelo reprodutor.",
			title: "Algo correu mal.",
			unexpected: "Ocorreu um erro. Por favor tente novamente."
		},
		common: {
			empty: "",
			ok: "Fechar"
		},
		menu: {
			settings: "Definições",
			quality: "Qualidade",
			audio: "Áudio",
			default: "Predefinição",
			speed: "Velocidade",
			captions: "Legendas",
			playbackRate: "Velocidade de reprodução",
			back: "Voltar",
			off: "Desativado",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Legendas"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/ro.js
var ro_exports = __exportAll({ default: () => ro_default });
var ro_default;
var init_ro = __esmMin((() => {
	ro_default = {
		buttons: {
			play: "Redare",
			pause: "Pauză",
			replay: "Reluare",
			mute: "Fără sunet",
			unmute: "Cu sunet"
		},
		seek: {
			forward: "Salt înainte {seconds} secunde",
			backward: "Salt înapoi {seconds} secunde"
		},
		fullscreen: {
			enter: "Ecran complet",
			exit: "Ieșire ecran complet"
		},
		captions: {
			enable: "Activează subtitrările",
			disable: "Dezactivează subtitrările"
		},
		pip: {
			enter: "Imagine în imagine",
			exit: "Închidere imagine în imagine"
		},
		live: {
			playing: "Redare în direct",
			seekToEdge: "Salt la direct",
			badge: "În direct"
		},
		cast: {
			start: "Pornire transmisie",
			stop: "Oprire transmisie",
			connecting: "Se conectează"
		},
		airplay: {
			start: "Pornește AirPlay",
			stop: "Oprește AirPlay"
		},
		slider: { seek: "Derulare" },
		time: {
			current: "Ora curentă",
			duration: "Durată",
			remaining: "Timp rămas",
			elapsedSuffix: "{duration} de timp scurs",
			durationSuffix: "{duration} durată",
			remainingSuffix: "Mai rămân {duration}",
			showElapsed: "Afișează timpul scurs, {duration}.",
			showDuration: "Afișează durata, {duration}.",
			showRemaining: "Afișează timpul rămas, {duration}.",
			toggleElapsed: "Comută între timpul scurs și timpul rămas.",
			toggleDuration: "Comută între durată și timpul rămas.",
			position: "{current} din {duration}",
			unknown: "Fișierul media nu s-a încărcat, durată necunoscută."
		},
		playback: { rate: "Rată de redare {rate}" },
		volume: {
			mutedValue: "{percent}, mut",
			muted: "Mut",
			label: "Volum",
			value: "Volum {value}"
		},
		status: {
			captionsOn: "Subtitrări activate",
			captionsOff: "Subtitrări dezactivate",
			paused: "Pauză",
			playing: "Se redă",
			fullscreen: "Ecran complet",
			pip: "Imagine în imagine",
			exitPip: "Închidere imagine în imagine",
			seekedTo: "S-a trecut la {time}"
		},
		container: { label: "Player media" },
		errors: {
			aborted: "Ați abandonat redarea media",
			network: "O eroare de rețea a provocat eșecul descărcării conținutului media în timpul procesului.",
			decode: "Redarea media a fost întreruptă din cauza conținutului corupt sau din cauza faptului că acest conținut media folosește funcții pe care browserul dvs. nu le acceptă.",
			source: "Conținutul media nu a putut fi încărcat, fie pentru că serverul sau rețeaua a eșuat, fie pentru că formatul nu este acceptat.",
			encrypted: "Conținutul media este criptat și nu avem cheile pentru decriptare.",
			unplayable: "Acest fișier media nu este acceptat de player.",
			title: "Ceva a mers greșit.",
			unexpected: "A apărut o eroare. Vă rugăm să încercați din nou."
		},
		common: {
			empty: "",
			ok: "Închidere"
		},
		menu: {
			settings: "Setări",
			quality: "Calitate",
			audio: "Sunet",
			default: "Implicit",
			speed: "Viteză",
			captions: "Subtitrări",
			playbackRate: "Rată de redare",
			back: "Înapoi",
			off: "Dezactivat",
			auto: "Automat",
			autoWithLabel: "Automat ({label})",
			subtitles: "Subtitrări"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/ru.js
var ru_exports = __exportAll({ default: () => ru_default });
var ru_default;
var init_ru = __esmMin((() => {
	ru_default = {
		buttons: {
			play: "Воспроизвести",
			pause: "Приостановить",
			replay: "Воспроизвести снова",
			mute: "Без звука",
			unmute: "Со звуком"
		},
		seek: {
			forward: "На {seconds} секунд вперед",
			backward: "На {seconds} секунд назад"
		},
		fullscreen: {
			enter: "Полноэкранный режим",
			exit: "Выйти из полноэкранного режима"
		},
		captions: {
			enable: "Включить субтитры",
			disable: "Отключить субтитры"
		},
		pip: {
			enter: "Картинка в картинке",
			exit: "Закрыть картинку в картинке"
		},
		live: {
			playing: "Прямой эфир",
			seekToEdge: "Перейти к прямому эфиру",
			badge: "Прямой эфир"
		},
		cast: {
			start: "Начать трансляцию",
			stop: "Остановить трансляцию",
			connecting: "Подключение"
		},
		airplay: {
			start: "Запустить AirPlay",
			stop: "Остановить AirPlay"
		},
		slider: { seek: "Перемотка" },
		time: {
			current: "Текущее время",
			duration: "Продолжительность",
			remaining: "Оставшееся время",
			elapsedSuffix: "{duration} прошедшего времени",
			durationSuffix: "{duration} продолжительность",
			remainingSuffix: "Осталось {duration}",
			showElapsed: "Показать прошедшее время, {duration}.",
			showDuration: "Показать длительность, {duration}.",
			showRemaining: "Показать оставшееся время, {duration}.",
			toggleElapsed: "Переключение между прошедшим и оставшимся временем.",
			toggleDuration: "Переключение между продолжительностью и оставшимся временем.",
			position: "{current} из {duration}",
			unknown: "Медиафайл не загружен, время неизвестно."
		},
		playback: { rate: "Скорость воспроизведения {rate}" },
		volume: {
			mutedValue: "{percent}, без звука",
			muted: "Без звука",
			label: "Громкость",
			value: "Громкость {value}"
		},
		status: {
			captionsOn: "Субтитры включены",
			captionsOff: "Субтитры выключены",
			paused: "На паузе",
			playing: "Воспроизведение",
			fullscreen: "Полноэкранный режим",
			pip: "Картинка в картинке",
			exitPip: "Выйти из режима «картинка в картинке»",
			seekedTo: "Переход к отметке {time}"
		},
		container: { label: "Медиаплеер" },
		errors: {
			aborted: "Вы прервали воспроизведение видео",
			network: "Ошибка сети вызвала сбой во время загрузки.",
			decode: "Воспроизведение прервано из-за повреждения либо в связи с тем, что видео использует функции, неподдерживаемые вашим браузером.",
			source: "Не удалось загрузить видео из-за сетевого или серверного сбоя либо неподдерживаемого формата видео.",
			encrypted: "Видео зашифровано, а у нас нет ключей для его расшифровки.",
			unplayable: "Этот медиафайл не поддерживается плеером.",
			title: "Что-то пошло не так.",
			unexpected: "Произошла ошибка. Попробуйте снова."
		},
		common: {
			empty: "",
			ok: "Закрыть"
		},
		menu: {
			settings: "Настройки",
			quality: "Качество",
			audio: "Аудио",
			default: "По умолчанию",
			speed: "Скорость",
			captions: "Субтитры",
			playbackRate: "Скорость воспроизведения",
			back: "Назад",
			off: "Выкл.",
			auto: "Авто",
			autoWithLabel: "Авто ({label})",
			subtitles: "Субтитры"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/sk.js
var sk_exports = __exportAll({ default: () => sk_default });
var sk_default;
var init_sk = __esmMin((() => {
	sk_default = {
		buttons: {
			play: "Prehrať",
			pause: "Pozastaviť",
			replay: "Prehrať znova",
			mute: "Stlmiť",
			unmute: "Zrušiť stlmenie"
		},
		seek: {
			forward: "Posunúť dopredu o {seconds} s",
			backward: "Posunúť dozadu o {seconds} s"
		},
		fullscreen: {
			enter: "Režim celej obrazovky",
			exit: "Zavrieť celú obrazovku"
		},
		captions: {
			enable: "Zapnúť titulky",
			disable: "Vypnúť titulky"
		},
		pip: {
			enter: "Obraz v obraze",
			exit: "Zavrieť obraz v obraze"
		},
		live: {
			playing: "Prehráva sa naživo",
			seekToEdge: "Prejsť na živé vysielanie",
			badge: "Naživo"
		},
		cast: {
			start: "Spustiť prenos",
			stop: "Zastaviť prenos",
			connecting: "Pripájam"
		},
		airplay: {
			start: "Spustiť AirPlay",
			stop: "Zastaviť AirPlay"
		},
		slider: { seek: "Posun" },
		time: {
			current: "Aktuálny čas",
			duration: "Čas trvania",
			remaining: "Zostávajúci čas",
			elapsedSuffix: "{duration} uplynulého času",
			durationSuffix: "{duration} trvania",
			remainingSuffix: "Zostáva {duration}",
			showElapsed: "Zobraziť uplynulý čas, {duration}.",
			showDuration: "Zobraziť trvanie, {duration}.",
			showRemaining: "Zobraziť zostávajúci čas, {duration}.",
			toggleElapsed: "Prepínanie medzi uplynulým a zostávajúcim časom.",
			toggleDuration: "Prepínanie medzi trvaním a zostávajúcim časom.",
			position: "{current} z {duration}",
			unknown: "Médium sa nenačítalo, čas nie je známy."
		},
		playback: { rate: "Rýchlosť prehrávania {rate}" },
		volume: {
			mutedValue: "{percent}, stlmené",
			muted: "Stlmené",
			label: "Hlasitosť",
			value: "Hlasitosť {value}"
		},
		status: {
			captionsOn: "Popisky zapnuté",
			captionsOff: "Popisky vypnuté",
			paused: "Pozastavené",
			playing: "Prehráva sa",
			fullscreen: "Celá obrazovka",
			pip: "Obraz v obraze",
			exitPip: "Zavrieť obraz v obraze",
			seekedTo: "Presunuté na {time}"
		},
		container: { label: "Prehrávač médií" },
		errors: {
			aborted: "Prerušili ste prehrávanie",
			network: "Sťahovanie súboru bolo zrušené pre chybu na sieti.",
			decode: "Prehrávanie súboru bolo prerušené pre poškodené dáta, alebo súbor používa vlastnosti, ktoré váš prehliadač nepodporuje.",
			source: "Súbor sa nepodarilo načítať pre chybu servera, sieťového pripojenia, alebo je formát súboru nepodporovaný.",
			encrypted: "Súbor je zašifrovaný a nie je k dispozícii kľúč na rozšifrovanie.",
			unplayable: "Toto médium prehrávač nepodporuje.",
			title: "Niečo sa pokazilo.",
			unexpected: "Vyskytla sa chyba. Skúste to znova."
		},
		common: {
			empty: "",
			ok: "Zatvoriť"
		},
		menu: {
			settings: "Nastavenia",
			quality: "Kvalita",
			audio: "Zvuk",
			default: "Predvolené",
			speed: "Rýchlosť",
			captions: "Titulky",
			playbackRate: "Rýchlosť prehrávania",
			back: "Späť",
			off: "Vypnuté",
			auto: "Automaticky",
			autoWithLabel: "Automaticky ({label})",
			subtitles: "Titulky"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/sl.js
var sl_exports = __exportAll({ default: () => sl_default });
var sl_default;
var init_sl = __esmMin((() => {
	sl_default = {
		buttons: {
			play: "Predvajaj",
			pause: "Začasno ustavi",
			replay: "Predvajaj ponovno",
			mute: "Izključi zvok",
			unmute: "Vključi zvok"
		},
		seek: {
			forward: "Preskoči naprej {seconds} sekund",
			backward: "Preskoči nazaj {seconds} sekund"
		},
		fullscreen: {
			enter: "Celozaslonski prikaz",
			exit: "Izhod iz celozaslonskega prikaza"
		},
		captions: {
			enable: "Vklopi podnapise",
			disable: "Izklopi podnapise"
		},
		pip: {
			enter: "Slika v sliki",
			exit: "Izhod iz slike v sliki"
		},
		live: {
			playing: "Predvajanje v živo",
			seekToEdge: "Skoči na live",
			badge: "V živo"
		},
		cast: {
			start: "Začni predvajanje na zaslonu",
			stop: "Ustavi predvajanje na zaslonu",
			connecting: "Povezovanje"
		},
		airplay: {
			start: "Zaženi AirPlay",
			stop: "Ustavi AirPlay"
		},
		slider: { seek: "Premikanje" },
		time: {
			current: "Trenutni čas",
			duration: "Trajanje",
			remaining: "Preostali čas",
			elapsedSuffix: "{duration} preteklega časa",
			durationSuffix: "{duration} trajanja",
			remainingSuffix: "Preostane {duration}",
			showElapsed: "Prikaži pretekli čas, {duration}.",
			showDuration: "Prikaži trajanje, {duration}.",
			showRemaining: "Prikaži preostali čas, {duration}.",
			toggleElapsed: "Preklopi med preteklim in preostalim časom.",
			toggleDuration: "Preklopi med trajanjem in preostalim časom.",
			position: "{current} od {duration}",
			unknown: "Predstavnostna vsebina se ni naložila, čas ni znan."
		},
		playback: { rate: "Hitrost predvajanja {rate}" },
		volume: {
			mutedValue: "{percent}, izklopljeno",
			muted: "Izklopljeno",
			label: "Glasnost",
			value: "Glasnost {value}"
		},
		status: {
			captionsOn: "Zvočni zapis vklopljen",
			captionsOff: "Zvočni zapis izklopljen",
			paused: "Začasno ustavljeno",
			playing: "Predvaja",
			fullscreen: "Celozaslonski prikaz",
			pip: "Slika v sliki",
			exitPip: "Izhod iz slike v sliki",
			seekedTo: "Premaknjeno na {time}"
		},
		container: { label: "Medijski predvajalnik" },
		errors: {
			aborted: "Prekinili ste predvajanje.",
			network: "Prenos multimedijske datoteke ni uspel zaradi napake v omrežju.",
			decode: "Predvajanje datoteke je bilo prekinjeno zaradi napak v datoteki ali ker uporablja funkcije, ki jih brskalnik ne podpira.",
			source: "Multimedijske datoteke ni bilo mogoče naložiti zaradi napake na strežniku oziroma omrežju ali ker ta oblika ni podprta.",
			encrypted: "Datoteka je šifrirana in predvajalnik nima ključev za njeno dešifriranje.",
			unplayable: "Predvajalnik ne podpira tega medija.",
			title: "Nekaj je šlo narobe.",
			unexpected: "Prišlo je do napake. Poskusite znova."
		},
		common: {
			empty: "",
			ok: "Zapri"
		},
		menu: {
			settings: "Nastavitve",
			quality: "Kakovost",
			audio: "Zvok",
			default: "Privzeto",
			speed: "Hitrost",
			captions: "Podnapisi",
			playbackRate: "Hitrost predvajanja",
			back: "Nazaj",
			off: "Izklopljeno",
			auto: "Samodejno",
			autoWithLabel: "Samodejno ({label})",
			subtitles: "Podnapisi"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/sr.js
var sr_exports = __exportAll({ default: () => sr_default });
var sr_default;
var init_sr = __esmMin((() => {
	sr_default = {
		buttons: {
			play: "Pusti",
			pause: "Pauza",
			replay: "Ponovi",
			mute: "Utišaj",
			unmute: "Poništi utišavanje"
		},
		seek: {
			forward: "Premotaj unapred {seconds} sekundi",
			backward: "Premotaj unazad {seconds} sekundi"
		},
		fullscreen: {
			enter: "Režim celog ekrana",
			exit: "Izađi iz režima celog ekrana"
		},
		captions: {
			enable: "Uključi titlove",
			disable: "Isključi titlove"
		},
		pip: {
			enter: "Slika u slici",
			exit: "Izađi iz slike u slici"
		},
		live: {
			playing: "Reprodukcija uživo",
			seekToEdge: "Idi na live",
			badge: "Uživo"
		},
		cast: {
			start: "Počni emitovanje",
			stop: "Zaustavi emitovanje",
			connecting: "Povezivanje"
		},
		airplay: {
			start: "Покрени AirPlay",
			stop: "Заустави AirPlay"
		},
		slider: { seek: "Premotavanje" },
		time: {
			current: "Trenutno vreme",
			duration: "Vreme trajanja",
			remaining: "Preostalo vreme",
			elapsedSuffix: "{duration} proteklog vremena",
			durationSuffix: "{duration} trajanja",
			remainingSuffix: "Preostalo {duration}",
			showElapsed: "Prikaži proteklo vreme, {duration}.",
			showDuration: "Prikaži trajanje, {duration}.",
			showRemaining: "Prikaži preostalo vreme, {duration}.",
			toggleElapsed: "Prebacivanje između proteklog i preostalog vremena.",
			toggleDuration: "Prebacivanje između trajanja i preostalog vremena.",
			position: "{current} od {duration}",
			unknown: "Медијски садржај није учитан, време није познато."
		},
		playback: { rate: "Stopa reprodukcije {rate}" },
		volume: {
			mutedValue: "{percent}, utišano",
			muted: "Utišano",
			label: "Jačina zvuka",
			value: "Jačina zvuka {value}"
		},
		status: {
			captionsOn: "Titlovi uključeni",
			captionsOff: "Titlovi isključeni",
			paused: "Pauzirano",
			playing: "Reprodukuje se",
			fullscreen: "Režim celog ekrana",
			pip: "Slika u slici",
			exitPip: "Izađi iz slike u slici",
			seekedTo: "Premotano na {time}"
		},
		container: { label: "Medija plejer" },
		errors: {
			aborted: "Isključili ste reprodukciju videa.",
			network: "Video se prestao preuzimati zbog greške na mreži.",
			decode: "Reprodukcija videa je zaustavljena zbog greške u formatu ili zbog verzije vašeg pretraživača.",
			source: "Video se ne može reproducirati zbog servera, greške u mreži ili format nije podržan.",
			encrypted: "Medij je šifrovan i nema ključeva za dešifrovanje.",
			unplayable: "Plejer ne podržava ovaj medij.",
			title: "Nešto je pošlo po zlu.",
			unexpected: "Došlo je do greške. Molimo pokušajte ponovo."
		},
		common: {
			empty: "",
			ok: "Zatvori"
		},
		menu: {
			settings: "Podešavanja",
			quality: "Kvalitet",
			audio: "Zvuk",
			default: "Подразумевано",
			speed: "Brzina",
			captions: "Titlovi",
			playbackRate: "Stopa reprodukcije",
			back: "Nazad",
			off: "Isključeno",
			auto: "Automatski",
			autoWithLabel: "Automatski ({label})",
			subtitles: "Titlovi"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/sv.js
var sv_exports = __exportAll({ default: () => sv_default });
var sv_default;
var init_sv = __esmMin((() => {
	sv_default = {
		buttons: {
			play: "Spela",
			pause: "Pausa",
			replay: "Spela upp igen",
			mute: "Ljud av",
			unmute: "Ljud på"
		},
		seek: {
			forward: "Hoppa framåt {seconds} sekunder",
			backward: "Hoppa bakåt {seconds} sekunder"
		},
		fullscreen: {
			enter: "Fullskärm",
			exit: "Avsluta fullskärm"
		},
		captions: {
			enable: "Aktivera textning",
			disable: "Inaktivera textning"
		},
		pip: {
			enter: "Bild-i-bild",
			exit: "Avsluta bild-i-bild"
		},
		live: {
			playing: "Spelar live",
			seekToEdge: "Gå till live",
			badge: "Live"
		},
		cast: {
			start: "Starta casting",
			stop: "Stoppa casting",
			connecting: "Ansluter"
		},
		airplay: {
			start: "Starta AirPlay",
			stop: "Stoppa AirPlay"
		},
		slider: { seek: "Spola" },
		time: {
			current: "Aktuell tid",
			duration: "Total tid",
			remaining: "Återstående tid",
			elapsedSuffix: "{duration} förfluten tid",
			durationSuffix: "{duration} varaktighet",
			remainingSuffix: "{duration} kvar",
			showElapsed: "Visa förfluten tid, {duration}.",
			showDuration: "Visa längd, {duration}.",
			showRemaining: "Visa återstående tid, {duration}.",
			toggleElapsed: "Växla mellan förfluten och återstående tid.",
			toggleDuration: "Växla mellan varaktighet och återstående tid.",
			position: "{current} av {duration}",
			unknown: "Mediet laddades inte, okänd tid."
		},
		playback: { rate: "Uppspelningshastighet {rate}" },
		volume: {
			mutedValue: "{percent}, tystat",
			muted: "Tystat",
			label: "Volym",
			value: "Volym {value}"
		},
		status: {
			captionsOn: "Text på",
			captionsOff: "Text av",
			paused: "Pausad",
			playing: "Spelar",
			fullscreen: "Fullskärm",
			pip: "Bild i bild",
			exitPip: "Avsluta bild i bild",
			seekedTo: "Hoppade till {time}"
		},
		container: { label: "Mediaspelare" },
		errors: {
			aborted: "Du har avbrutit videouppspelningen.",
			network: "Ett nätverksfel gjorde att nedladdningen av videon avbröts.",
			decode: "Uppspelningen avbröts på grund av att videon är skadad, eller också för att videon använder funktioner som din webbläsare inte stöder.",
			source: "Det gick inte att ladda videon, antingen på grund av ett server- eller nätverksfel, eller för att formatet inte stöds.",
			encrypted: "Mediat är krypterat och vi har inte nycklarna för att dekryptera det.",
			unplayable: "Det här mediet stöds inte av spelaren.",
			title: "Något gick fel.",
			unexpected: "Ett fel uppstod. Försök igen."
		},
		common: {
			empty: "",
			ok: "Stäng"
		},
		menu: {
			settings: "Inställningar",
			quality: "Kvalitet",
			audio: "Ljud",
			default: "Standard",
			speed: "Hastighet",
			captions: "Textning",
			playbackRate: "Uppspelningshastighet",
			back: "Tillbaka",
			off: "Av",
			auto: "Auto",
			autoWithLabel: "Auto ({label})",
			subtitles: "Undertexter"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/te.js
var te_exports = __exportAll({ default: () => te_default });
var te_default;
var init_te = __esmMin((() => {
	te_default = {
		buttons: {
			play: "ప్లే",
			pause: "పాజ్",
			replay: "రీప్లే",
			mute: "మ్యూట్",
			unmute: "అన్మ్యూట్ చేయండి"
		},
		seek: {
			forward: "{seconds} సెకన్లు ముందుకు",
			backward: "{seconds} సెకన్లు వెనుకకు"
		},
		fullscreen: {
			enter: "పూర్తి స్క్రీన్",
			exit: "పూర్తి స్క్రీన్ నుండి నిష్క్రమించండి"
		},
		captions: {
			enable: "శీర్షికలు",
			disable: "శీర్షికలు ఆఫ్ చేయండి"
		},
		pip: {
			enter: "పిక్చర్-ఇన్-పిక్చర్",
			exit: "పిక్చర్-ఇన్-పిక్చర్ నుండి నిష్క్రమించండి"
		},
		live: {
			playing: "లైవ్‌లో ప్లే అవుతోంది",
			seekToEdge: "లైవ్‌కు వెళ్లండి",
			badge: "లైవ్"
		},
		cast: {
			start: "కాస్టింగ్ ప్రారంభించండి",
			stop: "కాస్టింగ్ ఆపండి",
			connecting: "కనెక్ట్ అవుతోంది"
		},
		airplay: {
			start: "AirPlay ప్రారంభించండి",
			stop: "AirPlay ఆపండి"
		},
		slider: { seek: "శోధించు" },
		time: {
			current: "ప్రస్తుత సమయం",
			duration: "వ్యవధి",
			remaining: "మిగిలిన సమయం",
			elapsedSuffix: "{duration} గడిచిన సమయం",
			durationSuffix: "{duration} నిడివి",
			remainingSuffix: "{duration} మిగిలి",
			showElapsed: "గడిచిన సమయం చూపు, {duration}.",
			showDuration: "వ్యవధి చూపు, {duration}.",
			showRemaining: "మిగిలిన సమయం చూపు, {duration}.",
			toggleElapsed: "గడిచిన సమయం మరియు మిగిలిన సమయం మధ్య మార్చండి.",
			toggleDuration: "నిడివి మరియు మిగిలిన సమయం మధ్య మార్చండి.",
			position: "{current} యొక్క {duration}",
			unknown: "మీడియా లోడ్ కాలేదు, సమయం తెలియదు."
		},
		playback: { rate: "ప్లేబ్యాక్ రేట్ {rate}" },
		volume: {
			mutedValue: "{percent}, మ్యూట్ చేయబడింది",
			muted: "మ్యూట్ చేయబడింది",
			label: "వాల్యూమ్",
			value: "వాల్యూమ్ {value}"
		},
		status: {
			captionsOn: "శీర్షికలు ఆన్",
			captionsOff: "శీర్షికలు ఆఫ్",
			paused: "పాజ్ చేయబడింది",
			playing: "ప్లే అవుతోంది",
			fullscreen: "పూర్తి స్క్రీన్",
			pip: "పిక్చర్ ఇన్ పిక్చర్",
			exitPip: "పిక్చర్ ఇన్ పిక్చర్ నుండి నిష్క్రమించండి",
			seekedTo: "{time}కి తరలించబడింది"
		},
		container: { label: "మీడియా ప్లేయర్" },
		errors: {
			aborted: "మీరు మీడియా ప్లేబ్యాక్‌ను రద్దు చేశారు",
			network: "నెట్‌వర్క్ లోపం వలన మీడియా డౌన్‌లోడ్ విఫలమైంది.",
			decode: "అవినీతి సమస్య కారణంగా లేదా మీ బ్రౌజర్ మద్దతు ఇవ్వని లక్షణాలను మీడియా ఉపయోగించినందున మీడియా ప్లేబ్యాక్ నిలిపివేయబడింది.",
			source: "సర్వర్ లేదా నెట్‌వర్క్ విఫలమైనందున లేదా ఫార్మాట్‌కు మద్దతు లేనందున మీడియాను లోడ్ చేయడం సాధ్యం కాలేదు.",
			encrypted: "మీడియా గుప్తీకరించబడింది మరియు దానిని డీక్రిప్ట్ చేయడానికి మాకు కీలు లేవు.",
			unplayable: "ఈ మీడియాకు ప్లేయర్ మద్దతు ఇవ్వదు.",
			title: "ఏదో తప్పు జరిగింది.",
			unexpected: "ఒక లోపం సంభవించింది. దయచేసి మళ్ళీ ప్రయత్నించండి."
		},
		common: {
			empty: "",
			ok: "మూసివేయండి"
		},
		menu: {
			settings: "సెట్టింగ్‌లు",
			quality: "నాణ్యత",
			audio: "ఆడియో",
			default: "డిఫాల్ట్",
			speed: "వేగం",
			captions: "శీర్షికలు",
			playbackRate: "ప్లేబ్యాక్ రేట్",
			back: "వెనుకకు",
			off: "ఆఫ్",
			auto: "ఆటో",
			autoWithLabel: "ఆటో ({label})",
			subtitles: "ఉపశీర్షికలు"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/th.js
var th_exports = __exportAll({ default: () => th_default });
var th_default;
var init_th = __esmMin((() => {
	th_default = {
		buttons: {
			play: "เล่น",
			pause: "หยุดชั่วคราว",
			replay: "เล่นซ้ำ",
			mute: "ปิดเสียง",
			unmute: "ยกเลิกการปิดเสียง"
		},
		seek: {
			forward: "ข้ามไปข้างหน้า {seconds} วินาที",
			backward: "ข้ามไปข้างหลัง {seconds} วินาที"
		},
		fullscreen: {
			enter: "แบบเต็มหน้าจอ",
			exit: "ออกจากเต็มหน้าจอ"
		},
		captions: {
			enable: "เปิดคำบรรยาย",
			disable: "ปิดคำบรรยาย"
		},
		pip: {
			enter: "การเล่นภาพควบคู่",
			exit: "ออกจากการเล่นภาพควบคู่"
		},
		live: {
			playing: "กำลังถ่ายทอดสด",
			seekToEdge: "ไปยังจุดถ่ายทอดสด",
			badge: "ถ่ายทอดสด"
		},
		cast: {
			start: "เริ่มแคสต์",
			stop: "หยุดแคสต์",
			connecting: "กำลังเชื่อมต่อ"
		},
		airplay: {
			start: "เริ่ม AirPlay",
			stop: "หยุด AirPlay"
		},
		slider: { seek: "ค้นหา" },
		time: {
			current: "เวลาปัจจุบัน",
			duration: "ระยะเวลา",
			remaining: "เวลาที่เหลือ",
			elapsedSuffix: "เวลาที่ผ่านไป {duration}",
			durationSuffix: "ระยะเวลา {duration}",
			remainingSuffix: "เหลือ {duration}",
			showElapsed: "แสดงเวลาที่ผ่านไป, {duration}.",
			showDuration: "แสดงระยะเวลา, {duration}.",
			showRemaining: "แสดงเวลาที่เหลือ, {duration}.",
			toggleElapsed: "สลับระหว่างเวลาที่ผ่านไปกับเวลาที่เหลือ",
			toggleDuration: "สลับระหว่างระยะเวลากับเวลาที่เหลือ",
			position: "{current} ของ {duration}",
			unknown: "ไม่ได้โหลดสื่อ ไม่ทราบเวลา"
		},
		playback: { rate: "อัตราการเล่น {rate}" },
		volume: {
			mutedValue: "{percent}, ปิดเสียง",
			muted: "ปิดเสียงแล้ว",
			label: "ระดับเสียง",
			value: "ระดับเสียง {value}"
		},
		status: {
			captionsOn: "เปิดคำอธิบายภาพ",
			captionsOff: "ปิดคำอธิบายภาพ",
			paused: "หยุดชั่วคราว",
			playing: "กำลังเล่น",
			fullscreen: "เต็มหน้าจอ",
			pip: "ภาพซ้อนภาพ",
			exitPip: "ออกจากภาพซ้อนภาพ",
			seekedTo: "เลื่อนไปที่ {time}"
		},
		container: { label: "เครื่องเล่นสื่อ" },
		errors: {
			aborted: "คุณยกเลิกการเล่นสื่อแล้ว",
			network: "ข้อผิดพลาดของเครือข่ายทำให้การดาวน์โหลดสื่อไม่สำเร็จเป็นบางส่วน",
			decode: "การเล่นสื่อถูกยกเลิกเนื่องจากปัญหาเกี่ยวกับความเสียหาย หรือเนื่องจากสื่อใช้ฟีเจอร์ที่เบราว์เซอร์ของคุณไม่รองรับ",
			source: "ไม่สามารถโหลดสื่อได้ โดยอาจเป็นเพราะเซิร์ฟเวอร์หรือเครือข่ายล้มเหลว หรือเพราะรูปแบบไม่ได้รับการรองรับ",
			encrypted: "สื่อถูกเข้ารหัสลับแล้ว และเราไม่มีคีย์ที่จะถอดรหัสลับดังกล่าว",
			unplayable: "เครื่องเล่นสื่อไม่รองรับสื่อนี้",
			title: "เกิดข้อผิดพลาด",
			unexpected: "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง"
		},
		common: {
			empty: "",
			ok: "ปิด"
		},
		menu: {
			settings: "การตั้งค่า",
			quality: "คุณภาพ",
			audio: "เสียง",
			default: "ค่าเริ่มต้น",
			speed: "ความเร็ว",
			captions: "คำบรรยาย",
			playbackRate: "อัตราการเล่น",
			back: "กลับ",
			off: "ปิด",
			auto: "อัตโนมัติ",
			autoWithLabel: "อัตโนมัติ ({label})",
			subtitles: "คำบรรยาย"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/tr.js
var tr_exports = __exportAll({ default: () => tr_default });
var tr_default;
var init_tr = __esmMin((() => {
	tr_default = {
		buttons: {
			play: "Oynat",
			pause: "Duraklat",
			replay: "Yeniden Oynat",
			mute: "Sessiz",
			unmute: "Sesi Aç"
		},
		seek: {
			forward: "{seconds} saniye ileri sar",
			backward: "{seconds} saniye geri sar"
		},
		fullscreen: {
			enter: "Tam Ekran",
			exit: "Tam ekrandan çık"
		},
		captions: {
			enable: "Altyazıları aç",
			disable: "Altyazıları kapat"
		},
		pip: {
			enter: "Mini oynatıcı",
			exit: "Mini oynatıcıdan çık"
		},
		live: {
			playing: "Canlı oynatılıyor",
			seekToEdge: "Canlıya git",
			badge: "Canlı"
		},
		cast: {
			start: "Yansıtmayı başlat",
			stop: "Yansıtmayı durdur",
			connecting: "Bağlanıyor"
		},
		airplay: {
			start: "AirPlay'i başlat",
			stop: "AirPlay'i durdur"
		},
		slider: { seek: "Ara" },
		time: {
			current: "Süre",
			duration: "Toplam Süre",
			remaining: "Kalan Süre",
			elapsedSuffix: "{duration} geçen süre",
			durationSuffix: "{duration} toplam süre",
			remainingSuffix: "{duration} kaldı",
			showElapsed: "Geçen süreyi göster, {duration}.",
			showDuration: "Süreyi göster, {duration}.",
			showRemaining: "Kalan süreyi göster, {duration}.",
			toggleElapsed: "Geçen süre ile kalan süre arasında geçiş yapın.",
			toggleDuration: "Toplam süre ile kalan süre arasında geçiş yapın.",
			position: "{current} / {duration}",
			unknown: "Medya yüklenmedi, süre bilinmiyor."
		},
		playback: { rate: "Oynatma Hızı {rate}" },
		volume: {
			mutedValue: "{percent}, sessiz",
			muted: "Sessiz",
			label: "Ses",
			value: "Ses {value}"
		},
		status: {
			captionsOn: "Altyazılar açık",
			captionsOff: "Altyazılar kapalı",
			paused: "Duraklatıldı",
			playing: "Oynatılıyor",
			fullscreen: "Tam ekran",
			pip: "Resim içinde resim",
			exitPip: "Resim içinde resimden çık",
			seekedTo: "{time} konumuna gidildi"
		},
		container: { label: "Medya oynatıcı" },
		errors: {
			aborted: "Medyayı oynatmayı iptal ettiniz",
			network: "Medya indirme işleminin kısmen başarısız olmasına neden olan bir ağ sorunu oluştu.",
			decode: "Medya oynatma, bir bozulma sorunu nedeniyle veya medya, tarayıcınızın desteklemediği özellikleri kullandığı için durduruldu.",
			source: "Sunucu veya ağ hatasından ya da biçim desteklenmediğinden medya yüklenemedi.",
			encrypted: "Medya, şifrelenmiş bir kaynaktan geliyor ve oynatmak için gerekli anahtar bulunamadı.",
			unplayable: "Bu medya oynatıcı tarafından desteklenmiyor.",
			title: "Bir şeyler ters gitti.",
			unexpected: "Bir hata oluştu. Lütfen tekrar deneyin."
		},
		common: {
			empty: "",
			ok: "Kapat"
		},
		menu: {
			settings: "Ayarlar",
			quality: "Kalite",
			audio: "Ses",
			default: "Varsayılan",
			speed: "Hız",
			captions: "Altyazılar",
			playbackRate: "Oynatma hızı",
			back: "Geri",
			off: "Kapalı",
			auto: "Otomatik",
			autoWithLabel: "Otomatik ({label})",
			subtitles: "Altyazılar"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/uk.js
var uk_exports = __exportAll({ default: () => uk_default });
var uk_default;
var init_uk = __esmMin((() => {
	uk_default = {
		buttons: {
			play: "Відтворити",
			pause: "Призупинити",
			replay: "Відтворити знову",
			mute: "Без звуку",
			unmute: "Зі звуком"
		},
		seek: {
			forward: "Перемотати вперед на {seconds} с",
			backward: "Перемотати назад на {seconds} с"
		},
		fullscreen: {
			enter: "Повноекранний режим",
			exit: "Вийти з повноекранного режиму"
		},
		captions: {
			enable: "Увімкнути субтитри",
			disable: "Вимкнути субтитри"
		},
		pip: {
			enter: "Зображення в зображенні",
			exit: "Вийти із режиму зображення в зображенні"
		},
		live: {
			playing: "Прямий ефір",
			seekToEdge: "Перейти до прямого ефіру",
			badge: "На живо"
		},
		cast: {
			start: "Почати трансляцію",
			stop: "Зупинити трансляцію",
			connecting: "Підключення"
		},
		airplay: {
			start: "Запустити AirPlay",
			stop: "Зупинити AirPlay"
		},
		slider: { seek: "Перемотка" },
		time: {
			current: "Поточний час",
			duration: "Тривалість",
			remaining: "Час, що залишився",
			elapsedSuffix: "{duration} минулого часу",
			durationSuffix: "{duration} тривалість",
			remainingSuffix: "Залишилось {duration}",
			showElapsed: "Показати минулий час, {duration}.",
			showDuration: "Показати тривалість, {duration}.",
			showRemaining: "Показати час, що залишився, {duration}.",
			toggleElapsed: "Перемикання між минулим часом і часом, що залишився.",
			toggleDuration: "Перемикання між тривалістю і часом, що залишився.",
			position: "{current} з {duration}",
			unknown: "Медіафайл не завантажено, час невідомий."
		},
		playback: { rate: "Швидкість відтворення {rate}" },
		volume: {
			mutedValue: "{percent}, вимкнено",
			muted: "Вимкнено",
			label: "Гучність",
			value: "Гучність {value}"
		},
		status: {
			captionsOn: "Підписи увімкнено",
			captionsOff: "Підписи вимкнено",
			paused: "На паузі",
			playing: "Відтворення",
			fullscreen: "Повноекранний режим",
			pip: "Зображення в зображенні",
			exitPip: "Вийти із режиму зображення в зображенні",
			seekedTo: "Перехід до позначки {time}"
		},
		container: { label: "Медіапрогравач" },
		errors: {
			aborted: "Ви припинили відтворення відео",
			network: "Помилка мережі викликала збій під час завантаження відео.",
			decode: "Відтворення відео було припинено через пошкодження або у зв'язку з тим, що відео використовує функції, які не підтримуються вашим браузером.",
			source: "Неможливо завантажити відео через мережевий чи серверний збій або формат не підтримується.",
			encrypted: "Відео в зашифрованому вигляді, і ми не маємо ключі для розшифровки.",
			unplayable: "Цей медіафайл не підтримується програвачем.",
			title: "Щось пішло не так.",
			unexpected: "Сталася помилка. Будь ласка, спробуйте ще раз."
		},
		common: {
			empty: "",
			ok: "Закрити"
		},
		menu: {
			settings: "Налаштування",
			quality: "Якість",
			audio: "Аудіо",
			default: "За замовчуванням",
			speed: "Швидкість",
			captions: "Субтитри",
			playbackRate: "Швидкість відтворення",
			back: "Назад",
			off: "Вимкнено",
			auto: "Авто",
			autoWithLabel: "Авто ({label})",
			subtitles: "Субтитри"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/vi.js
var vi_exports = __exportAll({ default: () => vi_default });
var vi_default;
var init_vi = __esmMin((() => {
	vi_default = {
		buttons: {
			play: "Phát",
			pause: "Tạm dừng",
			replay: "Phát lại",
			mute: "Tắt tiếng",
			unmute: "Bật âm thanh"
		},
		seek: {
			forward: "Tua tới {seconds} giây",
			backward: "Tua lại {seconds} giây"
		},
		fullscreen: {
			enter: "Toàn màn hình",
			exit: "Thoát toàn màn hình"
		},
		captions: {
			enable: "Bật phụ đề",
			disable: "Tắt chú thích"
		},
		pip: {
			enter: "Màn hình trong màn hình",
			exit: "Thoát màn hình trong màn hình"
		},
		live: {
			playing: "Đang phát trực tiếp",
			seekToEdge: "Tua tới trực tiếp",
			badge: "Trực tiếp"
		},
		cast: {
			start: "Bắt đầu truyền phát",
			stop: "Dừng truyền phát",
			connecting: "Đang kết nối"
		},
		airplay: {
			start: "Bắt đầu AirPlay",
			stop: "Dừng AirPlay"
		},
		slider: { seek: "Tua" },
		time: {
			current: "Thời gian hiện tại",
			duration: "Độ dài",
			remaining: "Thời gian còn lại",
			elapsedSuffix: "{duration} thời gian đã phát",
			durationSuffix: "{duration} thời lượng",
			remainingSuffix: "Còn {duration}",
			showElapsed: "Hiển thị thời gian đã phát, {duration}.",
			showDuration: "Hiển thị thời lượng, {duration}.",
			showRemaining: "Hiển thị thời gian còn lại, {duration}.",
			toggleElapsed: "Chuyển đổi giữa thời gian đã phát và thời gian còn lại.",
			toggleDuration: "Chuyển đổi giữa thời lượng và thời gian còn lại.",
			position: "{current} của {duration}",
			unknown: "Phương tiện không tải được, thời gian không xác định."
		},
		playback: { rate: "Tỉ lệ phát lại {rate}" },
		volume: {
			mutedValue: "{percent}, đã tắt tiếng",
			muted: "Đã tắt tiếng",
			label: "Âm lượng",
			value: "Âm lượng {value}"
		},
		status: {
			captionsOn: "Bật chú thích",
			captionsOff: "Tắt chú thích",
			paused: "Đã tạm dừng",
			playing: "Đang phát",
			fullscreen: "Toàn màn hình",
			pip: "Màn hình trong màn hình",
			exitPip: "Thoát màn hình trong màn hình",
			seekedTo: "Đã chuyển đến {time}"
		},
		container: { label: "Trình phát đa phương tiện" },
		errors: {
			aborted: "Bạn đã hủy việc phát lại media.",
			network: "Một lỗi mạng dẫn đến việc tải media bị lỗi.",
			decode: "Phát media đã bị hủy do một sai lỗi hoặc media sử dụng những tính năng trình duyệt không hỗ trợ.",
			source: "Video không tải được, mạng hay server có lỗi hoặc định dạng không được hỗ trợ.",
			encrypted: "Media đã được mã hóa và chúng tôi không có khóa để giải mã.",
			unplayable: "Trình phát không hỗ trợ nội dung này.",
			title: "Đã xảy ra lỗi.",
			unexpected: "Đã xảy ra lỗi. Vui lòng thử lại."
		},
		common: {
			empty: "",
			ok: "Đóng"
		},
		menu: {
			settings: "Cài đặt",
			quality: "Chất lượng",
			audio: "Âm thanh",
			default: "Mặc định",
			speed: "Tốc độ",
			captions: "Phụ đề",
			playbackRate: "Tốc độ phát lại",
			back: "Quay lại",
			off: "Tắt",
			auto: "Tự động",
			autoWithLabel: "Tự động ({label})",
			subtitles: "Phụ đề"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/zh-CN.js
var zh_CN_exports = __exportAll({ default: () => zh_CN_default });
var zh_CN_default;
var init_zh_CN = __esmMin((() => {
	zh_CN_default = {
		buttons: {
			play: "播放",
			pause: "暂停",
			replay: "重新播放",
			mute: "静音",
			unmute: "开启音效"
		},
		seek: {
			forward: "快进 {seconds} 秒",
			backward: "快退 {seconds} 秒"
		},
		fullscreen: {
			enter: "全屏",
			exit: "退出全屏"
		},
		captions: {
			enable: "开启字幕",
			disable: "关闭字幕"
		},
		pip: {
			enter: "画中画",
			exit: "退出画中画"
		},
		live: {
			playing: "正在直播",
			seekToEdge: "跳转到直播",
			badge: "直播"
		},
		cast: {
			start: "开始投屏",
			stop: "停止投屏",
			connecting: "正在连接"
		},
		airplay: {
			start: "启动 AirPlay",
			stop: "停止 AirPlay"
		},
		slider: { seek: "定位" },
		time: {
			current: "当前时间",
			duration: "时长",
			remaining: "剩余时间",
			elapsedSuffix: "已播放时间 {duration}",
			durationSuffix: "时长 {duration}",
			remainingSuffix: "剩余 {duration}",
			showElapsed: "显示已播放时间, {duration}.",
			showDuration: "显示时长, {duration}.",
			showRemaining: "显示剩余时间, {duration}.",
			toggleElapsed: "在已播放时间和剩余时间之间切换。",
			toggleDuration: "在时长和剩余时间之间切换。",
			position: "{current}，总时长 {duration}",
			unknown: "媒体未加载，时间未知。"
		},
		playback: { rate: "播放速度 {rate}" },
		volume: {
			mutedValue: "{percent}，已静音",
			muted: "已静音",
			label: "音量",
			value: "音量 {value}"
		},
		status: {
			captionsOn: "字幕已开启",
			captionsOff: "字幕已关闭",
			paused: "已暂停",
			playing: "正在播放",
			fullscreen: "全屏",
			pip: "画中画",
			exitPip: "退出画中画",
			seekedTo: "已跳转至 {time}"
		},
		container: { label: "媒体播放器" },
		errors: {
			aborted: "视频播放被终止",
			network: "网络错误导致视频下载中途失败。",
			decode: "由于视频文件损坏或是该视频使用了你的浏览器不支持的功能，播放终止。",
			source: "视频因格式不支持或者服务器或网络的问题无法加载。",
			encrypted: "视频已加密，无法解密。",
			unplayable: "播放器不支持此媒体。",
			title: "出现问题。",
			unexpected: "发生错误，请重试。"
		},
		common: {
			empty: "",
			ok: "关闭"
		},
		menu: {
			settings: "设置",
			quality: "画质",
			audio: "音频",
			default: "默认",
			speed: "速度",
			captions: "字幕",
			playbackRate: "播放速度",
			back: "返回",
			off: "关闭",
			auto: "自动",
			autoWithLabel: "自动（{label}）",
			subtitles: "字幕"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/zh-TW.js
var zh_TW_exports = __exportAll({ default: () => zh_TW_default });
var zh_TW_default;
var init_zh_TW = __esmMin((() => {
	zh_TW_default = {
		buttons: {
			play: "播放",
			pause: "暫停",
			replay: "重播",
			mute: "靜音",
			unmute: "開啟音效"
		},
		seek: {
			forward: "快轉 {seconds} 秒",
			backward: "倒轉 {seconds} 秒"
		},
		fullscreen: {
			enter: "全螢幕",
			exit: "退出全螢幕"
		},
		captions: {
			enable: "開啟字幕",
			disable: "關閉字幕"
		},
		pip: {
			enter: "子母畫面",
			exit: "離開子母畫面"
		},
		live: {
			playing: "正在直播",
			seekToEdge: "跳轉至直播",
			badge: "直播"
		},
		cast: {
			start: "開始投屏",
			stop: "停止投屏",
			connecting: "連線中"
		},
		airplay: {
			start: "啟動 AirPlay",
			stop: "停止 AirPlay"
		},
		slider: { seek: "定位" },
		time: {
			current: "目前時間",
			duration: "總共時間",
			remaining: "剩餘時間",
			elapsedSuffix: "已播放時間 {duration}",
			durationSuffix: "時長 {duration}",
			remainingSuffix: "剩餘 {duration}",
			showElapsed: "顯示已播放時間, {duration}.",
			showDuration: "顯示時長, {duration}.",
			showRemaining: "顯示剩餘時間, {duration}.",
			toggleElapsed: "在已播放時間和剩餘時間之間切換。",
			toggleDuration: "在時長和剩餘時間之間切換。",
			position: "{current}，總時長 {duration}",
			unknown: "媒體未載入，時間未知。"
		},
		playback: { rate: "播放速率 {rate}" },
		volume: {
			mutedValue: "{percent}，已靜音",
			muted: "已靜音",
			label: "音量",
			value: "音量 {value}"
		},
		status: {
			captionsOn: "字幕已開啟",
			captionsOff: "字幕已關閉",
			paused: "已暫停",
			playing: "正在播放",
			fullscreen: "全螢幕",
			pip: "子母畫面",
			exitPip: "離開子母畫面",
			seekedTo: "已跳轉至 {time}"
		},
		container: { label: "媒體播放器" },
		errors: {
			aborted: "影片播放已終止",
			network: "網路錯誤導致影片下載失敗。",
			decode: "由於影片檔案損毀或是該影片使用了您的瀏覽器不支援的功能，已終止播放媒體。",
			source: "因格式不支援、伺服器或網路的問題無法載入媒體。",
			encrypted: "媒體已加密，無法解密。",
			unplayable: "播放器不支援此媒體。",
			title: "發生問題。",
			unexpected: "發生錯誤，請重試。"
		},
		common: {
			empty: "",
			ok: "關閉"
		},
		menu: {
			settings: "設定",
			quality: "畫質",
			audio: "音訊",
			default: "預設",
			speed: "速度",
			captions: "字幕",
			playbackRate: "播放速率",
			back: "返回",
			off: "關閉",
			auto: "自動",
			autoWithLabel: "自動（{label}）",
			subtitles: "字幕"
		}
	};
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/pt.js
var pt_exports = __exportAll({ default: () => pt_BR_default });
var init_pt = __esmMin((() => {
	init_pt_BR();
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/locales/zh.js
var zh_exports = __exportAll({ default: () => zh_CN_default });
var init_zh = __esmMin((() => {
	init_zh_CN();
}));
//#endregion
//#region node_modules/@videojs/core/dist/default/core/i18n/load-locale.js
var loaders = {
	ar: () => Promise.resolve().then(() => (init_ar(), ar_exports)),
	az: () => Promise.resolve().then(() => (init_az(), az_exports)),
	bs: () => Promise.resolve().then(() => (init_bs(), bs_exports)),
	bg: () => Promise.resolve().then(() => (init_bg(), bg_exports)),
	bn: () => Promise.resolve().then(() => (init_bn(), bn_exports)),
	ca: () => Promise.resolve().then(() => (init_ca(), ca_exports)),
	cs: () => Promise.resolve().then(() => (init_cs(), cs_exports)),
	cy: () => Promise.resolve().then(() => (init_cy(), cy_exports)),
	da: () => Promise.resolve().then(() => (init_da(), da_exports)),
	de: () => Promise.resolve().then(() => (init_de(), de_exports)),
	el: () => Promise.resolve().then(() => (init_el(), el_exports)),
	es: () => Promise.resolve().then(() => (init_es(), es_exports)),
	et: () => Promise.resolve().then(() => (init_et(), et_exports)),
	eu: () => Promise.resolve().then(() => (init_eu(), eu_exports)),
	fa: () => Promise.resolve().then(() => (init_fa(), fa_exports)),
	fi: () => Promise.resolve().then(() => (init_fi(), fi_exports)),
	fr: () => Promise.resolve().then(() => (init_fr(), fr_exports)),
	gd: () => Promise.resolve().then(() => (init_gd(), gd_exports)),
	gl: () => Promise.resolve().then(() => (init_gl(), gl_exports)),
	he: () => Promise.resolve().then(() => (init_he(), he_exports)),
	hi: () => Promise.resolve().then(() => (init_hi(), hi_exports)),
	hr: () => Promise.resolve().then(() => (init_hr(), hr_exports)),
	hu: () => Promise.resolve().then(() => (init_hu(), hu_exports)),
	id: () => Promise.resolve().then(() => (init_id(), id_exports)),
	it: () => Promise.resolve().then(() => (init_it(), it_exports)),
	ja: () => Promise.resolve().then(() => (init_ja(), ja_exports)),
	ko: () => Promise.resolve().then(() => (init_ko(), ko_exports)),
	lt: () => Promise.resolve().then(() => (init_lt(), lt_exports)),
	lv: () => Promise.resolve().then(() => (init_lv(), lv_exports)),
	mr: () => Promise.resolve().then(() => (init_mr(), mr_exports)),
	nb: () => Promise.resolve().then(() => (init_nb(), nb_exports)),
	nl: () => Promise.resolve().then(() => (init_nl(), nl_exports)),
	nn: () => Promise.resolve().then(() => (init_nn(), nn_exports)),
	ne: () => Promise.resolve().then(() => (init_ne(), ne_exports)),
	oc: () => Promise.resolve().then(() => (init_oc(), oc_exports)),
	pl: () => Promise.resolve().then(() => (init_pl(), pl_exports)),
	"pt-br": () => Promise.resolve().then(() => (init_pt_BR(), pt_BR_exports)),
	"pt-pt": () => Promise.resolve().then(() => (init_pt_PT(), pt_PT_exports)),
	ro: () => Promise.resolve().then(() => (init_ro(), ro_exports)),
	ru: () => Promise.resolve().then(() => (init_ru(), ru_exports)),
	sk: () => Promise.resolve().then(() => (init_sk(), sk_exports)),
	sl: () => Promise.resolve().then(() => (init_sl(), sl_exports)),
	sr: () => Promise.resolve().then(() => (init_sr(), sr_exports)),
	sv: () => Promise.resolve().then(() => (init_sv(), sv_exports)),
	te: () => Promise.resolve().then(() => (init_te(), te_exports)),
	th: () => Promise.resolve().then(() => (init_th(), th_exports)),
	tr: () => Promise.resolve().then(() => (init_tr(), tr_exports)),
	uk: () => Promise.resolve().then(() => (init_uk(), uk_exports)),
	vi: () => Promise.resolve().then(() => (init_vi(), vi_exports)),
	"zh-cn": () => Promise.resolve().then(() => (init_zh_CN(), zh_CN_exports)),
	"zh-tw": () => Promise.resolve().then(() => (init_zh_TW(), zh_TW_exports)),
	pt: () => Promise.resolve().then(() => (init_pt(), pt_exports)),
	zh: () => Promise.resolve().then(() => (init_zh(), zh_exports))
};
async function loadLocale(tag) {
	if (hasRegisteredLocale(tag)) return void 0;
	for (const chainTag of findLocaleKeys(tag)) {
		if (hasRegisteredLocale(chainTag)) return void 0;
		const load = loaders[getCanonicalLocaleKey(chainTag)];
		if (load) return flattenTranslations((await load()).default);
	}
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/i18n/resolve-text.js
function resolveText(text) {
	return typeof text === "string" ? text : text.text;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/i18n/text.js
function isText(value) {
	return isObject(value) && "key" in value && "text" in value;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/i18n/utils/interpolate.js
var PLACEHOLDER = /\{([^{}]+)\}/g;
function interpolate(template, params) {
	if (!params) return template;
	return template.replace(PLACEHOLDER, (match, name) => {
		return Object.hasOwn(params, name) ? String(params[name]) : match;
	});
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/i18n/translate-text.js
function translateText(text, translatorOrParams, params) {
	if (typeof text === "string") return text;
	if (typeof translatorOrParams === "function") return translatorOrParams(text, params);
	return interpolate(resolveText(text), translatorOrParams ?? params);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/i18n/translator.js
function createTranslator(translations, locale) {
	const translate = (input, params) => {
		const options = params;
		const isDescriptor = typeof input !== "string";
		const key = isDescriptor ? input.key : input;
		const translation = translations[key];
		const fallback = options?.default;
		const values = options ? { ...options } : void 0;
		if (values) delete values.default;
		return interpolate(translation ?? (isDescriptor ? input.text : fallback) ?? String(key), values);
	};
	return translate;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/text-track.js
function getTrackId(track, index) {
	return track.id || `track:${index}:${track.kind}:${track.language}:${track.label}`;
}
function getSubtitlesTracks(media) {
	return Array.from(media.textTracks).map((track, index) => ({
		id: getTrackId(track, index),
		track
	})).filter(({ track }) => isCaptionOrSubtitleTrack(track)).sort((a, b) => a.track.kind > b.track.kind ? 1 : a.track.kind < b.track.kind ? -1 : 0);
}
function showOnly(tracks, active) {
	for (const { track } of tracks) {
		const mode = track === active ? "showing" : "disabled";
		if (track.mode !== mode) track.mode = mode;
	}
}
function toCorsMode(value) {
	if (isNil(value)) return null;
	return value.toLowerCase() === "use-credentials" ? "use-credentials" : "anonymous";
}
function findLocaleTrack(tracks, locale) {
	const localeKey = getCanonicalLocaleKey(locale);
	const keys = findLocaleKeys(locale);
	if (localeKey !== "en" && !localeKey.startsWith(`en-`)) keys.pop();
	for (const key of keys) {
		const exact = tracks.find(({ track }) => getCanonicalLocaleKey(track.language) === key);
		if (exact) return exact;
		const regional = tracks.find(({ track }) => getCanonicalLocaleKey(track.language).startsWith(`${key}-`));
		if (regional) return regional;
	}
}
var textTrackFeature = definePlayerFeature({
	name: "textTrack",
	state: ({ target }) => {
		let lastShownId = null;
		return {
			chaptersCues: [],
			thumbnailCues: [],
			thumbnailTrackSrc: null,
			thumbnailTrackCrossOrigin: null,
			textTrackList: [],
			subtitlesShowing: false,
			toggleSubtitles(forceShow) {
				const { media } = target();
				if (!isMediaTextTrackCapable(media)) return false;
				const subtitlesTracks = getSubtitlesTracks(media);
				if (!subtitlesTracks.length) return false;
				const showing = subtitlesTracks.find(({ track }) => track.mode === "showing");
				const nextShowing = forceShow ?? !showing;
				if (showing) lastShownId = showing.id;
				if (!nextShowing) {
					showOnly(subtitlesTracks, null);
					return false;
				}
				const next = showing ?? subtitlesTracks.find(({ id }) => id === lastShownId) ?? findLocaleTrack(subtitlesTracks, globalThis.navigator?.language ?? "") ?? subtitlesTracks[0];
				lastShownId = next.id;
				showOnly(subtitlesTracks, next.track);
				return true;
			},
			selectSubtitlesTrack(value) {
				const { media } = target();
				if (!isMediaTextTrackCapable(media)) return;
				const subtitlesTracks = getSubtitlesTracks(media);
				if (!subtitlesTracks.length) return;
				if (value === "off") {
					const showing = subtitlesTracks.find(({ track }) => track.mode === "showing");
					if (showing) lastShownId = showing.id;
					showOnly(subtitlesTracks, null);
					return;
				}
				const active = subtitlesTracks.find(({ id }) => id === value);
				if (!active) return;
				lastShownId = active.id;
				showOnly(subtitlesTracks, active.track);
			}
		};
	},
	attach({ target, signal, set }) {
		const { media } = target;
		if (!isMediaTextTrackCapable(media)) return;
		let trackCleanup = null;
		const sync = () => {
			trackCleanup?.abort();
			trackCleanup = new AbortController();
			let chaptersTrack = null;
			let thumbnailTrack = null;
			const textTrackList = [];
			let subtitlesShowing = false;
			for (let i = 0; i < media.textTracks.length; i++) {
				const track = media.textTracks[i];
				if (!chaptersTrack && track.kind === "chapters") chaptersTrack = track;
				if (!thumbnailTrack && track.kind === "metadata" && track.label === "thumbnails") thumbnailTrack = track;
				textTrackList.push({
					id: getTrackId(track, i),
					kind: track.kind,
					label: track.label,
					language: track.language,
					mode: track.mode
				});
				if (isCaptionOrSubtitleTrack(track) && track.mode === "showing") subtitlesShowing = true;
			}
			const chaptersCues = chaptersTrack?.cues ? Array.from(chaptersTrack.cues) : [];
			const thumbnailCues = thumbnailTrack?.cues ? Array.from(thumbnailTrack.cues) : [];
			let thumbnailTrackSrc = null;
			let thumbnailTrackCrossOrigin = null;
			if (thumbnailTrack) {
				thumbnailTrackSrc = findTrackElement(media, thumbnailTrack)?.src ?? null;
				thumbnailTrackCrossOrigin = isMediaSourceCapable(media) ? toCorsMode(media.crossOrigin) : null;
			}
			const tracks = isQuerySelectorAllCapable(media) && media.querySelectorAll("track") || [];
			const shadowTracks = media instanceof HTMLElement && media.shadowRoot?.querySelectorAll("track") || [];
			for (const trackEl of [...tracks, ...shadowTracks]) if (!trackEl.track?.cues?.length) listen(trackEl, "load", sync, { signal: trackCleanup.signal });
			set({
				chaptersCues,
				thumbnailCues,
				thumbnailTrackSrc,
				thumbnailTrackCrossOrigin,
				textTrackList,
				subtitlesShowing
			});
		};
		sync();
		const textTracks = media.textTracks;
		if (textTracks instanceof EventTarget) {
			listen(textTracks, "addtrack", sync, { signal });
			listen(textTracks, "removetrack", sync, { signal });
			listen(textTracks, "change", sync, { signal });
		}
		listen(media, "loadstart", sync, { signal });
		signal.addEventListener("abort", () => trackCleanup?.abort(), { once: true });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/signal-keys.js
var signalKeys = { seek: Symbol.for("@videojs/seek") };
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/time.js
var timeFeature = definePlayerFeature({
	name: "time",
	state: ({ target, signals, set }) => ({
		currentTime: 0,
		duration: 0,
		seeking: false,
		async seek(time) {
			const { media } = target(), signal = signals.supersede(signalKeys.seek);
			if (!isMediaSeekCapable(media) || !isMediaSourceCapable(media)) return 0;
			if (!hasMetadata(media)) {
				if (!await onEvent(media, "loadedmetadata", { signal }).catch(() => false)) return media.currentTime;
			}
			const clampedTime = Math.max(0, Math.min(time, media.duration || Infinity));
			set({
				currentTime: clampedTime,
				seeking: true
			});
			media.currentTime = clampedTime;
			await onEvent(media, "seeked", { signal }).catch(noop);
			return media.currentTime;
		}
	}),
	attach({ target, signal, set, get }) {
		const { media } = target;
		if (!isMediaSeekCapable(media)) return;
		const resolveDuration = () => {
			const { duration } = media;
			if (duration === Number.POSITIVE_INFINITY && isMediaBufferCapable(media)) {
				const { seekable } = media;
				return seekable.length > 0 ? seekable.end(seekable.length - 1) : 0;
			}
			return Number.isFinite(duration) ? duration : 0;
		};
		const sync = () => set({
			currentTime: media.currentTime,
			duration: resolveDuration(),
			seeking: media.seeking
		});
		const syncUnlessSeeking = () => {
			if (get().seeking) return;
			sync();
		};
		sync();
		listen(media, "timeupdate", syncUnlessSeeking, { signal });
		listen(media, "durationchange", sync, { signal });
		listen(media, "seeking", sync, { signal });
		listen(media, "seeked", sync, { signal });
		listen(media, "loadedmetadata", sync, { signal });
		listen(media, "emptied", sync, { signal });
		listen(media, "progress", syncUnlessSeeking, { signal });
	}
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/volume.js
var UNMUTE_VOLUME = .25;
var volumeFeature = definePlayerFeature({
	name: "volume",
	state: ({ target, set }) => ({
		volume: 1,
		muted: false,
		volumeAvailability: "unavailable",
		mutedAvailability: "unavailable",
		setVolume(volume) {
			const { media } = target();
			if (!isMediaVolumeCapable(media)) return 0;
			const clamped = Math.max(0, Math.min(1, volume));
			if (clamped > 0 && media.muted) media.muted = false;
			media.volume = clamped;
			set({
				volume: media.volume,
				muted: media.muted
			});
			return media.volume;
		},
		toggleMuted() {
			const { media } = target();
			if (!isMediaMutedCapable(media)) return false;
			if (!isMediaVolumeCapable(media)) {
				media.muted = !media.muted;
				return media.muted;
			}
			if (media.muted || media.volume === 0) {
				media.muted = false;
				if (media.volume === 0) media.volume = UNMUTE_VOLUME;
			} else media.muted = true;
			return media.muted;
		}
	}),
	attach({ target, signal, set }) {
		const { media } = target;
		const volumeCapable = isMediaVolumeCapable(media);
		const mutedCapable = isMediaMutedCapable(media);
		if (!volumeCapable && !mutedCapable) return;
		set({
			volumeAvailability: volumeCapable ? canSetVolume() : "unavailable",
			mutedAvailability: mutedCapable ? "available" : "unavailable"
		});
		const sync = () => set({
			volume: volumeCapable ? media.volume : 1,
			muted: mutedCapable ? media.muted : false
		});
		sync();
		listen(media, "volumechange", sync, { signal });
	}
});
function canSetVolume() {
	const video = document.createElement("video");
	try {
		video.volume = .5;
		return video.volume === .5 ? "available" : "unsupported";
	} catch {
		return "unsupported";
	}
}
//#endregion
//#region node_modules/@videojs/store/dist/default/core/combine.js
function combine(...slices) {
	const derivedDefinitions = slices.map((slice) => slice.derived ?? {});
	return {
		state: (ctx) => {
			const states = slices.map((slice) => slice.state(ctx));
			return Object.assign({}, ...states);
		},
		preserve: Array.from(new Set(slices.flatMap((slice) => slice.preserve ?? []))),
		derived: Object.assign({}, ...derivedDefinitions),
		attach: (ctx) => {
			for (const slice of slices) try {
				slice.attach?.(ctx);
			} catch (err) {
				ctx.reportError(err);
			}
		}
	};
}
//#endregion
//#region node_modules/@videojs/store/dist/default/core/selector.js
var stateContext = {
	target: throwNoTargetError,
	signals: new AbortControllerRegistry(),
	get: throwNoTargetError,
	set: throwNoTargetError
};
function createSelector(slice) {
	const initialState = slice.state(stateContext);
	const keys = [...Object.keys(initialState), ...Object.keys(slice.derived ?? {})];
	const firstKey = keys[0];
	if (!firstKey) return Object.assign(() => void 0, { displayName: slice.name });
	return Object.assign((state) => {
		if (!(firstKey in state)) return void 0;
		return pick(state, keys);
	}, { displayName: slice.name });
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/selectors.js
var selectAudioTrack = createSelector(audioTrackFeature);
var selectBuffer = createSelector(bufferFeature);
var selectControls = createSelector(controlsFeature);
var selectError = createSelector(errorFeature);
var selectFullscreen = createSelector(fullscreenFeature);
createSelector(liveFeature);
var selectMetadata = createSelector(metadataFeature);
var selectPiP = createSelector(pipFeature);
var selectPlayback = createSelector(playbackFeature);
var selectPlaybackRate = createSelector(playbackRateFeature);
var selectQuality = createSelector(qualityFeature);
var selectRemotePlayback = createSelector(remotePlaybackFeature);
createSelector(sourceFeature);
createSelector(streamTypeFeature);
var selectTextTrack = createSelector(textTrackFeature);
var selectTime = createSelector(timeFeature);
var selectVolume = createSelector(volumeFeature);
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/media-actions.js
var MEDIA_INPUT_ACTION_OVERRIDES = {
	seekStep({ store, value, key }) {
		const step = getMediaInputActionValue("seekStep", key, value);
		const time = selectTime(store.state);
		if (!time) return;
		time.seek(time.currentTime + step);
	},
	volumeStep({ store, value, key }) {
		const step = getMediaInputActionValue("volumeStep", key, value);
		const vol = selectVolume(store.state);
		if (!vol) return;
		vol.setVolume(vol.volume + step);
	},
	speedUp({ store }) {
		const rate = selectPlaybackRate(store.state);
		if (!rate) return;
		const { playbackRates, playbackRate } = rate;
		const idx = playbackRates.indexOf(playbackRate);
		const next = idx < 0 || idx >= playbackRates.length - 1 ? 0 : idx + 1;
		rate.setPlaybackRate(playbackRates[next]);
	},
	speedDown({ store }) {
		const rate = selectPlaybackRate(store.state);
		if (!rate) return;
		const { playbackRates, playbackRate } = rate;
		const idx = playbackRates.indexOf(playbackRate);
		const next = idx <= 0 ? playbackRates.length - 1 : idx - 1;
		rate.setPlaybackRate(playbackRates[next]);
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/gesture/actions.js
var GESTURE_ACTION_OVERRIDES = {
	seekStep: MEDIA_INPUT_ACTION_OVERRIDES.seekStep,
	volumeStep: MEDIA_INPUT_ACTION_OVERRIDES.volumeStep,
	speedUp: MEDIA_INPUT_ACTION_OVERRIDES.speedUp,
	speedDown: MEDIA_INPUT_ACTION_OVERRIDES.speedDown
};
function resolveGestureAction(name) {
	const override = GESTURE_ACTION_OVERRIDES[name];
	if (override) return override;
	return ({ store }) => {
		const method = store.state[name];
		if (isFunction(method)) method();
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/gesture/tap.js
var DOUBLETAP_WINDOW = 200;
var TapRecognizer = class {
	#lastTapTime = 0;
	#tapTimer = null;
	handleUp(matches, event) {
		if (matches.resolve("doubletap").length > 0) {
			const now = Date.now();
			if (now - this.#lastTapTime < DOUBLETAP_WINDOW) {
				this.#clearTimer();
				this.#lastTapTime = 0;
				matches.resolve("doubletap")[0]?.onActivate(event);
				return;
			}
			this.#lastTapTime = now;
			this.#clearTimer();
			this.#tapTimer = setTimeout(() => {
				this.#tapTimer = null;
				this.#lastTapTime = 0;
				matches.resolve("tap")[0]?.onActivate(event);
			}, DOUBLETAP_WINDOW);
			return;
		}
		matches.resolve("tap")[0]?.onActivate(event);
	}
	#clearTimer() {
		if (this.#tapTimer !== null) {
			clearTimeout(this.#tapTimer);
			this.#tapTimer = null;
		}
	}
	reset() {
		this.#clearTimer();
		this.#lastTapTime = 0;
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/gesture/create-tap-gesture.js
var recognizers = new WeakMap();
function getRecognizer(target) {
	let recognizer = recognizers.get(target);
	if (recognizer) return recognizer;
	recognizer = new TapRecognizer();
	recognizers.set(target, recognizer);
	return recognizer;
}
function createTapGesture(target, onActivate, options) {
	return getGestureCoordinator(target).add({
		type: "tap",
		recognizer: getRecognizer(target),
		onActivate,
		pointer: options?.pointer,
		region: options?.region,
		disabled: options?.disabled,
		action: options?.action,
		value: options?.value
	});
}
function createDoubleTapGesture(target, onActivate, options) {
	return getGestureCoordinator(target).add({
		type: "doubletap",
		recognizer: getRecognizer(target),
		onActivate,
		pointer: options?.pointer,
		region: options?.region,
		disabled: options?.disabled,
		action: options?.action,
		value: options?.value
	});
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/hotkey/actions.js
function isHotkeyToggleAction(action) {
	return action.startsWith("toggle");
}
var HOTKEY_ACTIONS = {
	togglePaused({ store }) {
		const playback = selectPlayback(store.state);
		if (!playback) return;
		playback.paused ? playback.play() : playback.pause();
	},
	toggleMuted({ store }) {
		selectVolume(store.state)?.toggleMuted();
	},
	toggleFullscreen({ store }) {
		const fs = selectFullscreen(store.state);
		if (!fs) return;
		fs.fullscreen ? fs.exitFullscreen() : fs.requestFullscreen();
	},
	toggleSubtitles({ store }) {
		selectTextTrack(store.state)?.toggleSubtitles();
	},
	togglePictureInPicture({ store }) {
		const pip = selectPiP(store.state);
		if (!pip) return;
		pip.pip ? pip.exitPictureInPicture() : pip.requestPictureInPicture();
	},
	seekStep: MEDIA_INPUT_ACTION_OVERRIDES.seekStep,
	volumeStep: MEDIA_INPUT_ACTION_OVERRIDES.volumeStep,
	speedUp: MEDIA_INPUT_ACTION_OVERRIDES.speedUp,
	speedDown: MEDIA_INPUT_ACTION_OVERRIDES.speedDown,
	seekToPercent({ store, value, key }) {
		const time = selectTime(store.state);
		if (!time) return;
		const buffer = selectBuffer(store.state);
		const duration = getTimeRangeEnd({
			duration: time.duration,
			seekable: buffer?.seekable ?? []
		});
		if (duration <= 0) return;
		let percent;
		if (!isUndefined(value)) percent = value;
		else if (key >= "0" && key <= "9") percent = Number(key) * 10;
		else return;
		time.seek(percent / 100 * duration);
	}
};
function resolveHotkeyAction(name) {
	return HOTKEY_ACTIONS[name];
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/hotkey/aria.js
var ARIA_MODIFIER_MAP = {
	shift: "Shift",
	ctrl: "Control",
	alt: "Alt",
	meta: "Meta"
};
var DISPLAY_MODIFIER_MAP = {
	shift: "Shift",
	ctrl: "Ctrl",
	alt: "Alt",
	meta: "Meta"
};
var MODIFIER_ORDER = [
	"ctrl",
	"shift",
	"alt",
	"meta"
];
function toAriaKeyShortcut(bindings) {
	return bindings.map((b) => {
		const parts = [];
		for (const mod of MODIFIER_ORDER) if (b.modifiers.has(mod)) parts.push(ARIA_MODIFIER_MAP[mod]);
		parts.push(b.originalKey);
		return parts.join("+");
	}).join(" ");
}
function toDisplayKeyShortcut(binding) {
	const parts = [];
	for (const mod of MODIFIER_ORDER) if (binding.modifiers.has(mod)) parts.push(DISPLAY_MODIFIER_MAP[mod]);
	parts.push(toDisplayKey(binding.originalKey));
	return parts.join("+");
}
function toDisplayKey(key) {
	return key.length === 1 ? key.toUpperCase() : key;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/hotkey/coordinator.js
var HotkeyCoordinator = class {
	#target;
	#bindings = [];
	#nextId = 0;
	#disconnect = null;
	#docDisconnect = null;
	#activationSubscribers = new Set();
	#shortcutSubscribers = new Set();
	#destroyed = false;
	constructor(target) {
		this.#target = target;
	}
	subscribe(callback) {
		this.#activationSubscribers.add(callback);
		return () => this.#activationSubscribers.delete(callback);
	}
	subscribeShortcutChanges(callback) {
		this.#shortcutSubscribers.add(callback);
		return () => this.#shortcutSubscribers.delete(callback);
	}
	add(options) {
		const binding = {
			parsed: parseHotkeyPattern(options.keys),
			options,
			id: this.#nextId++
		};
		this.#bindings.push(binding);
		this.#sortBindings();
		if (options.target === "document") this.#connectDocument();
		else this.#connect();
		this.#notify();
		let removed = false;
		return () => {
			if (removed) return;
			removed = true;
			const idx = this.#bindings.indexOf(binding);
			if (idx !== -1) this.#bindings.splice(idx, 1);
			this.#maybeDisconnect();
			this.#notify();
		};
	}
	getAriaKeys(action) {
		return this.getShortcut(action).aria;
	}
	getShortcut(action, value) {
		const bindings = this.#getActionBindings(action, value);
		if (!bindings.length) return {};
		const parsed = bindings.flatMap((binding) => binding.parsed);
		const preferred = bindings[bindings.length - 1];
		return {
			aria: toAriaKeyShortcut(parsed),
			shortcut: this.#formatDisplayShortcut(preferred)
		};
	}
	destroy() {
		if (this.#destroyed) return;
		this.#destroyed = true;
		this.#disconnect?.abort();
		this.#disconnect = null;
		this.#docDisconnect?.abort();
		this.#docDisconnect = null;
		this.#bindings = [];
		this.#notify();
		this.#activationSubscribers.clear();
		this.#shortcutSubscribers.clear();
	}
	#sortBindings() {
		this.#bindings.sort((a, b) => {
			const specDiff = b.parsed[0].modifiers.size - a.parsed[0].modifiers.size;
			if (specDiff !== 0) return specDiff;
			return a.id - b.id;
		});
	}
	#connect() {
		if (this.#disconnect) return;
		this.#disconnect = new AbortController();
		listen(this.#target, "keydown", this.#handleEvent, { signal: this.#disconnect.signal });
	}
	#connectDocument() {
		if (this.#docDisconnect) return;
		this.#docDisconnect = new AbortController();
		listen(document, "keydown", this.#handleEvent, { signal: this.#docDisconnect.signal });
	}
	#maybeDisconnect() {
		const hasPlayer = this.#bindings.some((b) => b.options.target !== "document");
		const hasDoc = this.#bindings.some((b) => b.options.target === "document");
		if (!hasPlayer) {
			this.#disconnect?.abort();
			this.#disconnect = null;
		}
		if (!hasDoc) {
			this.#docDisconnect?.abort();
			this.#docDisconnect = null;
		}
	}
	#handleEvent = (event) => {
		if (isInteractionLocked(this.#target)) return;
		if (event.key === "Unidentified") return;
		if (isInteractiveActivation(event)) return;
		if (event.defaultPrevented) return;
		const editable = isEditableTarget(event);
		for (const binding of this.#bindings) {
			const { options, parsed } = binding;
			if (options.disabled) continue;
			if (event.repeat && options.repeatable === false) continue;
			if (options.target === "document" !== (event.currentTarget === document)) continue;
			for (const p of parsed) {
				if (!matchesHotkeyEvent(p, event)) continue;
				if (editable && p.modifiers.size === 0) continue;
				if (this.#activationSubscribers.size > 0) {
					const activateEvent = {
						source: "hotkey",
						action: options.action,
						value: options.value,
						event
					};
					for (const cb of this.#activationSubscribers) try {
						cb(activateEvent);
					} catch (error) {}
				}
				event.preventDefault();
				options.onActivate(event, p.originalKey);
				return;
			}
		}
	};
	#getActionBindings(action, value) {
		return this.#bindings.filter((binding) => {
			if (binding.options.disabled) return false;
			if (binding.options.action !== action) return false;
			if (isUndefined(value)) return true;
			return binding.options.value === value;
		}).sort((a, b) => a.id - b.id);
	}
	#formatDisplayShortcut(binding) {
		if (binding.options.keys === "0-9") return binding.options.keys;
		return toDisplayKeyShortcut(binding.parsed[0]);
	}
	#notify() {
		for (const subscriber of this.#shortcutSubscribers) subscriber();
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/hotkey/hotkey.js
var MODIFIER_KEYS = new Set([
	"shift",
	"ctrl",
	"alt",
	"meta"
]);
function parseHotkeyPattern(pattern) {
	if (pattern === "0-9") return Array.from({ length: 10 }, (_, i) => ({
		modifiers: new Set(),
		key: String(i),
		originalKey: String(i)
	}));
	const segments = pattern.split("+");
	const rawKey = segments.pop();
	const modifiers = new Set();
	for (const seg of segments) {
		const lower = seg.toLowerCase();
		if (lower === "mod") modifiers.add(isMacOS() ? "meta" : "ctrl");
		else if (MODIFIER_KEYS.has(lower)) modifiers.add(lower);
	}
	return [{
		modifiers,
		key: rawKey === "Space" ? " " : rawKey.toLowerCase(),
		originalKey: rawKey
	}];
}
function isImplicitModifierKey(key) {
	return key.length === 1 && !/[a-z]/i.test(key);
}
function matchesHotkeyEvent(binding, event) {
	if (event.key === "Unidentified") return false;
	if (event.key.toLowerCase() !== binding.key) return false;
	const implicit = isImplicitModifierKey(event.key);
	const shiftKey = implicit ? event.shiftKey && binding.modifiers.has("shift") : event.shiftKey;
	const altKey = implicit ? event.altKey && binding.modifiers.has("alt") : event.altKey;
	if (shiftKey !== binding.modifiers.has("shift")) return false;
	if (event.ctrlKey !== binding.modifiers.has("ctrl")) return false;
	if (altKey !== binding.modifiers.has("alt")) return false;
	if (event.metaKey !== binding.modifiers.has("meta")) return false;
	return true;
}
var coordinators = new WeakMap();
function getHotkeyCoordinator(target) {
	let coordinator = coordinators.get(target);
	if (!coordinator) {
		coordinator = new HotkeyCoordinator(target);
		coordinators.set(target, coordinator);
	}
	return coordinator;
}
function createHotkey(target, options) {
	const coordinator = getHotkeyCoordinator(target);
	const key = parseHotkeyPattern(options.keys)[0]?.originalKey;
	return coordinator.add({
		...options,
		value: getMediaInputActionValue(options.action ?? "", key, options.value)
	});
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/hotkey/hotkey-events.js
var HOTKEY_SHORTCUT_CHANGE_EVENT = "hotkey-shortcut-change";
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/store/features/presets.js
var videoFeatures = [
	playbackFeature,
	playbackRateFeature,
	qualityFeature,
	audioTrackFeature,
	volumeFeature,
	timeFeature,
	sourceFeature,
	bufferFeature,
	fullscreenFeature,
	pipFeature,
	remotePlaybackFeature,
	controlsFeature,
	textTrackFeature,
	errorFeature,
	metadataFeature
];
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/button.js
function createButton(options) {
	const { onActivate, isDisabled } = options;
	return {
		role: "button",
		tabIndex: 0,
		onClick(event) {
			if (isDisabled()) {
				event.preventDefault();
				return;
			}
			onActivate(event, (event.detail ?? 0) > 0 ? "pointer" : "virtual");
		},
		onPointerDown(event) {
			if (isDisabled()) event.preventDefault();
		},
		onMouseDown(event) {
			if (isDisabled()) event.preventDefault();
		},
		onKeyDown(event) {
			if (event.target !== event.currentTarget) return;
			if (isDisabled()) {
				if (event.key !== "Tab") event.preventDefault();
				return;
			}
			if (event.key === "Enter") {
				event.preventDefault();
				onActivate(event, "keyboard");
			} else if (event.key === " ") event.preventDefault();
		},
		onKeyUp(event) {
			if (event.target !== event.currentTarget) return;
			if (isDisabled()) return;
			if (event.key === " ") onActivate(event, "keyboard");
		}
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/container.js
var DEFAULT_CONTAINER_ROLE = "group";
function applyContainerAttrs(element) {
	if (!element.hasAttribute("role")) element.setAttribute("role", DEFAULT_CONTAINER_ROLE);
	if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", String(0));
}
function focusContainer(element) {
	const active = getDeepActiveElement(element.ownerDocument);
	if (!active || active === element.ownerDocument.body || !containsComposed(element, active)) element.focus({ preventScroll: true });
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/dismiss-layer.js
function createDismissLayer(options) {
	const { transition } = options;
	const state = transition.state;
	const abort = new AbortController();
	let docAbort = null;
	function open(element) {
		if (abort.signal.aborted) return null;
		const { active, status } = state.current;
		if (active && status !== "ending") return null;
		if (status === "ending") transition.cancel();
		return transition.open(element);
	}
	function close(element) {
		const { active, status } = state.current;
		if (abort.signal.aborted || !active || status === "ending") return null;
		return transition.close(element);
	}
	function setupDocumentListeners() {
		cleanupDocumentListeners();
		if (typeof document === "undefined") return;
		docAbort = new AbortController();
		const { signal } = docAbort;
		listen(document, "keydown", handleKeydown, { signal });
		options.onDocumentActive?.(signal);
	}
	function cleanupDocumentListeners() {
		docAbort?.abort();
		docAbort = null;
	}
	function handleKeydown(event) {
		if (event.key !== "Escape") return;
		if (event.defaultPrevented) return;
		if (!state.current.active) return;
		if (!(options.closeOnEscape?.() ?? true)) return;
		options.onEscapeDismiss(event);
	}
	const unsubscribe = state.subscribe(() => {
		if (state.current.active && state.current.status !== "ending") setupDocumentListeners();
		else cleanupDocumentListeners();
	});
	abort.signal.addEventListener("abort", () => {
		unsubscribe();
		transition.destroy();
		cleanupDocumentListeners();
	});
	function destroy() {
		if (abort.signal.aborted) return;
		abort.abort();
	}
	return {
		input: state,
		open,
		close,
		signal: abort.signal,
		destroy
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/dialog.js
function createDialog(options) {
	let popupElement = null;
	let triggerElement = null;
	let previousFocus = null;
	let requestedInteractionRoot = null;
	let activeInteractionRoot = null;
	let releaseInteractionLock = null;
	let focusFrame = 0;
	const isolatedElements = new Map();
	const modality = createState({ documentModal: true });
	const layer = createDismissLayer({
		transition: options.transition,
		closeOnEscape: options.closeOnEscape,
		onEscapeDismiss(event) {
			if (!shouldHandleScopedEvent(event)) return;
			event.preventDefault();
			event.stopPropagation();
			applyClose();
		},
		onDocumentActive(signal) {
			listen(document, "keydown", handleDocumentKeydown, {
				capture: true,
				signal
			});
			listen(document, "focusin", handleDocumentFocusin, { signal });
		}
	});
	const state = layer.input;
	function applyOpen() {
		previousFocus = getDeepActiveElement();
		const opening = layer.open(() => popupElement);
		if (!opening) return;
		resolveInteractionRoot();
		isolateBackground();
		options.onOpenChange(true);
		scheduleInitialFocus();
		opening.then(() => {
			if (layer.signal.aborted || !state.current.active || state.current.status !== "idle") return;
			options.onOpenChangeComplete?.(true);
		});
	}
	function applyClose() {
		const closing = layer.close(popupElement);
		if (!closing) return;
		cancelAnimationFrame(focusFrame);
		focusFrame = 0;
		options.onOpenChange(false);
		closing.then(() => {
			if (layer.signal.aborted || state.current.active) return;
			const active = getDeepActiveElement();
			const focusLeftScope = activeInteractionRoot && active instanceof Element && !containsComposed(activeInteractionRoot, active);
			restoreBackground();
			const restoreTarget = triggerElement?.isConnected ? triggerElement : previousFocus;
			if (!focusLeftScope && restoreTarget?.isConnected) restoreTarget.focus();
			previousFocus = null;
			options.onOpenChangeComplete?.(false);
		});
	}
	function scheduleInitialFocus() {
		cancelAnimationFrame(focusFrame);
		focusFrame = requestAnimationFrame(() => {
			focusFrame = 0;
			if (layer.signal.aborted || !state.current.active || !popupElement) return;
			(popupElement.querySelector("[autofocus]") ?? getTabbableElements(popupElement)[0] ?? popupElement).focus();
		});
	}
	function handleDocumentKeydown(event) {
		if (event.key !== "Tab" || !state.current.active || !popupElement || !modality.current.documentModal) return;
		const tabbable = getTabbableElements(popupElement);
		if (tabbable.length === 0) {
			event.preventDefault();
			popupElement.focus();
			return;
		}
		const active = getDeepActiveElement();
		const first = tabbable[0];
		const last = tabbable[tabbable.length - 1];
		if (event.shiftKey && (active === first || !active || !containsComposed(popupElement, active))) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && (active === last || !active || !containsComposed(popupElement, active))) {
			event.preventDefault();
			first.focus();
		}
	}
	function handleDocumentFocusin(event) {
		if (!state.current.active || !popupElement) return;
		if (event.target instanceof Element && containsComposed(popupElement, event.target)) return;
		if (activeInteractionRoot && event.target instanceof Element && !containsComposed(activeInteractionRoot, event.target)) return;
		(getTabbableElements(popupElement)[0] ?? popupElement).focus();
	}
	function setTriggerElement(el) {
		triggerElement = el;
	}
	function setPopupElement(el) {
		if (popupElement !== el) restoreBackground();
		popupElement = el;
		resolveInteractionRoot();
		if (el && state.current.active) isolateBackground();
		const active = getDeepActiveElement();
		if (el && state.current.active && (!active || !containsComposed(el, active))) scheduleInitialFocus();
	}
	function setInteractionRoot(el) {
		if (requestedInteractionRoot === el) return;
		restoreBackground();
		requestedInteractionRoot = el;
		resolveInteractionRoot();
		if (popupElement && state.current.active) isolateBackground();
	}
	layer.signal.addEventListener("abort", () => {
		cancelAnimationFrame(focusFrame);
		focusFrame = 0;
		restoreBackground();
		popupElement = null;
		triggerElement = null;
		previousFocus = null;
		requestedInteractionRoot = null;
		activeInteractionRoot = null;
	});
	return {
		input: state,
		modality,
		triggerProps: { onClick() {
			applyOpen();
		} },
		open: applyOpen,
		close: applyClose,
		setTriggerElement,
		setPopupElement,
		setInteractionRoot,
		destroy: layer.destroy
	};
	function isolateBackground() {
		if (!popupElement?.isConnected || isolatedElements.size > 0 || releaseInteractionLock) return;
		resolveInteractionRoot();
		walkAncestors(popupElement, (current) => {
			if (current === activeInteractionRoot || current === popupElement?.ownerDocument.body) return true;
			if (current.assignedSlot) {
				for (const sibling of current.assignedSlot.assignedElements({ flatten: true })) if (sibling !== current && sibling instanceof HTMLElement) makeInert(sibling);
				return;
			}
			const parent = current.parentElement;
			if (parent) {
				for (const sibling of parent.children) if (sibling !== current && sibling instanceof HTMLElement) makeInert(sibling);
				return;
			}
			const root = current.getRootNode();
			if (!(root instanceof ShadowRoot)) return void 0;
			for (const sibling of root.children) if (sibling !== current && sibling instanceof HTMLElement) makeInert(sibling);
		}, { composed: true });
		if (activeInteractionRoot) releaseInteractionLock = lockInteractions(activeInteractionRoot);
	}
	function makeInert(element) {
		isolatedElements.set(element, element.hasAttribute("inert"));
		element.setAttribute("inert", "");
	}
	function restoreBackground() {
		for (const [element, wasInert] of isolatedElements) if (!wasInert) element.removeAttribute("inert");
		isolatedElements.clear();
		releaseInteractionLock?.();
		releaseInteractionLock = null;
	}
	function resolveInteractionRoot() {
		activeInteractionRoot = requestedInteractionRoot && popupElement && containsComposed(requestedInteractionRoot, popupElement) ? requestedInteractionRoot : null;
		modality.patch({ documentModal: !activeInteractionRoot });
	}
	function shouldHandleScopedEvent(event) {
		if (!activeInteractionRoot) return true;
		const target = event.target instanceof Element ? event.target : getDeepActiveElement();
		return target instanceof Element && containsComposed(activeInteractionRoot, target);
	}
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/transition.js
var TransitionDataAttrs = {
	transitionStarting: "data-starting-style",
	transitionEnding: "data-ending-style"
};
function getTransitionFlags(status) {
	return {
		transitionStarting: status === "starting",
		transitionEnding: status === "ending"
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/indicator/lifecycle.js
var IndicatorCloseController = class {
	#timer = null;
	#close;
	#getDelay;
	constructor(close, getDelay) {
		this.#close = close;
		this.#getDelay = getDelay;
	}
	arm() {
		this.clear();
		this.#timer = setTimeout(() => {
			this.#timer = null;
			this.#close();
		}, this.#getDelay());
	}
	clear() {
		if (this.#timer === null) return;
		clearTimeout(this.#timer);
		this.#timer = null;
	}
	close() {
		this.clear();
		this.#close();
	}
	destroy() {
		this.clear();
	}
};
var IndicatorVisibilityCoordinator = class {
	#handles = new Set();
	register(handle) {
		this.#handles.add(handle);
		return () => this.#handles.delete(handle);
	}
	show(handle) {
		for (const nextHandle of this.#handles) if (nextHandle !== handle) nextHandle.close();
	}
};
function getIndicatorCloseDelay(props) {
	return props.closeDelay ?? 800;
}
function isIndicatorPresent(current, transition) {
	return current.open || transition.active;
}
function getRenderedIndicatorState(current, snapshot, transition) {
	const payload = current.open ? current : snapshot;
	return {
		...payload,
		open: current.open && transition.active,
		generation: current.open ? current.generation : payload.generation,
		...getTransitionFlags(transition.status)
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/input-action.js
function toInputActionEvent(event) {
	return {
		action: event.action,
		value: event.value,
		source: event.source,
		key: "key" in event.event ? event.event.key : void 0,
		repeat: "repeat" in event.event ? event.event.repeat : void 0
	};
}
function getMediaSnapshot(store) {
	if (!store) return {};
	const state = store.state;
	const time = selectTime(state);
	const textTrack = selectTextTrack(state);
	return {
		paused: selectPlayback(state)?.paused,
		volume: selectVolume(state)?.volume,
		muted: selectVolume(state)?.muted,
		playbackRate: selectPlaybackRate(state)?.playbackRate,
		fullscreen: selectFullscreen(state)?.fullscreen,
		subtitlesShowing: textTrack?.subtitlesShowing,
		subtitlesAvailable: textTrack ? (textTrack.textTrackList ?? []).some(isCaptionOrSubtitleTrack) : void 0,
		pip: selectPiP(state)?.pip,
		currentTime: time?.currentTime,
		duration: time?.duration,
		seeking: time?.seeking
	};
}
function subscribeToInputActions(container, callback) {
	const handleEvent = (event) => callback(toInputActionEvent(event));
	const gestureUnsubscribe = getGestureCoordinator(container).subscribe(handleEvent);
	const hotkeyUnsubscribe = getHotkeyCoordinator(container).subscribe(handleEvent);
	return () => {
		gestureUnsubscribe();
		hotkeyUnsubscribe();
	};
}
var indicatorVisibilityCoordinators = new WeakMap();
function getIndicatorVisibilityCoordinator(container) {
	let coordinator = indicatorVisibilityCoordinators.get(container);
	if (!coordinator) {
		coordinator = new IndicatorVisibilityCoordinator();
		indicatorVisibilityCoordinators.set(container, coordinator);
	}
	return coordinator;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/utils/layout.js
function forceLayout(element) {
	element?.getBoundingClientRect();
}
function createDOMRect(left, top, width, height) {
	const right = left + width;
	const bottom = top + height;
	return {
		x: left,
		y: top,
		width,
		height,
		top,
		right,
		bottom,
		left,
		toJSON() {
			return {
				x: left,
				y: top,
				width,
				height,
				top,
				right,
				bottom,
				left
			};
		}
	};
}
function intersectDOMRects(firstRect, secondRect) {
	const left = Math.max(firstRect.left, secondRect.left);
	const top = Math.max(firstRect.top, secondRect.top);
	const right = Math.min(firstRect.right, secondRect.right);
	const bottom = Math.min(firstRect.bottom, secondRect.bottom);
	return createDOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top));
}
function getPositioningBoundaryRect(boundaryElement) {
	const viewportRect = document.documentElement.getBoundingClientRect();
	return boundaryElement ? intersectDOMRects(viewportRect, boundaryElement.getBoundingClientRect()) : viewportRect;
}
function resolvePositioningBoundary(boundary, options = {}) {
	if (!boundary) return null;
	if (!isString(boundary)) return boundary;
	if (boundary === "viewport") return null;
	if (boundary === "container") return options.container ?? null;
	try {
		return (options.root ?? document).querySelector(boundary);
	} catch {
		return null;
	}
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/popover/popover.js
function createPopover(options) {
	const { onOpenChange, closeOnOutsideClick } = options;
	let triggerEl = null;
	let popupEl = null;
	let hoverTimeout = null;
	const capturedPointers = new Set();
	let ignoreNextBlurClose = false;
	let blurGuardTimeout = null;
	const layer = createDismissLayer({
		transition: options.transition,
		closeOnEscape: options.closeOnEscape,
		onEscapeDismiss(event) {
			event.preventDefault();
			applyClose("escape", event);
		},
		onDocumentActive(signal) {
			listen(document, "pointerdown", handleDocumentPointerdown, {
				capture: true,
				signal
			});
		}
	});
	const state = layer.input;
	const groupMember = {
		close(reason) {
			applyClose(reason);
		},
		get triggerElement() {
			return triggerEl;
		}
	};
	function clearHoverTimeout() {
		if (hoverTimeout !== null) {
			clearTimeout(hoverTimeout);
			hoverTimeout = null;
		}
	}
	function canHover() {
		return globalThis.matchMedia?.("(hover: hover)")?.matches ?? false;
	}
	function canOpenOnFocus() {
		if (!canHover()) return false;
		return globalThis.matchMedia?.("(pointer: fine)")?.matches ?? false;
	}
	function canToggleOnClick() {
		if (!options.openOnHover?.()) return true;
		return canHover();
	}
	function clearBlurGuard() {
		ignoreNextBlurClose = false;
		if (blurGuardTimeout !== null) {
			clearTimeout(blurGuardTimeout);
			blurGuardTimeout = null;
		}
	}
	function armBlurGuard() {
		ignoreNextBlurClose = true;
		if (blurGuardTimeout !== null) clearTimeout(blurGuardTimeout);
		blurGuardTimeout = setTimeout(clearBlurGuard, 500);
	}
	function consumeBlurGuard() {
		if (!ignoreNextBlurClose) return false;
		clearBlurGuard();
		return true;
	}
	function isTriggerDisabled() {
		if (!triggerEl) return false;
		if (triggerEl.hasAttribute("disabled")) return true;
		return triggerEl.getAttribute("aria-disabled") === "true";
	}
	function commitOpen() {
		const opening = layer.open(() => popupEl);
		if (!opening) return;
		tryShowPopover(popupEl);
		options.group?.()?.open(groupMember);
		opening.then(() => {
			if (layer.signal.aborted || !state.current.active || state.current.status !== "idle") return;
			options.onOpenChangeComplete?.(true);
		});
	}
	function commitClose() {
		const closing = layer.close(popupEl);
		if (!closing) return;
		options.group?.()?.close(groupMember);
		closing.then(() => {
			if (layer.signal.aborted || state.current.active) return;
			tryHidePopover(popupEl);
			options.onOpenChangeComplete?.(false);
		});
	}
	function applyOpen(reason, event) {
		if (layer.signal.aborted) return;
		const { active, status } = state.current;
		if (active && status !== "ending") return;
		onOpenChange(true, event ? {
			reason,
			event
		} : { reason });
		if (!options.deferOpenChanges) commitOpen();
	}
	function applyClose(reason, event) {
		if (layer.signal.aborted) return;
		const { active, status } = state.current;
		if (!active || status === "ending") return;
		onOpenChange(false, event ? {
			reason,
			event
		} : { reason });
		if (!options.deferOpenChanges) commitClose();
	}
	function open(reason = "click") {
		applyOpen(reason);
	}
	function close(reason = "click") {
		clearHoverTimeout();
		applyClose(reason);
	}
	function syncOpen(open) {
		if (!options.deferOpenChanges) return;
		if (open) commitOpen();
		else commitClose();
	}
	function handleDocumentPointerdown(event) {
		if (!closeOnOutsideClick() || !state.current.active) return;
		const path = event.composedPath();
		if (triggerEl && path.includes(triggerEl) || popupEl && path.includes(popupEl)) {
			armBlurGuard();
			return;
		}
		clearBlurGuard();
		applyClose("outside-click", event);
	}
	layer.signal.addEventListener("abort", () => {
		options.group?.()?.close(groupMember);
		clearHoverTimeout();
		clearBlurGuard();
		capturedPointers.clear();
		triggerEl = null;
		popupEl = null;
	});
	const triggerProps = {
		onClick(event) {
			if (!canToggleOnClick()) return;
			if (isTriggerDisabled()) return;
			if (state.current.active && state.current.status !== "ending") applyClose("click", event);
			else applyOpen("click", event);
		},
		onPointerEnter(_event) {
			if (!options.openOnHover?.()) return;
			if (!canHover()) return;
			clearHoverTimeout();
			if (state.current.active) return;
			const delay = options.delay?.() ?? 300;
			hoverTimeout = setTimeout(() => applyOpen("hover"), delay);
		},
		onPointerLeave(_event) {
			if (!options.openOnHover?.()) return;
			if (!canHover()) return;
			clearHoverTimeout();
			if (!state.current.active) return;
			const closeDelay = options.closeDelay?.() ?? 0;
			hoverTimeout = setTimeout(() => applyClose("hover"), closeDelay);
		},
		onFocusIn(_event) {
			if (options.openOnHover?.()) {
				if (!canOpenOnFocus()) return;
				applyOpen("focus");
			}
		},
		onFocusOut(event) {
			const relatedTarget = event.relatedTarget;
			if (relatedTarget && (triggerEl?.contains(relatedTarget) || popupEl?.contains(relatedTarget))) return;
			if (options.openOnHover?.()) applyClose("blur");
		}
	};
	const popupProps = {
		onPointerEnter(_event) {
			if (!options.openOnHover?.()) return;
			clearHoverTimeout();
		},
		onPointerLeave(_event) {
			if (!options.openOnHover?.()) return;
			if (capturedPointers.size > 0) return;
			clearHoverTimeout();
			if (!state.current.active) return;
			const closeDelay = options.closeDelay?.() ?? 0;
			hoverTimeout = setTimeout(() => applyClose("hover"), closeDelay);
		},
		onGotPointerCapture(event) {
			capturedPointers.add(event.pointerId);
		},
		onLostPointerCapture(event) {
			capturedPointers.delete(event.pointerId);
		},
		onFocusOut(event) {
			const relatedTarget = event.relatedTarget;
			if (relatedTarget && (triggerEl?.contains(relatedTarget) || popupEl?.contains(relatedTarget))) return;
			if (consumeBlurGuard()) return;
			if (relatedTarget !== null) {
				applyClose("blur");
				return;
			}
			requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					if (!state.current.active || state.current.status === "ending" || state.current.status === "starting") return;
					const active = getDeepActiveElement(popupEl?.ownerDocument);
					if (active && (triggerEl?.contains(active) || popupEl?.contains(active))) return;
					applyClose("blur");
				});
			});
		}
	};
	function setTriggerElement(el) {
		triggerEl = el;
	}
	function setPopupElement(el) {
		if (!el && popupEl && state.current.active) tryHidePopover(popupEl);
		popupEl = el;
		if (el) {
			if (state.current.active) tryShowPopover(el);
		}
	}
	return {
		input: state,
		triggerProps,
		popupProps,
		get triggerElement() {
			return triggerEl;
		},
		setTriggerElement,
		setPopupElement,
		open,
		close,
		syncOpen,
		destroy: layer.destroy
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/menu/item.js
var MenuItemDataAttrs = {
	item: "data-item",
	highlighted: "data-highlighted"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/menu/vars.js
var MenuCSSVars = {
	width: "--media-menu-width",
	height: "--media-menu-height",
	availableWidth: "--media-menu-available-width",
	availableHeight: "--media-menu-available-height"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/popover/vars.js
var PopoverCSSVars = {
	sideOffset: "--media-popover-side-offset",
	alignOffset: "--media-popover-align-offset",
	boundaryOffset: "--media-popover-boundary-offset",
	anchorWidth: "--media-popover-anchor-width",
	anchorHeight: "--media-popover-anchor-height",
	availableWidth: "--media-popover-available-width",
	availableHeight: "--media-popover-available-height"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/menu/menu.js
function isMenuNavigationKey(event) {
	const { key } = event;
	return key === "ArrowDown" || key === "ArrowUp" || key === "ArrowLeft" || key === "ArrowRight" || key === "Home" || key === "End" || key === "Enter" || key === " " || key === "Escape" || key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey;
}
function getRootPositionOptions(side, align) {
	if (!side || !align) return null;
	return {
		side,
		align
	};
}
var MenuPositioningCSSVars = {
	...PopoverCSSVars,
	availableWidth: MenuCSSVars.availableWidth,
	availableHeight: MenuCSSVars.availableHeight
};
var parents = new WeakMap();
function completeMenuItemSelection(menu) {
	menu.close();
}
function createMenu(options) {
	const items = [];
	let highlightedItem = null;
	let triggerElement = null;
	let contentElement = null;
	let popupElement = null;
	const submenus = new Set();
	const submenuUnsubscribes = new Map();
	let typeaheadBuffer = "";
	let typeaheadTimer = null;
	let pendingFocusOut = null;
	let openRafId = 0;
	let lastCloseReason = null;
	let api;
	function isItemHidden(item) {
		const availability = item.getAttribute("data-availability");
		return Boolean(item.hidden || item.hasAttribute("data-hidden") || item.getAttribute("aria-hidden") === "true" || availability === "unavailable" || availability === "unsupported");
	}
	function getNavigableItems() {
		return items.filter((item) => !isItemHidden(item));
	}
	function getAdjacentNavigableItem(direction) {
		if (items.length === 0) return null;
		const currentIndex = highlightedItem ? items.indexOf(highlightedItem) : direction === 1 ? -1 : 0;
		for (let offset = 1; offset <= items.length; offset++) {
			const index = (currentIndex + direction * offset + items.length) % items.length;
			const candidate = items[index];
			if (candidate && !isItemHidden(candidate)) return candidate;
		}
		return null;
	}
	function highlight(element, highlightOptions) {
		if (!element && openRafId) {
			cancelAnimationFrame(openRafId);
			openRafId = 0;
		}
		if (element && isItemHidden(element)) {
			if (element === highlightedItem) highlight(getAdjacentNavigableItem(1), highlightOptions);
			return;
		}
		if (highlightedItem === element) {
			element?.setAttribute(MenuItemDataAttrs.highlighted, highlightOptions?.pointer === true ? "pointer" : "");
			return;
		}
		const previousItem = highlightedItem;
		if (previousItem) previousItem.tabIndex = -1;
		highlightedItem = element;
		if (element) {
			element.tabIndex = 0;
			element.setAttribute(MenuItemDataAttrs.highlighted, highlightOptions?.pointer === true ? "pointer" : "");
			if (previousItem && compareItems(element, previousItem) < 0 && highlightOptions?.pointer) forceLayout(element.parentElement);
			previousItem?.removeAttribute(MenuItemDataAttrs.highlighted);
			if (highlightOptions?.focus !== false) if (highlightOptions?.preventScroll) element.focus({ preventScroll: true });
			else element.focus();
		} else previousItem?.removeAttribute(MenuItemDataAttrs.highlighted);
		options.onHighlightChange?.(element);
	}
	function clearHighlight() {
		if (highlightedItem) {
			highlightedItem.tabIndex = -1;
			highlightedItem.removeAttribute(MenuItemDataAttrs.highlighted);
			highlightedItem = null;
			options.onHighlightChange?.(null);
		}
	}
	function highlightFirstItem(options) {
		highlight(getNavigableItems()[0] ?? null, options);
	}
	function restoreFocus(focusOptions) {
		if (lastCloseReason === "imperative-action" || lastCloseReason === "group-open" || lastCloseReason === "blur" || lastCloseReason === "outside-click") return;
		if (focusOptions) triggerElement?.focus(focusOptions);
		else triggerElement?.focus();
	}
	function getInitialHighlightItem() {
		const navigableItems = getNavigableItems();
		return navigableItems.find((item) => item.matches("[role=\"menuitemradio\"][aria-checked=\"true\"], [aria-selected=\"true\"]")) ?? navigableItems[0] ?? null;
	}
	function clearTypeahead() {
		if (typeaheadTimer !== null) {
			clearTimeout(typeaheadTimer);
			typeaheadTimer = null;
		}
		typeaheadBuffer = "";
	}
	function scheduleInitialHighlight() {
		cancelAnimationFrame(openRafId);
		openRafId = requestAnimationFrame(() => {
			openRafId = 0;
			if (!popover.input.current.active || popover.input.current.status === "ending" || highlightedItem) return;
			highlight(getInitialHighlightItem(), { preventScroll: true });
		});
	}
	function handleTypeahead(char) {
		typeaheadBuffer = typeaheadBuffer.length === 1 && typeaheadBuffer.toLowerCase() === char.toLowerCase() ? char : typeaheadBuffer + char;
		if (typeaheadTimer !== null) clearTimeout(typeaheadTimer);
		typeaheadTimer = setTimeout(clearTypeahead, 500);
		const navigableItems = getNavigableItems();
		const searchStart = (highlightedItem ? navigableItems.indexOf(highlightedItem) : -1) + 1;
		const candidates = [...navigableItems.slice(searchStart), ...navigableItems.slice(0, searchStart)];
		const needle = typeaheadBuffer.toLowerCase();
		const match = candidates.find((candidate) => {
			return (candidate.textContent?.trim().toLowerCase() ?? "").startsWith(needle);
		});
		if (match) highlight(match);
	}
	const popover = createPopover({
		transition: options.transition,
		deferOpenChanges: true,
		onOpenChange(open, details) {
			lastCloseReason = open ? null : details.reason;
			options.onOpenChange(open, details);
			if (open) scheduleInitialHighlight();
			else {
				clearHighlight();
				clearTypeahead();
			}
		},
		onOpenChangeComplete(open) {
			options.onOpenChangeComplete?.(open);
			if (!open) restoreFocus();
		},
		closeOnEscape: options.closeOnEscape,
		closeOnOutsideClick: options.closeOnOutsideClick,
		...options.group ? { group: options.group } : {}
	});
	const contentProps = {
		onFocusOut(event) {
			if (event.relatedTarget === null && hasClosingSubmenu()) {
				pendingFocusOut = event;
				return;
			}
			popover.popupProps.onFocusOut(event);
		},
		onKeyDown(event) {
			const { key } = event;
			const navigableItems = getNavigableItems();
			if (key !== "Escape" && isMenuNavigationKey(event) && !event.defaultPrevented) event.preventDefault();
			if (navigableItems.length === 0) return;
			switch (key) {
				case "ArrowDown":
					event.preventDefault();
					highlight(getAdjacentNavigableItem(1));
					break;
				case "ArrowUp":
					event.preventDefault();
					highlight(getAdjacentNavigableItem(-1));
					break;
				case "Home":
					event.preventDefault();
					highlight(navigableItems[0] ?? null);
					break;
				case "End":
					event.preventDefault();
					highlight(navigableItems[navigableItems.length - 1] ?? null);
					break;
				case "Enter":
				case " ":
					event.preventDefault();
					if (highlightedItem && navigableItems.includes(highlightedItem)) highlightedItem.click();
					break;
				default: if (key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey) handleTypeahead(key);
			}
		}
	};
	function handleTriggerKeyDown(event) {
		const input = popover.input.current;
		if (!input.active || input.status === "ending") return;
		if (event.key === "Escape") return;
		if (!isMenuNavigationKey(event)) return;
		contentProps.onKeyDown(event);
		event.stopPropagation();
	}
	function setTriggerElement(element) {
		triggerElement = element;
		popover.setTriggerElement(element);
	}
	function setContentElement(element) {
		contentElement = element;
	}
	function setPopupElement(element) {
		popupElement = element;
		popover.setPopupElement(element);
	}
	function compareItems(a, b) {
		if (a === b) return 0;
		const position = a.compareDocumentPosition(b);
		if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
		if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
		return 0;
	}
	function registerItem(element) {
		const onFocus = () => highlight(element, { focus: false });
		element.tabIndex = -1;
		element.setAttribute(MenuItemDataAttrs.item, "");
		element.addEventListener("focus", onFocus);
		items.push(element);
		items.sort(compareItems);
		if (popover.input.current.active && popover.input.current.status !== "ending" && !highlightedItem) scheduleInitialHighlight();
		return () => {
			element.removeEventListener("focus", onFocus);
			const index = items.indexOf(element);
			if (index !== -1) items.splice(index, 1);
			if (highlightedItem === element) clearHighlight();
		};
	}
	function registerSubmenu(menu) {
		submenus.add(menu);
		parents.set(menu, api);
		const unsubscribe = menu.input.subscribe(handlePendingFocusOut);
		submenuUnsubscribes.set(menu, unsubscribe);
		return () => {
			submenus.delete(menu);
			if (parents.get(menu) === api) parents.delete(menu);
			submenuUnsubscribes.get(menu)?.();
			submenuUnsubscribes.delete(menu);
			handlePendingFocusOut();
		};
	}
	function hasClosingSubmenu() {
		return [...submenus].some(({ input }) => input.current.status === "ending");
	}
	function handlePendingFocusOut() {
		if (!pendingFocusOut || hasClosingSubmenu()) return;
		const event = pendingFocusOut;
		pendingFocusOut = null;
		popover.popupProps.onFocusOut(event);
	}
	function syncOpen(open) {
		if (open) parents.get(api)?.highlight(null);
		else for (const submenu of submenus) submenu.close("imperative-action");
		popover.syncOpen(open);
	}
	function destroy() {
		cancelAnimationFrame(openRafId);
		openRafId = 0;
		clearTypeahead();
		for (const unsubscribe of submenuUnsubscribes.values()) unsubscribe();
		for (const submenu of submenus) if (parents.get(submenu) === api) parents.delete(submenu);
		submenuUnsubscribes.clear();
		submenus.clear();
		parents.delete(api);
		pendingFocusOut = null;
		popover.destroy();
	}
	api = {
		input: popover.input,
		triggerProps: {
			onClick: popover.triggerProps.onClick,
			onKeyDown: handleTriggerKeyDown
		},
		contentProps,
		get triggerElement() {
			return triggerElement;
		},
		get contentElement() {
			return contentElement;
		},
		get popupElement() {
			return popupElement;
		},
		setTriggerElement,
		setContentElement,
		setPopupElement,
		registerItem,
		registerSubmenu,
		highlight,
		highlightFirstItem,
		restoreFocus,
		open: popover.open,
		close: popover.close,
		syncOpen,
		destroy
	};
	return api;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/menu/data.js
var MenuPopupDataAttrs = {
	open: "data-open",
	side: "data-side",
	align: "data-align",
	...TransitionDataAttrs
};
var MenuContentDataAttrs = {
	open: "data-open",
	isSubmenu: "data-submenu",
	childOpen: "data-child-open",
	...TransitionDataAttrs
};
({
	...MenuPopupDataAttrs,
	...MenuContentDataAttrs
});
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/menu/popup.js
function createMenuPopup() {
	const contents = new Set();
	let element = null;
	let frame = 0;
	function scheduleSync() {
		cancelAnimationFrame(frame);
		sync();
		frame = requestAnimationFrame(sync);
	}
	function getChildren(parent) {
		return [...contents].filter((content) => content.parent === parent);
	}
	function getActiveChild(parent) {
		return getChildren(parent).find(({ menu }) => {
			const input = menu.input.current;
			return input.active && input.status !== "ending";
		}) ?? null;
	}
	function getCurrentContent() {
		let current = [...contents].find((content) => content.parent === null) ?? null;
		while (current) {
			const child = getActiveChild(current.menu);
			if (!child) return current;
			current = child;
		}
		return null;
	}
	function setInactive(content, inactive) {
		if (inactive) {
			content.element.setAttribute("aria-hidden", "true");
			content.element.setAttribute("inert", "");
		} else restoreAttributes(content.element, content.accessibility);
	}
	function getAvailableWidth(popup) {
		return walkAncestors(popup, (ancestor) => {
			const width = readCSSLength(ancestor, MenuCSSVars.availableWidth);
			return width !== null && width > 0 ? width : void 0;
		}) ?? null;
	}
	function getVerticalScrollbarWidth(content) {
		if (content.scrollHeight <= content.clientHeight) return 0;
		const style = getComputedStyle(content);
		const inlineBorder = (Number.parseFloat(style.borderInlineStartWidth) || 0) + (Number.parseFloat(style.borderInlineEndWidth) || 0);
		return Math.max(0, content.offsetWidth - content.clientWidth - inlineBorder);
	}
	function measureContent(content, availableWidth) {
		const children = getElementChildren(content, (child) => child instanceof HTMLElement && !child.hidden);
		if (children.length === 0) return measureElement(content, {
			overflow: "both",
			styles: {
				width: "max-content",
				height: "auto",
				minWidth: "0px",
				maxWidth: "none"
			}
		});
		return measureElementChildren(content, {
			children,
			includePadding: true,
			maxWidth: availableWidth,
			measure: (child, width) => measureElement(child, {
				overflow: "both",
				styles: {
					insetInlineStart: "0px",
					insetInlineEnd: "auto",
					width: width === void 0 ? "max-content" : `${width}px`,
					height: "auto",
					minWidth: "0px",
					maxWidth: "none"
				}
			})
		});
	}
	function sync() {
		if (!element) return;
		for (const content of contents) {
			const activeChild = getActiveChild(content.menu);
			if (activeChild) {
				content.menu.highlight(null);
				content.element.setAttribute(MenuContentDataAttrs.childOpen, "");
			} else content.element.removeAttribute(MenuContentDataAttrs.childOpen);
			const input = content.menu.input.current;
			const isExitingPage = content.parent !== null && input.active && input.status === "ending";
			setInactive(content, activeChild !== null || isExitingPage);
		}
		const current = getCurrentContent();
		if (!current) return;
		const popupPadding = current.parent === null ? getElementPadding(element) : null;
		const inlinePadding = popupPadding ? getInlineExtent(popupPadding) : 0;
		const blockPadding = popupPadding ? getBlockExtent(popupPadding) : 0;
		const availableWidth = getAvailableWidth(element);
		const contentAvailableWidth = availableWidth === null ? null : Math.max(0, availableWidth - inlinePadding);
		const size = measureContent(current.element, contentAvailableWidth);
		const width = Math.ceil(size.width + inlinePadding);
		const height = Math.ceil(size.height + blockPadding);
		element.style.setProperty(MenuCSSVars.width, `${width}px`);
		element.style.setProperty(MenuCSSVars.height, `${height}px`);
		const scrollbarWidth = getVerticalScrollbarWidth(current.element);
		if (scrollbarWidth > 0) element.style.setProperty(MenuCSSVars.width, `${width + scrollbarWidth}px`);
	}
	function setElement(next) {
		element = next;
		scheduleSync();
	}
	function registerContent(registration) {
		const registered = {
			...registration,
			accessibility: snapshotAttributes(registration.element, ["aria-hidden", "inert"]),
			stopObserving: () => {},
			unsubscribe: () => {}
		};
		registered.unsubscribe = registration.menu.input.subscribe(scheduleSync);
		registered.stopObserving = observeElements({
			root: registration.element,
			getElements: () => [registration.element],
			mutations: {
				childList: true,
				subtree: true,
				characterData: true
			},
			onChange: scheduleSync
		});
		contents.add(registered);
		registration.menu.setContentElement(registration.element);
		scheduleSync();
		return () => {
			contents.delete(registered);
			registered.unsubscribe();
			registered.stopObserving();
			restoreAttributes(registration.element, registered.accessibility);
			registration.element.removeAttribute(MenuContentDataAttrs.childOpen);
			if (registration.menu.contentElement === registration.element) registration.menu.setContentElement(null);
			scheduleSync();
		};
	}
	function destroy() {
		cancelAnimationFrame(frame);
		for (const content of contents) {
			content.unsubscribe();
			content.stopObserving();
			restoreAttributes(content.element, content.accessibility);
			content.element.removeAttribute(MenuContentDataAttrs.childOpen);
			if (content.menu.contentElement === content.element) content.menu.setContentElement(null);
		}
		contents.clear();
		element = null;
	}
	return {
		get element() {
			return element;
		},
		setElement,
		registerContent,
		sync,
		destroy
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/popover/group.js
function createPopupGroup() {
	let current = null;
	const listeners = new Set();
	function notify() {
		for (const listener of listeners) listener();
	}
	return {
		open(member) {
			if (current === member) return;
			const previous = current;
			current = member;
			previous?.close("group-open");
			notify();
		},
		close(member) {
			if (current !== member) return;
			current = null;
			notify();
		},
		isOpenFor(trigger) {
			return trigger !== null && current?.triggerElement === trigger;
		},
		subscribe(listener) {
			listeners.add(listener);
			return () => listeners.delete(listener);
		}
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/utils/event.js
function isEventWithinElement(event, element) {
	if (!element) return false;
	if (isFunction(event.composedPath)) return event.composedPath().includes(element);
	const target = event.target;
	return target instanceof Node && element.contains(target);
}
//#endregion
//#region node_modules/@videojs/utils/dist/number/number.js
function clamp(value, min, max) {
	return Math.max(min, Math.min(max, value));
}
function toPercent(value, min, max) {
	const range = max - min;
	if (!Number.isFinite(range) || range <= 0) return 0;
	return clamp((value - min) / range * 100, 0, 100);
}
function roundToStep(value, step, min) {
	const nearest = Math.round((value - min) / step) * step + min;
	const dot = `${step}`.indexOf(".");
	return dot === -1 ? nearest : Number(nearest.toFixed(`${step}`.length - dot - 1));
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/popover/positioning.js
var ZERO_OFFSETS = {
	sideOffset: 0,
	alignOffset: 0,
	boundaryOffset: 0
};
var OPPOSITE_SIDE = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
function formatPixels(value) {
	return `${clamp(value, 0, Infinity)}px`;
}
function shiftCrossAxis(value, boundaryStart, boundaryEnd, size) {
	const max = boundaryEnd - size;
	return max < boundaryStart ? boundaryStart : clamp(value, boundaryStart, max);
}
function getHorizontalAlign({ align, direction = "ltr" }) {
	if (direction !== "rtl") return align;
	return align === "start" ? "end" : align === "end" ? "start" : align;
}
function getAnchorCrossAxisShift(start, end, size, boundaryStart, boundaryEnd, align, alignOffset, boundaryOffset, axis, alignOffsetVar) {
	const base = align === "start" ? start + alignOffset : align === "end" ? end + alignOffset : start + size / 2 + alignOffset;
	const startAnchor = axis === "horizontal" ? "left" : "top";
	const endAnchor = OPPOSITE_SIDE[startAnchor];
	const anchor = align === "start" ? startAnchor : align === "end" ? endAnchor : "center";
	const desiredTranslate = align === "start" ? "0px" : align === "end" ? "-100%" : "-50%";
	return {
		base: `calc(anchor(${anchor}) + ${alignOffsetVar})`,
		translate: `clamp(${boundaryStart + boundaryOffset - base}px, ${desiredTranslate}, calc(${boundaryEnd - boundaryOffset - base}px - 100%))`
	};
}
function getAnchorPositionStyle(anchorName, opts, triggerRect, popupRect, boundaryRect, offsets, cssVars = PopoverCSSVars) {
	if (supportsAnchorPositioning()) return {
		...getAnchorPositionCSS(anchorName, opts, cssVars, triggerRect, boundaryRect, offsets),
		...triggerRect && boundaryRect ? getPositioningCSSVars(triggerRect, boundaryRect, opts, offsets, cssVars) : {}
	};
	if (triggerRect && popupRect) {
		const resolved = offsets ?? ZERO_OFFSETS;
		return {
			position: "fixed",
			margin: "0",
			...getManualPositionStyle(triggerRect, popupRect, opts, resolved, boundaryRect),
			...boundaryRect ? getPositioningCSSVars(triggerRect, boundaryRect, opts, resolved, cssVars) : {}
		};
	}
	return {};
}
function getAnchorPositionCSS(anchorName, opts, cssVars = PopoverCSSVars, triggerRect, boundaryRect, offsets = ZERO_OFFSETS) {
	const SIDE_OFFSET_VAR = `var(${cssVars.sideOffset}, 0px)`;
	const ALIGN_OFFSET_VAR = `var(${cssVars.alignOffset}, 0px)`;
	const { side, align } = opts;
	const boundaryOffset = offsets.boundaryOffset ?? 0;
	const style = {
		positionAnchor: `--${anchorName}`,
		position: "fixed",
		inset: "auto",
		margin: "0",
		justifySelf: "normal",
		alignSelf: "normal",
		marginInlineStart: "0",
		marginBlockStart: "0",
		translate: "none"
	};
	const insetProp = OPPOSITE_SIDE[side];
	if (side === "top" || side === "bottom") {
		const horizontalAlign = getHorizontalAlign(opts);
		style[insetProp] = `calc(anchor(${side}) + ${SIDE_OFFSET_VAR})`;
		if (triggerRect && boundaryRect) {
			const { base, translate } = getAnchorCrossAxisShift(triggerRect.left, triggerRect.right, triggerRect.width, boundaryRect.left, boundaryRect.right, horizontalAlign, offsets.alignOffset, boundaryOffset, "horizontal", ALIGN_OFFSET_VAR);
			style.left = base;
			style.translate = `${translate} 0`;
			return style;
		}
		if (horizontalAlign === "start") style.left = `calc(anchor(left) + ${ALIGN_OFFSET_VAR})`;
		else if (horizontalAlign === "end") style.right = `calc(anchor(right) + ${ALIGN_OFFSET_VAR})`;
		else {
			style.justifySelf = "anchor-center";
			style.marginInlineStart = ALIGN_OFFSET_VAR;
		}
	} else {
		style[insetProp] = `calc(anchor(${side}) + ${SIDE_OFFSET_VAR})`;
		if (triggerRect && boundaryRect) {
			const { base, translate } = getAnchorCrossAxisShift(triggerRect.top, triggerRect.bottom, triggerRect.height, boundaryRect.top, boundaryRect.bottom, align, offsets.alignOffset, boundaryOffset, "vertical", ALIGN_OFFSET_VAR);
			style.top = base;
			style.translate = `0 ${translate}`;
			return style;
		}
		if (align === "start") style.top = `calc(anchor(top) + ${ALIGN_OFFSET_VAR})`;
		else if (align === "end") style.bottom = `calc(anchor(bottom) + ${ALIGN_OFFSET_VAR})`;
		else {
			style.alignSelf = "anchor-center";
			style.marginBlockStart = ALIGN_OFFSET_VAR;
		}
	}
	return style;
}
function getPositioningCSSVars(triggerRect, boundaryRect, opts, offsets = ZERO_OFFSETS, cssVars = PopoverCSSVars) {
	const vars = {};
	const { side } = opts;
	const boundaryOffset = offsets.boundaryOffset ?? 0;
	const boundaryStartX = boundaryRect.left + boundaryOffset;
	const boundaryEndX = boundaryRect.right - boundaryOffset;
	const boundaryStartY = boundaryRect.top + boundaryOffset;
	const boundaryEndY = boundaryRect.bottom - boundaryOffset;
	vars[cssVars.anchorWidth] = `${triggerRect.width}px`;
	vars[cssVars.anchorHeight] = `${triggerRect.height}px`;
	if (side === "top" || side === "bottom") {
		const sideSpace = side === "top" ? triggerRect.top - boundaryStartY : boundaryEndY - triggerRect.bottom;
		vars[cssVars.availableHeight] = formatPixels(sideSpace - offsets.sideOffset);
		vars[cssVars.availableWidth] = formatPixels(boundaryEndX - boundaryStartX);
	} else {
		const sideSpace = side === "left" ? triggerRect.left - boundaryStartX : boundaryEndX - triggerRect.right;
		vars[cssVars.availableWidth] = formatPixels(sideSpace - offsets.sideOffset);
		vars[cssVars.availableHeight] = formatPixels(boundaryEndY - boundaryStartY);
	}
	return vars;
}
function getManualPositionStyle(triggerRect, popupRect, opts, offsets = {
	sideOffset: 0,
	alignOffset: 0
}, boundaryRect) {
	const { side, align } = opts;
	const { sideOffset, alignOffset } = offsets;
	let top = 0;
	let bottom;
	let left = 0;
	let right;
	if (side === "top") bottom = `calc(100% - ${triggerRect.top}px + ${sideOffset}px)`;
	else if (side === "bottom") top = triggerRect.bottom + sideOffset;
	else if (side === "left") right = `calc(100% - ${triggerRect.left}px + ${sideOffset}px)`;
	else left = triggerRect.right + sideOffset;
	if (side === "top" || side === "bottom") {
		const horizontalAlign = getHorizontalAlign(opts);
		if (horizontalAlign === "start") left = triggerRect.left + alignOffset;
		else if (horizontalAlign === "end") left = triggerRect.right - popupRect.width + alignOffset;
		else left = triggerRect.left + (triggerRect.width - popupRect.width) / 2 + alignOffset;
	} else if (align === "start") top = triggerRect.top + alignOffset;
	else if (align === "end") top = triggerRect.bottom - popupRect.height + alignOffset;
	else top = triggerRect.top + (triggerRect.height - popupRect.height) / 2 + alignOffset;
	if (boundaryRect) {
		const boundaryOffset = offsets.boundaryOffset ?? 0;
		if (side === "top" || side === "bottom") left = shiftCrossAxis(left, boundaryRect.left + boundaryOffset, boundaryRect.right - boundaryOffset, popupRect.width);
		else top = shiftCrossAxis(top, boundaryRect.top + boundaryOffset, boundaryRect.bottom - boundaryOffset, popupRect.height);
	}
	return {
		top: side === "top" ? "auto" : `${top}px`,
		bottom: bottom ?? "auto",
		left: side === "left" ? "auto" : `${left}px`,
		right: right ?? "auto"
	};
}
function resolveOffsets(el, cssVars = PopoverCSSVars) {
	const computed = getComputedStyle(el);
	return {
		sideOffset: resolveCSSLength(el, computed.getPropertyValue(cssVars.sideOffset)),
		alignOffset: resolveCSSLength(el, computed.getPropertyValue(cssVars.alignOffset)),
		boundaryOffset: resolveCSSLength(el, computed.getPropertyValue(cssVars.boundaryOffset))
	};
}
function getPopupPositionRect(el, side) {
	const rect = el.getBoundingClientRect();
	const size = getElementSize(el, {
		box: "layout",
		overflow: side === "left" || side === "right" ? "width" : "height"
	});
	return createDOMRect(rect.left, rect.top, size.width, size.height);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/popover/positioner.js
var POPUP_STYLE_PROPS = [
	"position",
	"inset",
	"margin",
	"margin-top",
	"margin-right",
	"margin-bottom",
	"margin-left",
	"justify-self",
	"align-self",
	"margin-inline-start",
	"margin-block-start",
	"translate",
	"top",
	"right",
	"bottom",
	"left"
];
var PopupPositioner = class {
	#options = null;
	#boundaryElement = null;
	#abort = null;
	#stopObservingResize = null;
	#triggerAnchorName = null;
	#triggerAnchorAdded = false;
	#popupAnchor = null;
	#popupStyles = null;
	#reposition = rafThrottle(() => this.#position());
	sync(options) {
		const { anchorName, position, trigger, popup, boundary, container, cssVars = PopoverCSSVars } = options;
		if (!position || !trigger || !popup) {
			this.cleanup();
			return;
		}
		const boundaryElement = resolvePositioningBoundary(boundary, {
			container: container ?? null,
			root: popup.getRootNode()
		});
		const previous = this.#options;
		if (!previous || previous.anchorName !== anchorName || previous.trigger !== trigger || previous.popup !== popup || (previous.cssVars ?? PopoverCSSVars) !== cssVars || previous.trackResize !== options.trackResize || this.#boundaryElement !== boundaryElement) {
			if (previous?.popup) this.#restorePopupStyles(previous.popup);
			this.#stopTracking();
			this.#options = {
				...options,
				cssVars
			};
			this.#boundaryElement = boundaryElement;
			this.#startTracking();
		} else this.#options = {
			...options,
			cssVars
		};
		this.#position();
	}
	cleanup() {
		if (!this.#options) return;
		if (this.#options.popup) this.#restorePopupStyles(this.#options.popup);
		this.#stopTracking();
		this.#options = null;
		this.#boundaryElement = null;
	}
	#startTracking() {
		const options = this.#options;
		if (!options?.trigger || !options.popup) return;
		this.#applyAnchorStyles(options.trigger, options.popup, options.anchorName);
		this.#abort = new AbortController();
		const { signal } = this.#abort;
		window.addEventListener("scroll", this.#schedule, {
			capture: true,
			passive: true,
			signal
		});
		window.addEventListener("resize", this.#schedule, { signal });
		const resizeTargets = [options.trigger];
		if (options.trackResize !== false) resizeTargets.push(options.popup);
		if (this.#boundaryElement) resizeTargets.push(this.#boundaryElement);
		this.#stopObservingResize = observeResize(resizeTargets, () => this.#schedule());
	}
	#stopTracking() {
		this.#abort?.abort();
		this.#abort = null;
		this.#stopObservingResize?.();
		this.#stopObservingResize = null;
		this.#reposition.cancel();
		this.#restoreAnchorStyles();
	}
	#schedule = (event) => {
		const popup = this.#options?.popup;
		if (!popup || event && isEventWithinElement(event, popup)) return;
		this.#reposition();
	};
	#position() {
		const options = this.#options;
		if (!options?.position || !options.trigger || !options.popup) return;
		const trigger = options.trigger;
		const triggerRect = trigger.getBoundingClientRect();
		const boundaryRect = getPositioningBoundaryRect(this.#boundaryElement);
		const offsets = resolveOffsets(options.popup, options.cssVars);
		const preferredPosition = options.position;
		const anchorSupported = supportsAnchorPositioning();
		const getPosition = (popupRect) => {
			const side = getPositionedSide(triggerRect, popupRect, boundaryRect, preferredPosition, offsets);
			const { positionAnchor: _, ...style } = getAnchorPositionStyle(options.anchorName, {
				...preferredPosition,
				side,
				direction: isRTL(trigger) ? "rtl" : "ltr"
			}, triggerRect, anchorSupported ? void 0 : popupRect, boundaryRect, offsets, options.cssVars);
			return {
				popupRect,
				side,
				style
			};
		};
		const position = getPosition(getPopupPositionRect(options.popup, preferredPosition.side));
		this.#capturePopupStyles(options.popup, options.cssVars ?? PopoverCSSVars);
		applyStyles(options.popup, position.style);
		options.onSideChange?.(position.side);
		if (anchorSupported || !options.onSideChange) return;
		const popupRect = getPopupPositionRect(options.popup, preferredPosition.side);
		if (popupRect.width === position.popupRect.width && popupRect.height === position.popupRect.height) return;
		const nextPosition = getPosition(popupRect);
		applyStyles(options.popup, nextPosition.style);
		if (nextPosition.side !== position.side) options.onSideChange(nextPosition.side);
	}
	#capturePopupStyles(popup, cssVars) {
		if (this.#popupStyles) return;
		const props = [
			...POPUP_STYLE_PROPS,
			cssVars.anchorWidth,
			cssVars.anchorHeight,
			cssVars.availableWidth,
			cssVars.availableHeight
		];
		this.#popupStyles = snapshotInlineStyles(popup, props);
	}
	#restorePopupStyles(popup) {
		if (!this.#popupStyles) return;
		restoreInlineStyles(popup, this.#popupStyles);
		this.#popupStyles = null;
	}
	#applyAnchorStyles(trigger, popup, anchorName) {
		if (!supportsAnchorPositioning()) return;
		const generatedName = `--${anchorName}`;
		const triggerAnchor = this.#readStyle(trigger, "anchor-name");
		this.#popupAnchor = this.#readStyle(popup, "position-anchor");
		const names = getAnchorNames(trigger);
		this.#triggerAnchorName = generatedName;
		this.#triggerAnchorAdded = !names.includes(generatedName);
		if (this.#triggerAnchorAdded) names.push(generatedName);
		trigger.style.setProperty("anchor-name", names.join(", "), triggerAnchor.priority);
		popup.style.setProperty("position-anchor", generatedName);
	}
	#restoreAnchorStyles() {
		const options = this.#options;
		if (!options?.trigger || !options.popup) return;
		if (this.#triggerAnchorName && this.#triggerAnchorAdded) {
			const current = this.#readStyle(options.trigger, "anchor-name");
			const names = getAnchorNames(options.trigger).filter((name) => name !== this.#triggerAnchorName);
			this.#writeStyle(options.trigger, "anchor-name", {
				value: names.join(", "),
				priority: current.priority
			});
		}
		if (this.#popupAnchor) this.#writeStyle(options.popup, "position-anchor", this.#popupAnchor);
		this.#triggerAnchorName = null;
		this.#triggerAnchorAdded = false;
		this.#popupAnchor = null;
	}
	#readStyle(element, prop) {
		const name = prop.startsWith("--") ? prop : kebabCase(prop);
		return {
			value: element.style.getPropertyValue(name),
			priority: element.style.getPropertyPriority(name)
		};
	}
	#writeStyle(element, prop, style) {
		const name = prop.startsWith("--") ? prop : kebabCase(prop);
		if (style.value) element.style.setProperty(name, style.value, style.priority);
		else element.style.removeProperty(name);
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/utils/pointer.js
function getPercentFromPointerEvent(event, rect, orientation) {
	let ratio;
	if (orientation === "vertical") ratio = 1 - (event.clientY - rect.top) / rect.height;
	else ratio = (event.clientX - rect.left) / rect.width;
	if (!Number.isFinite(ratio)) return 0;
	return clamp(ratio * 100, 0, 100);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/slider/slider.js
var DRAG_THRESHOLD = 3;
function createSlider(options) {
	const input = createState({
		pointerPercent: 0,
		dragPercent: 0,
		dragging: false,
		pointing: false,
		focused: false
	});
	const abort = new AbortController();
	const changeThrottleMs = options.changeThrottle ?? 0;
	let isPointerDown = false, cachedRect = null, capturedPointerId = null, pointerDownX = 0, pointerDownY = 0, lastDragPercent = 0, lastKeyPercent = null, committedOnRelease = false, pointingOnRelease = false;
	const throttledChange = changeThrottleMs > 0 ? throttle((percent) => options.onValueChange?.(percent), changeThrottleMs, { leading: true }) : null;
	function fireChange(percent, duringDrag) {
		if (duringDrag && throttledChange) throttledChange(percent);
		else options.onValueChange?.(percent);
	}
	function releaseCapture() {
		if (isNull(capturedPointerId)) return;
		const id = capturedPointerId;
		capturedPointerId = null;
		try {
			options.getElement().releasePointerCapture(id);
		} catch {}
	}
	function endDrag() {
		if (!isPointerDown) return;
		const pointing = committedOnRelease && pointingOnRelease;
		const wasDragging = input.current.dragging;
		if (!committedOnRelease) options.onValueCommit?.(lastDragPercent);
		isPointerDown = false;
		input.patch({
			dragging: false,
			pointing
		});
		if (wasDragging) options.onDragEnd?.();
		options.onPressEnd?.();
		committedOnRelease = false;
		pointingOnRelease = false;
		cleanup();
	}
	function cleanup() {
		throttledChange?.cancel();
		capturedPointerId = null;
		cachedRect = null;
	}
	const rootProps = {
		onPointerDown(event) {
			if (options.isDisabled()) return;
			event.stopPropagation();
			event.preventDefault();
			const el = options.getElement();
			cachedRect = el.getBoundingClientRect();
			committedOnRelease = false;
			pointingOnRelease = false;
			releaseCapture();
			capturedPointerId = event.pointerId;
			el.setPointerCapture(event.pointerId);
			const percent = getPercentFromPointerEvent(event, cachedRect, options.getOrientation());
			isPointerDown = true;
			pointerDownX = event.clientX;
			pointerDownY = event.clientY;
			lastDragPercent = percent;
			lastKeyPercent = percent;
			input.patch({
				pointing: true,
				pointerPercent: percent,
				dragPercent: percent
			});
			options.onPressStart?.();
			options.onValueChange?.(percent);
			options.getThumbElement?.()?.focus({
				preventScroll: true,
				focusVisible: false
			});
		},
		onPointerMove(event) {
			if (options.isDisabled()) return;
			if (!isNull(capturedPointerId)) {
				if (event.pointerType !== "touch" && event.buttons === 0) {
					endDrag();
					return;
				}
				const percent = getPercentFromPointerEvent(event, cachedRect, options.getOrientation());
				const startingDrag = !input.current.dragging;
				if (startingDrag) {
					if (Math.hypot(event.clientX - pointerDownX, event.clientY - pointerDownY) < DRAG_THRESHOLD) return;
				}
				lastDragPercent = percent;
				lastKeyPercent = percent;
				input.patch({
					dragging: true,
					dragPercent: percent,
					pointerPercent: percent
				});
				if (startingDrag) options.onDragStart?.();
				fireChange(percent, true);
				return;
			}
			const percent = getPercentFromPointerEvent(event, options.getElement().getBoundingClientRect(), options.getOrientation());
			input.patch({
				pointing: true,
				pointerPercent: percent
			});
		},
		onPointerUp(event) {
			if (options.isDisabled()) return;
			event.stopPropagation();
			if (isNull(capturedPointerId)) return;
			const percent = getPercentFromPointerEvent(event, cachedRect, options.getOrientation());
			const releaseRect = options.getElement().getBoundingClientRect();
			pointingOnRelease = event.pointerType !== "touch" && event.clientX >= releaseRect.left && event.clientX <= releaseRect.right && event.clientY >= releaseRect.top && event.clientY <= releaseRect.bottom;
			throttledChange?.cancel();
			options.onValueChange?.(percent);
			options.onValueCommit?.(percent);
			committedOnRelease = true;
		},
		onPointerLeave() {
			if (!isNull(capturedPointerId)) return;
			input.patch({ pointing: false });
		},
		onLostPointerCapture() {
			endDrag();
		}
	};
	const thumbProps = {
		onKeyDownCapture(event) {
			if (options.isDisabled()) {
				if (event.key !== "Tab") event.preventDefault();
				return;
			}
			const stepPercent = options.getStepPercent();
			const largeStepPercent = options.getLargeStepPercent();
			const rounded = roundToStep(event.repeat && !isNull(lastKeyPercent) ? lastKeyPercent : options.getPercent(), stepPercent, 0);
			const step = event.shiftKey ? largeStepPercent : stepPercent;
			let newPercent = null;
			switch (event.key) {
				case "ArrowRight":
					newPercent = rounded + step;
					break;
				case "ArrowLeft":
					newPercent = rounded - step;
					break;
				case "ArrowUp":
					newPercent = rounded + step;
					break;
				case "ArrowDown":
					newPercent = rounded - step;
					break;
				case "PageUp":
					newPercent = rounded + largeStepPercent;
					break;
				case "PageDown":
					newPercent = rounded - largeStepPercent;
					break;
				case "Home":
					newPercent = 0;
					break;
				case "End": newPercent = 100;
			}
			if (newPercent !== null) {
				event.preventDefault();
				newPercent = clamp(newPercent, 0, 100);
				lastKeyPercent = newPercent;
				input.patch({
					pointerPercent: newPercent,
					dragPercent: newPercent,
					pointing: false
				});
				options.onValueChange?.(newPercent);
				options.onValueCommit?.(newPercent);
			}
		},
		onFocus() {
			input.patch({ focused: true });
		},
		onBlur() {
			input.patch({ focused: false });
		}
	};
	function adjustForAlignment(state) {
		if (!options.adjustPercent || state.thumbAlignment !== "edge") return state;
		const rootEl = options.getElement();
		const thumbEl = options.getThumbElement?.();
		if (!thumbEl) return state;
		const isHorizontal = state.orientation === "horizontal";
		const thumbSize = isHorizontal ? thumbEl.offsetWidth : thumbEl.offsetHeight;
		const trackSize = isHorizontal ? rootEl.offsetWidth : rootEl.offsetHeight;
		return {
			...state,
			fillPercent: options.adjustPercent(state.fillPercent, thumbSize, trackSize),
			pointerPercent: options.adjustPercent(state.pointerPercent, thumbSize, trackSize)
		};
	}
	let stopObservingResize = null;
	if (options.onResize) stopObservingResize = observeResize(options.getElement(), () => options.onResize());
	return {
		input,
		rootProps,
		rootStyle: {
			touchAction: "none",
			userSelect: "none"
		},
		thumbProps,
		adjustForAlignment,
		destroy() {
			if (abort.signal.aborted) return;
			abort.abort();
			stopObservingResize?.();
			releaseCapture();
			cleanup();
		}
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/slider/vars.js
var SliderCSSVars = {
	fill: "--media-slider-fill",
	pointer: "--media-slider-pointer",
	buffer: "--media-slider-buffer"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/slider/css-vars.js
function getSliderCSSVars(state) {
	return {
		[SliderCSSVars.fill]: `${state.fillPercent.toFixed(3)}%`,
		[SliderCSSVars.pointer]: `${state.pointerPercent.toFixed(3)}%`
	};
}
function getTimeSliderCSSVars(state) {
	return {
		...getSliderCSSVars(state),
		[SliderCSSVars.buffer]: `${state.bufferPercent.toFixed(3)}%`
	};
}
function getSliderPreviewStyle(width, overflow) {
	const halfWidth = width / 2;
	return {
		position: "absolute",
		left: overflow === "visible" ? `calc(var(${SliderCSSVars.pointer}) - ${halfWidth}px)` : `min(max(0px, calc(var(${SliderCSSVars.pointer}) - ${halfWidth}px)), calc(100% - ${width}px))`,
		width: "max-content",
		pointerEvents: "none"
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/slider/focus.js
function isSliderFocused(root = document) {
	const active = getDeepActiveElement(isDocument(root) ? root : root.ownerDocument);
	if (active?.getAttribute("role") !== "slider") return false;
	return isDocument(root) || containsComposed(root, active);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/status-announcer.js
function subscribeToStatusAnnouncer(store, core) {
	let active = true;
	let pending = false;
	let target = store.target;
	let revision = 0;
	const baseline = () => {
		target = store.target;
		pending = true;
		const current = ++revision;
		core.resetSnapshot();
		queueMicrotask(() => {
			if (!active || current !== revision) return;
			pending = false;
			target = store.target;
			if (target) core.processSnapshot(getMediaSnapshot(store));
		});
	};
	const unsubscribe = store.subscribe(() => {
		const nextTarget = store.target;
		if (nextTarget !== target) {
			baseline();
			return;
		}
		if (!nextTarget || pending) return;
		core.processSnapshot(getMediaSnapshot(store));
	});
	baseline();
	return () => {
		active = false;
		unsubscribe();
	};
}
function shouldAnnounceStatusChange(container) {
	return !container || !isSliderFocused(container);
}
//#endregion
//#region node_modules/@videojs/utils/dist/array/find-last-at-or-before.js
function findLastIndexAtOrBefore(items, value, getValue) {
	let low = 0;
	let high = items.length - 1;
	let index = -1;
	while (low <= high) {
		const mid = low + high >>> 1;
		if (getValue(items[mid]) <= value) {
			index = mid;
			low = mid + 1;
		} else high = mid - 1;
	}
	return index;
}
function findLastAtOrBefore(items, value, getValue) {
	const index = findLastIndexAtOrBefore(items, value, getValue);
	return index < 0 ? void 0 : items[index];
}
//#endregion
//#region node_modules/@videojs/utils/dist/array/find-range-at.js
function findRangeAt(ranges, value, getStart, getEnd) {
	const index = findLastIndexAtOrBefore(ranges, value, getStart);
	if (index < 0) return void 0;
	const range = ranges[index];
	const end = getEnd(range);
	const last = index === ranges.length - 1;
	return value < end || last && value === end ? range : void 0;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/thumbnail/core.js
var ThumbnailCore = class {
	findActiveThumbnail(thumbnails, time) {
		return findLastAtOrBefore(thumbnails, time, (thumbnail) => thumbnail.startTime);
	}
	parseConstraints(raw) {
		const minW = parseFloat(raw.minWidth);
		const maxW = parseFloat(raw.maxWidth);
		const minH = parseFloat(raw.minHeight);
		const maxH = parseFloat(raw.maxHeight);
		return {
			minWidth: Number.isFinite(minW) ? minW : 0,
			maxWidth: Number.isFinite(maxW) ? maxW : Infinity,
			minHeight: Number.isFinite(minH) ? minH : 0,
			maxHeight: Number.isFinite(maxH) ? maxH : Infinity
		};
	}
	calculateScale(tileWidth, tileHeight, constraints) {
		const { minWidth, maxWidth, minHeight, maxHeight } = constraints;
		const maxRatio = Math.min(maxWidth / tileWidth, maxHeight / tileHeight);
		const minRatio = Math.max(minWidth / tileWidth, minHeight / tileHeight);
		const scale = Number.isFinite(maxRatio) ? maxRatio : 1;
		return Number.isFinite(minRatio) && minRatio > scale ? minRatio : scale;
	}
	resize(thumbnail, imgNaturalWidth, imgNaturalHeight, constraints) {
		const tileWidth = thumbnail.width ?? imgNaturalWidth;
		const tileHeight = thumbnail.height ?? imgNaturalHeight;
		if (!tileWidth || !tileHeight) return void 0;
		const scale = this.calculateScale(tileWidth, tileHeight, constraints);
		const coordX = thumbnail.coords?.x ?? 0;
		const coordY = thumbnail.coords?.y ?? 0;
		const inset = scale !== 1 ? 1 : 0;
		return {
			scale,
			containerWidth: Math.max(0, Math.floor(tileWidth * scale) - inset * 2),
			containerHeight: Math.max(0, Math.floor(tileHeight * scale) - inset * 2),
			imageWidth: Math.ceil(imgNaturalWidth * scale),
			imageHeight: Math.ceil(imgNaturalHeight * scale),
			offsetX: Math.ceil(coordX * scale) + inset,
			offsetY: Math.ceil(coordY * scale) + inset
		};
	}
	resolveCrossOrigin(explicit, inherited) {
		if (isNull(explicit)) return void 0;
		if (!isUndefined(explicit)) return explicit;
		return inherited ?? void 0;
	}
	getState(loading, error, thumbnail) {
		return {
			loading,
			error,
			hidden: !loading && !thumbnail
		};
	}
	getAttrs(_state) {
		return {
			dir: "ltr",
			role: "img",
			"aria-hidden": "true"
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/thumbnail.js
function createThumbnail(options) {
	const { getContainer, getImg, onStateChange } = options;
	const core = new ThumbnailCore();
	let loading = false;
	let error = false;
	let naturalWidth = 0;
	let naturalHeight = 0;
	let lastSrc = "";
	let boundImg = null;
	let checkedImg = null;
	let stopListeningToImg = null;
	let stopObservingResize = null;
	const failedSrcs = new Set();
	function onImgLoad() {
		const img = getImg();
		if (img) {
			naturalWidth = img.naturalWidth;
			naturalHeight = img.naturalHeight;
		}
		failedSrcs.delete(lastSrc);
		loading = false;
		error = false;
		onStateChange();
	}
	function markFailed() {
		failedSrcs.add(lastSrc);
		loading = false;
		error = true;
	}
	function onImgError() {
		markFailed();
		onStateChange();
	}
	function bindImg(img) {
		stopListeningToImg = new AbortController();
		listen(img, "load", onImgLoad, { signal: stopListeningToImg.signal });
		listen(img, "error", onImgError, { signal: stopListeningToImg.signal });
	}
	function ensureBindings() {
		const img = getImg();
		if (img !== boundImg) {
			stopListeningToImg?.abort();
			stopListeningToImg = null;
			boundImg = img;
			checkedImg = null;
			if (img) bindImg(img);
		}
		if (!stopObservingResize) {
			const container = getContainer();
			if (container) stopObservingResize = observeResize(container, onStateChange);
		}
	}
	function updateSrc(url) {
		ensureBindings();
		const src = url ?? "";
		if (src === lastSrc) return;
		lastSrc = src;
		if (src) {
			const failed = failedSrcs.has(src);
			loading = !failed;
			error = failed;
		} else {
			loading = false;
			error = false;
			naturalWidth = 0;
			naturalHeight = 0;
		}
	}
	function connect() {
		ensureBindings();
		const img = getImg();
		if (!img || img === checkedImg) return;
		checkedImg = img;
		if (!img.complete || !lastSrc) return;
		const previous = {
			loading,
			error,
			naturalWidth,
			naturalHeight
		};
		if (img.naturalWidth > 0) {
			naturalWidth = img.naturalWidth;
			naturalHeight = img.naturalHeight;
			loading = false;
			error = false;
		} else markFailed();
		if (previous.loading !== loading || previous.error !== error || previous.naturalWidth !== naturalWidth || previous.naturalHeight !== naturalHeight) onStateChange();
	}
	function disconnectImg(img) {
		if (img !== boundImg) return;
		stopListeningToImg?.abort();
		stopListeningToImg = null;
		boundImg = null;
		checkedImg = null;
	}
	function destroy() {
		stopListeningToImg?.abort();
		stopListeningToImg = null;
		boundImg = null;
		checkedImg = null;
		stopObservingResize?.();
		stopObservingResize = null;
	}
	return {
		get loading() {
			return loading;
		},
		get error() {
			return error;
		},
		get naturalWidth() {
			return naturalWidth;
		},
		get naturalHeight() {
			return naturalHeight;
		},
		readConstraints() {
			const el = getContainer();
			if (!el) return {
				minWidth: 0,
				maxWidth: Infinity,
				minHeight: 0,
				maxHeight: Infinity
			};
			return core.parseConstraints(getComputedStyle(el));
		},
		updateSrc,
		connect,
		disconnectImg,
		destroy
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/tooltip/tooltip.js
var REASON_MAP = {
	hover: "hover",
	focus: "focus",
	escape: "escape",
	blur: "blur",
	"imperative-action": "imperative-action"
};
function createTooltip(options) {
	const popoverOpts = {
		transition: options.transition,
		onOpenChange(open, details) {
			const reason = REASON_MAP[details.reason];
			if (!reason) return;
			const group = options.group?.();
			if (open) group?.notifyOpen();
			else group?.notifyClose();
			const tooltipDetails = details.event ? {
				reason,
				event: details.event
			} : { reason };
			options.onOpenChange(open, tooltipDetails);
		},
		closeOnEscape: () => true,
		closeOnOutsideClick: () => false,
		openOnHover: () => true,
		delay: () => {
			const group = options.group?.();
			if (group?.shouldSkipDelay()) return 0;
			return options.delay?.() ?? group?.delay ?? 600;
		},
		closeDelay: () => {
			const group = options.group?.();
			return options.closeDelay?.() ?? group?.closeDelay ?? 0;
		}
	};
	if (options.onOpenChangeComplete) popoverOpts.onOpenChangeComplete = options.onOpenChangeComplete;
	const popover = createPopover(popoverOpts);
	let isPointerDown = false;
	let popupGroup;
	let unsubscribe;
	function isTriggerPopupOpen() {
		return popupGroup?.isOpenFor(popover.triggerElement) ?? false;
	}
	function isSticky() {
		return options.sticky?.() ?? false;
	}
	function syncPopupGroup() {
		const next = options.popupGroup?.();
		if (next === popupGroup) return;
		unsubscribe?.();
		popupGroup = next;
		unsubscribe = popupGroup?.subscribe(() => {
			if (isTriggerPopupOpen() && !isSticky()) popover.close("imperative-action");
		});
	}
	function setTriggerElement(el) {
		popover.setTriggerElement(el);
		syncPopupGroup();
		if (isTriggerPopupOpen() && !isSticky()) popover.close("imperative-action");
	}
	const { onClick: _, ...baseTriggerProps } = popover.triggerProps;
	const triggerProps = {
		...baseTriggerProps,
		onPointerDown() {
			syncPopupGroup();
			isPointerDown = true;
			if (!isSticky()) popover.close("imperative-action");
		},
		onPointerEnter(event) {
			syncPopupGroup();
			if (options.disabled?.()) return;
			if (isTriggerPopupOpen() && !isSticky()) return;
			if (event.pointerType === "touch") return;
			baseTriggerProps.onPointerEnter(event);
		},
		onFocusIn(event) {
			syncPopupGroup();
			if (options.disabled?.()) return;
			if (isTriggerPopupOpen() && !isSticky()) return;
			if (isPointerDown) {
				isPointerDown = false;
				return;
			}
			baseTriggerProps.onFocusIn(event);
		}
	};
	const popupProps = {
		...popover.popupProps,
		onPointerEnter(event) {
			if (options.disableHoverablePopup?.()) return;
			popover.popupProps.onPointerEnter(event);
		}
	};
	return {
		...popover,
		triggerProps,
		popupProps,
		get triggerElement() {
			return popover.triggerElement;
		},
		setTriggerElement,
		open: () => {
			syncPopupGroup();
			if (!isTriggerPopupOpen() || isSticky()) popover.open("hover");
		},
		close: (reason = "hover") => popover.close(reason),
		destroy() {
			unsubscribe?.();
			popover.destroy();
		}
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/transition.js
function createTransition() {
	const state = createState({
		active: false,
		status: "idle"
	});
	let destroyed = false;
	let rafId1 = 0;
	let rafId2 = 0;
	let operationId = 0;
	let resolvePending = null;
	function cancelFrames() {
		cancelAnimationFrame(rafId1);
		cancelAnimationFrame(rafId2);
		rafId1 = 0;
		rafId2 = 0;
	}
	function beginOperation() {
		operationId++;
		cancelFrames();
		resolvePending?.();
		resolvePending = null;
		return operationId;
	}
	function finishOperation(id) {
		if (id !== operationId) return;
		const resolve = resolvePending;
		resolvePending = null;
		resolve?.();
	}
	function open(el = null) {
		if (destroyed) return Promise.resolve();
		const id = beginOperation();
		const restarting = state.current.active;
		if (restarting) state.patch({ status: "idle" });
		state.patch({
			active: true,
			status: "starting"
		});
		return new Promise((resolve) => {
			resolvePending = resolve;
			rafId1 = requestAnimationFrame(() => {
				rafId1 = 0;
				if (restarting) {
					const element = resolveElement(el);
					cancelAnimations(element);
					flushStyles(element);
				}
				rafId2 = requestAnimationFrame(() => {
					rafId2 = 0;
					if (destroyed || id !== operationId || !state.current.active) return finishOperation(id);
					state.patch({ status: "idle" });
					rafId1 = requestAnimationFrame(() => {
						rafId1 = 0;
						if (destroyed || id !== operationId || !state.current.active) return finishOperation(id);
						waitForAnimations(resolveElement(el)).finally(() => finishOperation(id));
					});
				});
			});
		});
	}
	function close(el) {
		if (destroyed) return Promise.resolve();
		const id = beginOperation();
		state.patch({ status: "ending" });
		return new Promise((resolve) => {
			resolvePending = resolve;
			rafId1 = requestAnimationFrame(() => {
				rafId1 = 0;
				rafId2 = requestAnimationFrame(() => {
					rafId2 = 0;
					if (destroyed || id !== operationId) return finishOperation(id);
					waitForAnimations(el).finally(() => {
						if (destroyed || id !== operationId || state.current.status !== "ending") return finishOperation(id);
						state.patch({
							active: false,
							status: "idle"
						});
						finishOperation(id);
					});
				});
			});
		});
	}
	function cancel() {
		operationId++;
		cancelFrames();
		resolvePending?.();
		resolvePending = null;
		if (state.current.status !== "idle") state.patch({ status: "idle" });
	}
	return {
		state,
		open,
		close,
		cancel,
		destroy() {
			if (destroyed) return;
			destroyed = true;
			cancel();
		}
	};
}
function resolveElement(element) {
	return typeof element === "function" ? element() : element;
}
function flushStyles(el) {
	if (!el) return;
	el.offsetHeight;
}
function cancelAnimations(el) {
	const animations = el?.getAnimations?.({ subtree: true }) ?? [];
	for (const animation of animations) animation.cancel();
}
function waitForAnimations(el) {
	if (!el) return Promise.resolve();
	const animations = el.getAnimations?.() ?? [];
	if (animations.length === 0) return Promise.resolve();
	return Promise.all(animations.map((a) => a.finished)).then(noop, noop);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/ui/wheel-step.js
function createWheelStep(options) {
	return { onWheel(event) {
		if (options.isDisabled()) return;
		const direction = Math.sign(event.deltaY);
		if (direction === 0) return;
		event.preventDefault();
		const stepPercent = options.getStepPercent();
		const newPercent = clamp(options.getPercent() - direction * stepPercent, 0, 100);
		options.onValueChange?.(newPercent);
	} };
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/utils/element-props.js
function applyElementProps(element, props, options) {
	const signal = options?.signal;
	for (const [key, value] of Object.entries(props)) if (isFunction(value) && key.startsWith("on")) {
		const capture = key.endsWith("Capture") && !key.endsWith("PointerCapture");
		listen(element, key.slice(2, capture ? -7 : void 0).toLowerCase(), value, signal ? {
			capture,
			signal
		} : { capture });
	} else if (isUndefined(value) || value === false) element.removeAttribute(key);
	else if (value === true) element.setAttribute(key, "");
	else element.setAttribute(key, String(value));
}
//#endregion
//#region node_modules/@videojs/core/dist/default/dom/utils/state-data-attrs.js
function applyStateDataAttrs(element, state, map) {
	for (const key in state) {
		if (map && !(key in map)) continue;
		const name = map?.[key] ?? toDataAttrName(key), value = state[key];
		if (value === true) element.setAttribute(name, "");
		else if (value) element.setAttribute(name, String(value));
		else element.removeAttribute(name);
	}
}
function toDataAttrName(key) {
	return `data-${key.toLowerCase()}`;
}
//#endregion
//#region node_modules/@videojs/html/dist/default/player/element.js
function resolveInputs(config) {
	return Object.entries(config).map(([key, entry]) => {
		const attribute = entry.html?.attribute ?? kebabCase(key);
		return {
			property: camelCase(attribute),
			attribute,
			entry
		};
	});
}
function createPlayerElement(options) {
	const inputs = resolveInputs(options.config);
	class ConfiguredPlayerElement extends UIElement {
		static {
			this.properties = {
				...UIElement.properties,
				...Object.fromEntries(inputs.map(({ property, attribute }) => [property, {
					type: String,
					attribute
				}]))
			};
		}
		#store = options.factory();
		#configuredStore = null;
		#detach = null;
		#connected = false;
		#media = null;
		#nativeMedia = null;
		#container = null;
		#mediaRegistrations = [];
		#containerRegistrations = [];
		#observer = new MutationObserver(() => this.#syncNativeMedia());
		#registerMedia = (media) => {
			const registration = { value: media };
			this.#mediaRegistrations.push(registration);
			this.#syncMedia();
			return () => {
				const index = this.#mediaRegistrations.indexOf(registration);
				if (index < 0) return;
				this.#mediaRegistrations.splice(index, 1);
				this.#syncNativeMedia();
				this.#syncMedia();
			};
		};
		#registerContainer = (container) => {
			const registration = { value: container };
			this.#containerRegistrations.push(registration);
			this.#syncContainer();
			return () => {
				const index = this.#containerRegistrations.indexOf(registration);
				if (index < 0) return;
				this.#containerRegistrations.splice(index, 1);
				this.#syncContainer();
			};
		};
		#playerProvider = new i(this, {
			context: options.playerContext,
			initialValue: this.store
		});
		#mediaProvider = new i(this, {
			context: options.mediaContext,
			initialValue: {
				media: this.#media,
				registerMedia: this.#registerMedia
			}
		});
		#containerProvider = new i(this, {
			context: options.containerContext,
			initialValue: {
				container: this.#container,
				registerContainer: this.#registerContainer
			}
		});
		get store() {
			if (isNull(this.#store)) this.#store = options.factory();
			return this.#store;
		}
		connectedCallback() {
			this.#connected = true;
			super.connectedCallback();
			this.#syncInitialConfig();
			this.#playerProvider.setValue(this.store);
			this.#publishMedia();
			this.#publishContainer();
			this.#observer.observe(this, {
				childList: true,
				subtree: true
			});
			queueMicrotask(() => {
				if (this.#connected) this.#syncNativeMedia();
			});
			this.#tryAttach();
		}
		disconnectedCallback() {
			this.#connected = false;
			this.#observer.disconnect();
			this.#detachStore();
			super.disconnectedCallback();
		}
		destroyCallback() {
			this.#observer.disconnect();
			this.#detachStore();
			this.#store?.destroy();
			this.#store = null;
			super.destroyCallback();
		}
		willUpdate(changed) {
			super.willUpdate(changed);
			for (const { property, entry } of inputs) {
				if (!changed.has(property)) continue;
				const configProperty = property;
				setPlayerConfigValue(this.store, entry, this[configProperty]);
			}
		}
		#syncMedia() {
			const media = this.#mediaRegistrations.at(-1)?.value ?? null ?? this.#nativeMedia;
			if (this.#media === media) return;
			this.#media = media;
			this.#publishMedia();
			this.#tryAttach();
		}
		#syncContainer() {
			const container = this.#containerRegistrations.at(-1)?.value ?? null;
			if (this.#container === container) return;
			this.#container = container;
			this.#publishContainer();
			this.#tryAttach();
		}
		#syncNativeMedia() {
			const media = this.querySelector("video, audio");
			if (this.#nativeMedia === media) return;
			this.#nativeMedia = media;
			this.#syncMedia();
		}
		#publishMedia() {
			this.#mediaProvider.setValue({
				media: this.#media,
				registerMedia: this.#registerMedia
			});
		}
		#publishContainer() {
			this.#containerProvider.setValue({
				container: this.#container,
				registerContainer: this.#registerContainer
			});
		}
		#tryAttach() {
			const store = this.#store;
			if (!this.#connected || !store) return;
			if (!this.#media) {
				this.#detachStore();
				return;
			}
			const target = {
				media: this.#media,
				container: this.#container
			};
			const hasMediaChanged = store.target?.media !== target.media;
			const hasContainerChanged = store.target?.container !== target.container;
			if (hasMediaChanged || hasContainerChanged) {
				this.#detachStore();
				this.#detach = store.attach(target);
			}
		}
		#detachStore() {
			this.#detach?.();
			this.#detach = null;
		}
		#syncInitialConfig() {
			const store = this.store;
			if (this.#configuredStore === store) return;
			for (const { property, entry } of inputs) {
				const configProperty = property;
				setPlayerConfigValue(store, entry, this[configProperty]);
			}
			this.#configuredStore = store;
		}
	}
	return ConfiguredPlayerElement;
}
//#endregion
//#region node_modules/@videojs/html/dist/default/player/create-player.js
function createPlayer(config) {
	const slice = combine(...config.features);
	return {
		PlayerElement: createPlayerElement({
			playerContext,
			mediaContext,
			containerContext,
			factory: () => createStore()(slice),
			config: combinePlayerFeatureConfigs(config.features)
		}),
		PlayerController: createPlayerController(playerContext),
		playerContext
	};
}
//#endregion
//#region node_modules/@videojs/html/dist/default/presets/video/player.js
var { PlayerElement, PlayerController: VideoPlayerController } = createPlayer({ features: videoFeatures });
var VideoPlayerElement = class extends PlayerElement {
	static {
		this.tagName = "video-player";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/video/player.js
safeDefine(VideoPlayerElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/define/global.js
var global_default = "video-player, live-video-player, media-i18n, media-dialog, media-alert-dialog, media-error-dialog, media-controls {\n  display: contents;\n}\n\nmedia-container video, media-container [slot=\"poster\"] {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n\nmedia-container video::-webkit-media-text-track-container {\n  z-index: 1;\n  scale: .98;\n  translate: 0 var(--media-caption-track-y, 0);\n  transition: translate var(--media-caption-track-duration, 0) ease-out;\n  transition-delay: var(--media-caption-track-delay, 0);\n  font-family: inherit;\n}\n";
//#endregion
//#region node_modules/@videojs/html/dist/default/define/shared.js
var shared_default = "media-tooltip-group, media-dialog, media-alert-dialog, media-error-dialog, media-controls {\n  display: contents;\n}\n\n:host {\n  width: 100%;\n  display: grid;\n}\n\nmedia-container {\n  min-width: 0;\n  min-height: 0;\n}\n\n.media-popover--volume:has(media-volume-slider[data-hidden]) {\n  display: none;\n}\n";
//#endregion
//#region node_modules/@videojs/html/dist/default/presets/skin.js
var STYLES_ID = "__media-styles";
var sharedSheet = createShadowStyle(shared_default);
var SkinElement = class extends ReactiveElement {
	static {
		this.shadowRootOptions = { mode: "open" };
	}
	constructor() {
		super();
		ensureGlobalStyle(STYLES_ID, global_default);
		if (!this.shadowRoot) {
			const ctor = this.constructor;
			this.attachShadow(ctor.shadowRootOptions);
			if (ctor.template) renderTemplate(this.shadowRoot, ctor.template);
			const sheets = [sharedSheet];
			if (ctor.styles) sheets.push(ctor.styles);
			applyShadowStyles(this.shadowRoot, sheets);
		}
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/internal/skins/default-video/template.js
var template = createTemplate(`<media-container class="media-skin media-container video-skin" data-theme="default" data-preset="video">
<slot>
</slot>
<media-poster class="media-poster">
<slot name="poster">
<img alt="" decoding="async" class="media-poster-image">
</img>
</slot>
</media-poster>
<media-buffering-indicator class="media-buffering-indicator">
<media-icon name="spinner" class="media-buffering-indicator-spinner-icon">
</media-icon>
</media-buffering-indicator>
<media-error-dialog class="media-dialog-root">
<media-dialog-backdrop class="media-dialog-backdrop">
</media-dialog-backdrop>
<media-dialog-popup class="media-dialog-popup">
<div class="media-dialog-content">
<media-dialog-title class="media-dialog-title">
</media-dialog-title>
<media-dialog-description class="media-dialog-description">
</media-dialog-description>
</div>
<div class="media-dialog-actions">
<media-dialog-close class="media-button media-dialog-close">
</media-dialog-close>
</div>
</media-dialog-popup>
</media-error-dialog>
<media-controls>
<media-controls-backdrop class="video-controls-backdrop">
</media-controls-backdrop>
<media-controls-content class="video-controls video-controls-content">
<media-tooltip-group>
<media-controls-group class="video-controls-primary">
<media-play-button class="media-button media-play-button" id="vjs-9rf9EhOU-0-trigger">
<media-icon name="restart" class="media-button-icon media-play-button-restart-icon">
</media-icon>
<media-icon name="play" class="media-button-icon media-play-button-play-icon">
</media-icon>
<media-icon name="pause" class="media-button-icon media-play-button-pause-icon">
</media-icon>
</media-play-button>
<media-tooltip trigger="vjs-9rf9EhOU-0-trigger" side="top" class="media-popup media-popup-safe-area media-popup-transition media-popup-surface media-tooltip">
<media-tooltip-label>
</media-tooltip-label>
<media-tooltip-shortcut class="media-tooltip-shortcut">
</media-tooltip-shortcut>
</media-tooltip>
<media-mute-button commandfor="vjs-1RHrqfJd-0-popup" class="media-button media-mute-button video-controls-volume-button" id="vjs-9rf9EhOU-0-2-trigger">
<media-icon name="volume-off" class="media-button-icon media-mute-button-off-icon">
</media-icon>
<media-icon name="volume-low" class="media-button-icon media-mute-button-low-icon">
</media-icon>
<media-icon name="volume-high" class="media-button-icon media-mute-button-high-icon">
</media-icon>
</media-mute-button>
<media-tooltip trigger="vjs-9rf9EhOU-0-2-trigger" delay="0" disabled sticky side="top" class="media-popup media-popup-safe-area media-popup-transition media-popup-surface media-tooltip">
<media-tooltip-label>
</media-tooltip-label>
<media-tooltip-shortcut class="media-tooltip-shortcut">
</media-tooltip-shortcut>
</media-tooltip>
<media-volume-popover open-on-hover delay="200" close-delay="100" side="top" class="media-popup media-popup-safe-area media-popup-transition media-popup-surface media-volume-popover" id="vjs-1RHrqfJd-0-popup">
<media-volume-slider class="media-slider media-volume-slider" thumb-alignment="edge" orientation="vertical">
<media-slider-track class="media-slider-track">
<media-slider-fill class="media-slider-fill">
</media-slider-fill>
</media-slider-track>
<media-slider-thumb class="media-slider-thumb media-volume-slider-thumb">
</media-slider-thumb>
</media-volume-slider>
</media-volume-popover>
<media-controls-group class="video-time-slider-group">
<media-time class="media-time-value video-time-value" type="current">
</media-time>
<media-time-slider class="media-slider media-time-slider">
<media-time-slider-chapters class="media-time-slider-chapters">
<template>
<div class="media-time-slider-chapter">
<media-slider-track class="media-slider-track media-time-slider-chapter-track">
<media-slider-buffer class="media-slider-buffer">
</media-slider-buffer>
<media-slider-fill class="media-slider-fill">
</media-slider-fill>
</media-slider-track>
</div>
</template>
</media-time-slider-chapters>
<media-slider-thumb class="media-slider-thumb media-time-slider-thumb">
</media-slider-thumb>
<media-slider-preview class="media-slider-preview" overflow="visible">
<media-slider-thumbnail class="media-slider-preview-content media-popup-surface media-slider-thumbnail">
<img alt="" aria-hidden="true" decoding="async" class="media-slider-thumbnail-image">
</img>
<media-icon name="spinner" class="media-slider-thumbnail-spinner-icon">
</media-icon>
</media-slider-thumbnail>
<div class="media-slider-preview-content media-time-slider-preview-content">
<media-time-slider-chapter-title class="media-time-slider-chapter-title">
</media-time-slider-chapter-title>
<media-slider-value class="media-time-slider-value" type="pointer">
</media-slider-value>
</div>
</media-slider-preview>
</media-time-slider>
<media-time class="media-time-toggle video-time-value" type="remaining" toggle>
</media-time>
</media-controls-group>
<media-captions-button class="media-button media-captions-button video-controls-captions-button" id="vjs-9rf9EhOU-0-3-trigger">
<media-icon name="captions-off" class="media-button-icon media-captions-button-off-icon">
</media-icon>
<media-icon name="captions-on" class="media-button-icon media-captions-button-on-icon">
</media-icon>
</media-captions-button>
<media-tooltip trigger="vjs-9rf9EhOU-0-3-trigger" side="top" class="media-popup media-popup-safe-area media-popup-transition media-popup-surface media-tooltip">
<media-tooltip-label>
</media-tooltip-label>
<media-tooltip-shortcut class="media-tooltip-shortcut">
</media-tooltip-shortcut>
</media-tooltip>
<button commandfor="vjs-xwpgvLtj-0-popup" class="media-button media-settings-menu-trigger video-controls-settings-button" id="vjs-9rf9EhOU-0-4-trigger">
<media-icon name="gear" class="media-button-icon media-settings-menu-trigger-icon">
</media-icon>
<media-text class="media-settings-menu-trigger-label" token="menu.settings">Settings</media-text>
</button>
<media-tooltip trigger="vjs-9rf9EhOU-0-4-trigger" side="top" class="media-popup media-popup-safe-area media-popup-transition media-popup-surface media-tooltip">
<media-text token="menu.settings">Settings</media-text>
</media-tooltip>
<media-menu side="top" align="center" class="media-popup media-popup-surface media-menu-popup media-menu-resizable-popup" id="vjs-xwpgvLtj-0-popup">
<media-menu-content class="media-menu-content">
<media-menu-item commandfor="vjs-erBQD494-0-content" class="media-menu-trigger-item">
<media-icon name="switches" class="media-menu-trigger-item-icon">
</media-icon>
<media-text token="menu.quality">Quality</media-text>
<span class="media-menu-hint">
<span data-part="value" class="media-menu-hint-label">
</span>
<media-icon name="chevron" class="media-menu-forward-chevron">
</media-icon>
</span>
</media-menu-item>
<media-menu-content class="media-menu-content" id="vjs-erBQD494-0-content">
<media-menu-item class="media-menu-back-item">
<media-icon name="chevron" class="media-menu-back-chevron">
</media-icon>
<media-text token="menu.quality">Quality</media-text>
</media-menu-item>
<media-menu-separator class="media-menu-separator">
</media-menu-separator>
<media-quality-radio-group class="media-menu-radio-group">
<template>
<media-menu-radio-item class="media-menu-radio-item">
<span>
<span data-part="label">
</span>
<sup data-part="tier" class="media-menu-tier">
</sup>
</span>
<span data-part="badge" class="media-menu-badge">
</span>
<media-menu-item-indicator force-mount class="media-menu-item-indicator">
<media-icon name="check" class="media-menu-radio-item-icon">
</media-icon>
</media-menu-item-indicator>
</media-menu-radio-item>
</template>
</media-quality-radio-group>
</media-menu-content>
<media-menu-item commandfor="vjs-WMoek8nz-0-content" class="media-menu-trigger-item">
<media-icon name="speech" class="media-menu-trigger-item-icon">
</media-icon>
<media-text token="menu.audio">Audio</media-text>
<span class="media-menu-hint">
<span data-part="value" class="media-menu-hint-label">
</span>
<media-icon name="chevron" class="media-menu-forward-chevron">
</media-icon>
</span>
</media-menu-item>
<media-menu-content class="media-menu-content" id="vjs-WMoek8nz-0-content">
<media-menu-item class="media-menu-back-item">
<media-icon name="chevron" class="media-menu-back-chevron">
</media-icon>
<media-text token="menu.audio">Audio</media-text>
</media-menu-item>
<media-menu-separator class="media-menu-separator">
</media-menu-separator>
<media-audio-track-radio-group class="media-menu-radio-group">
<template>
<media-menu-radio-item class="media-menu-radio-item">
<span data-part="label">
</span>
<media-menu-item-indicator force-mount class="media-menu-item-indicator">
<media-icon name="check" class="media-menu-radio-item-icon">
</media-icon>
</media-menu-item-indicator>
</media-menu-radio-item>
</template>
</media-audio-track-radio-group>
</media-menu-content>
<media-menu-item commandfor="vjs-1ge1uIVf-0-content" class="media-menu-trigger-item">
<media-icon name="speed" class="media-menu-trigger-item-icon">
</media-icon>
<media-text token="menu.speed">Speed</media-text>
<span class="media-menu-hint">
<span data-part="value" class="media-menu-hint-label">
</span>
<media-icon name="chevron" class="media-menu-forward-chevron">
</media-icon>
</span>
</media-menu-item>
<media-menu-content class="media-menu-content" id="vjs-1ge1uIVf-0-content">
<media-menu-item class="media-menu-back-item">
<media-icon name="chevron" class="media-menu-back-chevron">
</media-icon>
<media-text token="menu.speed">Speed</media-text>
</media-menu-item>
<media-menu-separator class="media-menu-separator">
</media-menu-separator>
<media-playback-rate-radio-group class="media-menu-radio-group">
<template>
<media-menu-radio-item class="media-menu-radio-item">
<span data-part="label">
</span>
<media-menu-item-indicator force-mount class="media-menu-item-indicator">
<media-icon name="check" class="media-menu-radio-item-icon">
</media-icon>
</media-menu-item-indicator>
</media-menu-radio-item>
</template>
</media-playback-rate-radio-group>
</media-menu-content>
<media-menu-item commandfor="vjs-O_DOA8p8-0-content" class="media-menu-trigger-item">
<media-icon name="captions-off" class="media-menu-trigger-item-icon">
</media-icon>
<media-text token="menu.captions">Captions</media-text>
<span class="media-menu-hint">
<span data-part="value" class="media-menu-hint-label">
</span>
<media-icon name="chevron" class="media-menu-forward-chevron">
</media-icon>
</span>
</media-menu-item>
<media-menu-content class="media-menu-content" id="vjs-O_DOA8p8-0-content">
<media-menu-item class="media-menu-back-item">
<media-icon name="chevron" class="media-menu-back-chevron">
</media-icon>
<media-text token="menu.captions">Captions</media-text>
</media-menu-item>
<media-menu-separator class="media-menu-separator">
</media-menu-separator>
<media-captions-radio-group class="media-menu-radio-group">
<template>
<media-menu-radio-item class="media-menu-radio-item">
<span data-part="label">
</span>
<media-menu-item-indicator force-mount class="media-menu-item-indicator">
<media-icon name="check" class="media-menu-radio-item-icon">
</media-icon>
</media-menu-item-indicator>
</media-menu-radio-item>
</template>
</media-captions-radio-group>
</media-menu-content>
</media-menu-content>
</media-menu>
</media-controls-group>
<media-controls-group class="video-controls-secondary">
<media-cast-button class="media-button media-cast-button" id="vjs-9rf9EhOU-0-5-trigger">
<media-icon name="cast-enter" class="media-button-icon media-cast-button-enter-icon">
</media-icon>
<media-icon name="cast-exit" class="media-button-icon media-cast-button-exit-icon">
</media-icon>
</media-cast-button>
<media-tooltip trigger="vjs-9rf9EhOU-0-5-trigger" side="top" class="media-popup media-popup-safe-area media-popup-transition media-popup-surface media-tooltip">
<media-tooltip-label>
</media-tooltip-label>
<media-tooltip-shortcut class="media-tooltip-shortcut">
</media-tooltip-shortcut>
</media-tooltip>
<media-airplay-button class="media-button media-airplay-button" id="vjs-9rf9EhOU-0-6-trigger">
<media-icon name="airplay-enter" class="media-button-icon media-airplay-button-enter-icon">
</media-icon>
<media-icon name="airplay-exit" class="media-button-icon media-airplay-button-exit-icon">
</media-icon>
</media-airplay-button>
<media-tooltip trigger="vjs-9rf9EhOU-0-6-trigger" side="top" class="media-popup media-popup-safe-area media-popup-transition media-popup-surface media-tooltip">
<media-tooltip-label>
</media-tooltip-label>
<media-tooltip-shortcut class="media-tooltip-shortcut">
</media-tooltip-shortcut>
</media-tooltip>
<media-pip-button class="media-button media-pip-button" id="vjs-9rf9EhOU-0-7-trigger">
<media-icon name="pip-enter" class="media-button-icon media-pip-button-enter-icon">
</media-icon>
<media-icon name="pip-exit" class="media-button-icon media-pip-button-exit-icon">
</media-icon>
</media-pip-button>
<media-tooltip trigger="vjs-9rf9EhOU-0-7-trigger" side="top" class="media-popup media-popup-safe-area media-popup-transition media-popup-surface media-tooltip">
<media-tooltip-label>
</media-tooltip-label>
<media-tooltip-shortcut class="media-tooltip-shortcut">
</media-tooltip-shortcut>
</media-tooltip>
<media-fullscreen-button class="media-button media-fullscreen-button" id="vjs-9rf9EhOU-0-8-trigger">
<media-icon name="fullscreen-enter" class="media-button-icon media-fullscreen-button-enter-icon">
</media-icon>
<media-icon name="fullscreen-exit" class="media-button-icon media-fullscreen-button-exit-icon">
</media-icon>
</media-fullscreen-button>
<media-tooltip trigger="vjs-9rf9EhOU-0-8-trigger" side="top" class="media-popup media-popup-safe-area media-popup-transition media-popup-surface media-tooltip">
<media-tooltip-label>
</media-tooltip-label>
<media-tooltip-shortcut class="media-tooltip-shortcut">
</media-tooltip-shortcut>
</media-tooltip>
</media-controls-group>
</media-tooltip-group>
</media-controls-content>
</media-controls>
<media-hotkey keys="Space" action="togglePaused">
</media-hotkey>
<media-hotkey keys="k" action="togglePaused">
</media-hotkey>
<media-hotkey keys="m" action="toggleMuted">
</media-hotkey>
<media-hotkey keys="ArrowRight" action="seekStep">
</media-hotkey>
<media-hotkey keys="ArrowLeft" action="seekStep">
</media-hotkey>
<media-hotkey keys="l" action="seekStep">
</media-hotkey>
<media-hotkey keys="j" action="seekStep">
</media-hotkey>
<media-hotkey keys="ArrowUp" action="volumeStep">
</media-hotkey>
<media-hotkey keys="ArrowDown" action="volumeStep">
</media-hotkey>
<media-hotkey keys="0-9" action="seekToPercent">
</media-hotkey>
<media-hotkey keys="Home" action="seekToPercent" value="0">
</media-hotkey>
<media-hotkey keys="End" action="seekToPercent" value="100">
</media-hotkey>
<media-hotkey keys="&gt;" action="speedUp">
</media-hotkey>
<media-hotkey keys="&lt;" action="speedDown">
</media-hotkey>
<media-hotkey keys="f" action="toggleFullscreen">
</media-hotkey>
<media-hotkey keys="c" action="toggleSubtitles">
</media-hotkey>
<media-hotkey keys="i" action="togglePictureInPicture">
</media-hotkey>
<media-gesture type="tap" action="togglePaused" pointer="mouse" region="center">
</media-gesture>
<media-gesture type="tap" action="toggleControls" pointer="touch">
</media-gesture>
<media-gesture type="doubletap" action="seekStep" region="left">
</media-gesture>
<media-gesture type="doubletap" action="toggleFullscreen" region="center">
</media-gesture>
<media-gesture type="doubletap" action="seekStep" region="right">
</media-gesture>
<media-status-announcer class="media-status-announcer">
</media-status-announcer>
<div class="video-status-indicators">
<media-volume-indicator class="media-indicator media-volume-indicator">
<media-volume-indicator-fill class="media-indicator-content media-volume-indicator-fill">
<media-icon name="volume-high" class="media-volume-indicator-high-icon">
</media-icon>
<media-icon name="volume-low" class="media-volume-indicator-low-icon">
</media-icon>
<media-icon name="volume-off" class="media-volume-indicator-off-icon">
</media-icon>
<media-volume-indicator-value class="media-volume-indicator-value">
</media-volume-indicator-value>
</media-volume-indicator-fill>
</media-volume-indicator>
<media-status-indicator actions="toggleSubtitles,toggleFullscreen,togglePictureInPicture" class="media-indicator media-status-indicator">
<div class="media-indicator-content media-status-indicator-content">
<media-icon name="captions-on" class="media-status-indicator-captions-on-icon">
</media-icon>
<media-icon name="captions-off" class="media-status-indicator-captions-off-icon">
</media-icon>
<media-icon name="fullscreen-enter" class="media-status-indicator-fullscreen-enter-icon">
</media-icon>
<media-icon name="fullscreen-exit" class="media-status-indicator-fullscreen-exit-icon">
</media-icon>
<media-icon name="pip-enter" class="media-status-indicator-pip-enter-icon">
</media-icon>
<media-icon name="pip-exit" class="media-status-indicator-pip-exit-icon">
</media-icon>
<media-status-indicator-value class="media-status-indicator-value">
</media-status-indicator-value>
</div>
</media-status-indicator>
<media-seek-indicator class="media-seek-indicator">
<media-icon name="chevron" class="media-seek-indicator-icon">
</media-icon>
<media-seek-indicator-value class="media-seek-indicator-value">
</media-seek-indicator-value>
</media-seek-indicator>
<media-status-indicator actions="togglePaused" class="media-playback-status-indicator">
<media-icon name="play" class="media-playback-status-indicator-play-icon">
</media-icon>
<media-icon name="pause" class="media-playback-status-indicator-pause-icon">
</media-icon>
</media-status-indicator>
</div>
</media-container>`);
//#endregion
//#region node_modules/@videojs/html/dist/default/define/video/skin2.js
var skin_default = "video-player, live-video-player, media-i18n, media-dialog, media-alert-dialog, media-error-dialog, media-controls {\n  display: contents;\n}\n\nmedia-container video, media-container [slot=\"poster\"] {\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n\nmedia-container video::-webkit-media-text-track-container {\n  z-index: 1;\n  scale: .98;\n  translate: 0 var(--media-caption-track-y, 0);\n  transition: translate var(--media-caption-track-duration, 0) ease-out;\n  transition-delay: var(--media-caption-track-delay, 0);\n  font-family: inherit;\n}\n\nmedia-tooltip-group, media-dialog, media-alert-dialog, media-error-dialog, media-controls {\n  display: contents;\n}\n\n:host {\n  width: 100%;\n  display: grid;\n}\n\nmedia-container {\n  min-width: 0;\n  min-height: 0;\n}\n\n.media-popover--volume:has(media-volume-slider[data-hidden]) {\n  display: none;\n}\n\n@layer base {\n  @scope (.media-skin) {\n    :scope, *, :before, :after {\n      box-sizing: border-box;\n    }\n\n    button {\n      font: inherit;\n      color: inherit;\n      text-transform: none;\n      letter-spacing: inherit;\n      appearance: none;\n      background: none;\n      margin: 0;\n    }\n\n    img, svg, media-icon {\n      max-width: 100%;\n      margin: 0;\n      display: block;\n    }\n\n    svg[fill=\"currentColor\"] {\n      fill: currentColor;\n    }\n\n    svg[fill=\"none\"] {\n      fill: none;\n    }\n\n    svg[stroke=\"currentColor\"] {\n      stroke: currentColor;\n    }\n\n    video {\n      border-radius: inherit;\n      object-fit: var(--media-object-fit, contain);\n      object-position: var(--media-object-position, center);\n      width: 100%;\n      max-width: 100%;\n      height: 100%;\n      margin: 0;\n      display: block;\n    }\n\n    media-icon > svg {\n      width: 100%;\n      height: 100%;\n    }\n\n    media-tooltip-group, media-dialog, media-alert-dialog, media-error-dialog, media-controls {\n      display: contents;\n    }\n\n    [hidden][hidden] {\n      display: none !important;\n    }\n  }\n\n  @media (prefers-reduced-motion: no-preference) {\n    .media-skin {\n      interpolate-size: allow-keywords;\n    }\n  }\n}\n\n@layer components {\n  @scope (.media-skin) {\n    :scope {\n      --media-caption-track-duration: var(--media-duration-controls);\n      --media-caption-track-delay: 25ms;\n      --media-caption-track-y: calc(var(--media-spacing) * -2);\n    }\n\n    video::-webkit-media-text-track-container {\n      z-index: 20;\n      scale: .98;\n      translate: 0 var(--media-caption-track-y);\n      transition: translate var(--media-caption-track-duration) ease-out;\n      transition-delay: var(--media-caption-track-delay);\n      font-family: inherit;\n    }\n\n    :scope[data-controls-visible] {\n      --media-caption-track-y: var(--media-caption-controls-y);\n    }\n\n    @container media-root (width >= 42rem) {\n      :scope[data-theme=\"minimal\"][data-controls-visible] video {\n        --media-caption-track-y: calc(var(--media-spacing) * -12);\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-buffering-indicator {\n      pointer-events: none;\n      inset: calc(var(--media-spacing) * 0);\n      color: var(--media-controls-foreground);\n      place-content: center;\n      display: none;\n      position: absolute;\n    }\n\n    .media-buffering-indicator:not([data-visible]) {\n      --media-spinner-animation: none;\n    }\n\n    .media-buffering-indicator:before {\n      inset: calc(var(--media-spacing) * 0);\n      background-color: var(--media-backdrop);\n      content: \"\";\n      backdrop-filter: var(--media-backdrop-filter-indicator);\n      position: absolute;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-buffering-indicator:before {\n        background-color: color-mix(in oklab, var(--media-backdrop) 35%, transparent);\n      }\n    }\n\n    .media-buffering-indicator[data-visible] {\n      display: grid;\n    }\n\n    .media-buffering-indicator-spinner-icon {\n      z-index: 30;\n      width: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      height: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      filter: drop-shadow(0 1px 0 var(--media-shadow-current-color));\n      position: relative;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-button {\n      width: var(--media-control-size);\n      height: var(--media-control-size);\n      min-height: calc(var(--media-spacing) * 0);\n      cursor: pointer;\n      touch-action: manipulation;\n      border-radius: var(--media-control-radius);\n      padding: calc(var(--media-spacing) * 0);\n      text-align: center;\n      color: inherit;\n      outline-offset: -2px;\n      transition-property: background-color, color, outline-offset, scale;\n      transition-duration: var(--media-duration);\n      will-change: scale;\n      -webkit-user-select: none;\n      user-select: none;\n      corner-shape: var(--media-control-corner-shape);\n      text-shadow: inherit;\n      background-color: #0000;\n      border-style: solid;\n      border-width: 0;\n      outline: 2px solid #0000;\n      flex-shrink: 0;\n      place-items: center;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      display: grid;\n    }\n\n    .media-button:focus-visible {\n      outline-offset: 2px;\n      outline-color: var(--media-ring);\n    }\n\n    .media-button:not([aria-disabled=\"true\"]):active {\n      scale: .97;\n    }\n\n    .media-button[aria-disabled=\"true\"] {\n      cursor: not-allowed;\n      opacity: .5;\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n      .media-button {\n        will-change: auto;\n        transition-property: background-color, color;\n        scale: 1;\n      }\n    }\n\n    .media-button:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) {\n      background-color: var(--media-accent);\n      color: var(--media-accent-foreground);\n    }\n\n    @media (hover: hover) {\n      .media-button:hover:where(:not([aria-disabled=\"true\"])) {\n        background-color: var(--media-accent);\n        color: var(--media-accent-foreground);\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-dialog-actions {\n      gap: calc(var(--media-spacing) * 2);\n      flex-shrink: 0;\n      display: flex;\n    }\n\n    .media-dialog-backdrop {\n      inset: calc(var(--media-spacing) * 0);\n      z-index: 40;\n      background-color: var(--media-backdrop);\n      opacity: 1;\n      backdrop-filter: var(--media-backdrop-filter-dialog);\n      transition-property: opacity;\n      transition-duration: .15s;\n      transition-delay: var(--media-delay-dialog);\n      transition-duration: var(--media-duration-dialog);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-dialog-backdrop {\n        background-color: color-mix(in oklab, var(--media-backdrop) 20%, transparent);\n      }\n    }\n\n    .media-dialog-backdrop:not([data-open]) {\n      display: none;\n    }\n\n    .media-dialog-backdrop[data-ending-style] {\n      transition-delay: 0s;\n      transition-duration: var(--media-duration-slower);\n    }\n\n    .media-dialog-backdrop:is([data-starting-style], [data-ending-style]) {\n      opacity: 0;\n    }\n\n    .media-dialog-close {\n      height: var(--media-control-size);\n      width: 100%;\n      padding-inline: calc(var(--media-spacing) * 4);\n      padding-block: calc(var(--media-spacing) * 2);\n      flex: 1;\n      font-weight: 500;\n      background-color: var(--media-primary) !important;\n      color: var(--media-primary-foreground) !important;\n    }\n\n    .media-dialog-content {\n      min-height: calc(var(--media-spacing) * 0);\n      gap: calc(var(--media-spacing) * 2);\n      padding-inline: calc(var(--media-spacing) * 2);\n      padding-top: calc(var(--media-spacing) * 2);\n      padding-bottom: calc(var(--media-spacing) * 1.5);\n      flex-direction: column;\n      display: flex;\n      overflow-y: auto;\n    }\n\n    .media-dialog-description {\n      margin: calc(var(--media-spacing) * 0);\n      overflow-wrap: anywhere;\n      opacity: .7;\n    }\n\n    .media-dialog-popup {\n      z-index: 50;\n      max-height: calc(100% - .5rem);\n      width: var(--media-dialog-width);\n      max-width: var(--media-dialog-max-width);\n      gap: calc(var(--media-spacing) * 3);\n      border-radius: var(--media-dialog-radius);\n      background-color: var(--media-popover);\n      padding: calc(var(--media-spacing) * 3);\n      color: var(--media-popover-foreground);\n      box-shadow: 0 0 0 1px var(--media-surface-border, var(--media-border)),\n        var(--media-shadow-surface);\n      backdrop-filter: var(--media-backdrop-filter-surface);\n      transition-property: opacity, scale;\n      transition-duration: .15s;\n      transition-delay: var(--media-delay-dialog);\n      transition-duration: var(--media-duration-dialog);\n      text-shadow: var(--media-text-shadow-dialog);\n      outline-style: none;\n      flex-direction: column;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      display: flex;\n      position: absolute;\n      top: 50%;\n      left: 50%;\n      translate: -50% -50%;\n    }\n\n    @media (forced-colors: active) {\n      .media-dialog-popup {\n        outline-offset: 2px;\n        outline: 2px solid #0000;\n      }\n    }\n\n    .media-dialog-popup:not([data-open]) {\n      display: none;\n    }\n\n    .media-dialog-popup:after {\n      content: \"\";\n      z-index: 10;\n      pointer-events: none;\n      border-radius: inherit;\n      box-shadow: var(--media-shadow-surface-inset);\n      position: absolute;\n      inset: 0;\n    }\n\n    .media-dialog-popup[data-ending-style] {\n      transition-delay: 0s;\n      transition-duration: var(--media-duration-slower);\n    }\n\n    .media-dialog-popup:is([data-starting-style], [data-ending-style]) {\n      scale: var(--media-hidden-popup-scale) var(--media-hidden-popup-scale);\n      opacity: 0;\n    }\n\n    .media-dialog-title {\n      margin: calc(var(--media-spacing) * 0);\n      font-size: calc(var(--media-spacing) * 3.75);\n      font-weight: 600;\n      line-height: 1.25;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-container, :scope.media-container {\n      isolation: isolate;\n      border-radius: var(--media-video-border-radius);\n      background-color: var(--media-background);\n      width: 100%;\n      height: 100%;\n      font-family: var(--media-font-family, \"Inter Variable\", Inter, ui-sans-serif, system-ui, sans-serif);\n      font-size: calc(var(--media-spacing) * 3.25);\n      -webkit-font-smoothing: auto;\n      -moz-osx-font-smoothing: auto;\n      outline-offset: -4px;\n      transition-property: outline-offset, outline-color;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-fast);\n      --spacing: var(--media-spacing);\n      outline: 2px solid #0000;\n      line-height: 1.5;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      display: block;\n      position: relative;\n      overflow: clip;\n      container: media-root / size;\n    }\n\n    .media-container:after, :scope.media-container:after {\n      pointer-events: none;\n      inset: calc(var(--media-spacing) * 0);\n      z-index: 10;\n      border-radius: inherit;\n      content: \"\";\n      box-shadow: 0 0 #0000,\n        0 0 #0000,\n        0 0 #0000,\n        0 0 #0000,\n        inset 0 0 0 1px var(--media-frame-border);\n      position: absolute;\n    }\n\n    .media-container:focus-visible, :scope.media-container:focus-visible {\n      outline-offset: 2px;\n      outline-color: var(--media-ring);\n    }\n\n    .media-container:fullscreen:after, :scope.media-container:fullscreen:after {\n      content: \"\";\n      display: none;\n    }\n  }\n\n  .media-container > slot::slotted(video), :scope.media-container > slot::slotted(video) {\n    margin: calc(var(--media-spacing) * 0);\n    border-radius: inherit;\n    object-fit: var(--media-object-fit, contain);\n    object-position: var(--media-object-position, center);\n    width: 100%;\n    max-width: 100%;\n    height: 100%;\n    display: block;\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-poster {\n      pointer-events: none;\n      border-radius: inherit;\n      width: 100%;\n      height: 100%;\n      transition-property: opacity;\n      transition-duration: .15s;\n      transition-timing-function: cubic-bezier(.4, 0, .2, 1);\n      transition-duration: var(--media-duration-slower);\n      position: absolute;\n      inset: 0;\n    }\n\n    .media-poster:not([data-visible]) {\n      opacity: 0;\n    }\n\n    .media-poster-image {\n      border-radius: inherit;\n      object-fit: var(--media-object-fit, contain);\n      object-position: var(--media-object-position, center);\n      width: 100%;\n      height: 100%;\n      position: absolute;\n      inset: 0;\n    }\n\n    .media-poster-image:not([src]):not([srcset]) {\n      visibility: hidden;\n    }\n  }\n\n  .media-poster > slot::slotted(img) {\n    border-radius: inherit;\n    object-fit: var(--media-object-fit, contain);\n    object-position: var(--media-object-position, center);\n    width: 100%;\n    height: 100%;\n    position: absolute;\n    inset: 0;\n  }\n\n  .media-poster > slot::slotted(img:not([src]):not([srcset])) {\n    visibility: hidden;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-poster {\n    pointer-events: none;\n    border-radius: inherit;\n    width: 100%;\n    height: 100%;\n    transition-property: opacity;\n    transition-duration: .15s;\n    transition-timing-function: cubic-bezier(.4, 0, .2, 1);\n    transition-duration: var(--media-duration-slower);\n    position: absolute;\n    inset: 0;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-poster:not([data-visible]) {\n    opacity: 0;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-poster-image {\n    border-radius: inherit;\n    object-fit: var(--media-object-fit, contain);\n    object-position: var(--media-object-position, center);\n    width: 100%;\n    height: 100%;\n    position: absolute;\n    inset: 0;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-poster-image:not([src]):not([srcset]) {\n    visibility: hidden;\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-seek-indicator {\n      place-content: center;\n      gap: calc(var(--media-spacing) * 1);\n      padding: calc(var(--media-spacing) * 4);\n      text-align: center;\n      grid-row-start: 1;\n      grid-column-start: 2;\n      display: grid;\n    }\n\n    .media-seek-indicator[data-direction=\"backward\"] {\n      grid-column-start: 1;\n      justify-self: flex-start;\n    }\n\n    .media-seek-indicator[data-direction=\"forward\"] {\n      grid-column-start: 3;\n      justify-self: flex-end;\n    }\n\n    @container media-root (width >= 42rem) {\n      .media-seek-indicator {\n        padding: calc(var(--media-spacing) * 6);\n      }\n    }\n\n    .media-seek-indicator-icon {\n      width: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 1.5);\n      height: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 1.5);\n      transition-property: translate, opacity;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-slow);\n      transition-timing-function: cubic-bezier(.4, 0, .2, 1);\n      display: none;\n    }\n\n    @scope (.media-seek-indicator) {\n      &[data-direction] .media-seek-indicator-icon {\n        display: block;\n      }\n    }\n\n    @scope (.media-seek-indicator) {\n      &[data-direction=\"backward\"] .media-seek-indicator-icon {\n        scale: -1 1;\n      }\n    }\n\n    @scope (.media-seek-indicator) {\n      &[data-direction=\"backward\"][data-starting-style] .media-seek-indicator-icon {\n        translate: var(--media-hidden-seek-offset) 0;\n      }\n    }\n\n    @scope (.media-seek-indicator) {\n      &[data-direction=\"forward\"][data-starting-style] .media-seek-indicator-icon {\n        translate: calc(var(--media-hidden-seek-offset) * -1) 0;\n      }\n    }\n\n    @scope (.media-seek-indicator) {\n      &:is([data-starting-style], [data-ending-style]) .media-seek-indicator-icon {\n        opacity: 0;\n      }\n    }\n\n    .media-seek-indicator-value {\n      font-variant-numeric: tabular-nums;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-status-announcer {\n      clip-path: inset(50%);\n      white-space: nowrap;\n      border-width: 0;\n      width: 1px;\n      height: 1px;\n      margin: -1px;\n      padding: 0;\n      position: absolute;\n      overflow: hidden;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-indicator {\n      pointer-events: none;\n      top: calc(var(--media-spacing) * 3);\n      transform-origin: top;\n      border-radius: var(--media-control-radius);\n      background-color: var(--media-backdrop);\n      color: var(--media-popover-foreground);\n      box-shadow: 0 0 0 1px var(--media-surface-border, var(--media-border)),\n        var(--media-shadow-surface);\n      backdrop-filter: var(--media-backdrop-filter-surface);\n      transition-duration: var(--media-duration-fast);\n      font-weight: 500;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-indicator {\n        background-color: color-mix(in oklab, var(--media-backdrop) 25%, transparent);\n      }\n    }\n\n    .media-indicator:after {\n      content: \"\";\n      z-index: 10;\n      pointer-events: none;\n      border-radius: inherit;\n      box-shadow: var(--media-shadow-surface-inset);\n      position: absolute;\n      inset: 0;\n    }\n\n    .media-indicator[data-ending-style] {\n      translate: 0 var(--media-hidden-indicator-offset);\n    }\n\n    @media (pointer: coarse) {\n      .media-indicator {\n        will-change: scale, translate, opacity;\n        transition-property: scale, translate, opacity;\n      }\n    }\n\n    @media (pointer: fine) {\n      .media-indicator {\n        will-change: scale, translate, filter, opacity;\n        transition-property: scale, translate, filter, opacity;\n      }\n    }\n\n    @media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {\n      .media-indicator {\n        background-color: var(--media-background);\n      }\n    }\n\n    .media-indicator:is([data-starting-style], [data-ending-style]) {\n      opacity: 0;\n      transition-duration: var(--media-duration-indicator);\n      transition-timing-function: cubic-bezier(.4, 0, 1, 1);\n    }\n\n    @media (pointer: fine) {\n      .media-indicator:is([data-starting-style], [data-ending-style]) {\n        scale: var(--media-hidden-indicator-scale) var(--media-hidden-indicator-scale);\n        filter: blur(var(--media-hidden-blur));\n      }\n    }\n\n    .media-indicator-content {\n      justify-content: space-between;\n      align-items: center;\n      gap: calc(var(--media-spacing) * 2);\n      padding-inline: calc(var(--media-spacing) * 2.5);\n      padding-block: calc(var(--media-spacing) * 1);\n    }\n\n    .media-playback-status-indicator {\n      background-color: var(--media-backdrop);\n      padding: calc(var(--media-spacing) * 4);\n      text-align: center;\n      backdrop-filter: var(--media-backdrop-filter-indicator);\n      transition-property: opacity, scale;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-slow);\n      border-radius: 9999px;\n      grid-row-start: 1;\n      grid-column-start: 2;\n      place-content: center;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      display: grid;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-playback-status-indicator {\n        background-color: color-mix(in oklab, var(--media-backdrop) 35%, transparent);\n      }\n    }\n\n    .media-playback-status-indicator[data-ending-style] {\n      transition-duration: var(--media-duration-fast);\n      transition-timing-function: cubic-bezier(.4, 0, 1, 1);\n    }\n\n    .media-playback-status-indicator:is([data-starting-style], [data-ending-style]) {\n      scale: var(--media-hidden-playback-scale) var(--media-hidden-playback-scale);\n      opacity: 0;\n    }\n\n    .media-playback-status-indicator-pause-icon {\n      width: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 1.5);\n      height: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 1.5);\n      scale: var(--media-hidden-icon-scale) var(--media-hidden-icon-scale);\n      opacity: 0;\n      transition-property: opacity, scale;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration);\n      grid-row-start: 1;\n      grid-column-start: 1;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    }\n\n    @scope (.media-playback-status-indicator) {\n      &[data-status=\"pause\"] .media-playback-status-indicator-pause-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-playback-status-indicator-play-icon {\n      width: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 1.5);\n      height: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 1.5);\n      scale: var(--media-hidden-icon-scale) var(--media-hidden-icon-scale);\n      opacity: 0;\n      transition-property: opacity, scale;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration);\n      grid-row-start: 1;\n      grid-column-start: 1;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    }\n\n    @scope (.media-playback-status-indicator) {\n      &[data-status=\"play\"] .media-playback-status-indicator-play-icon {\n        opacity: 1;\n        translate: 1px;\n        scale: 1;\n      }\n    }\n\n    .media-status-indicator-captions-off-icon {\n      mix-blend-mode: difference;\n      flex-shrink: 0;\n      display: none;\n    }\n\n    @scope (.media-status-indicator) {\n      &[data-status=\"captions-off\"] .media-status-indicator-captions-off-icon {\n        display: block;\n      }\n    }\n\n    .media-status-indicator-captions-on-icon {\n      mix-blend-mode: difference;\n      flex-shrink: 0;\n      display: none;\n    }\n\n    @scope (.media-status-indicator) {\n      &[data-status=\"captions-on\"] .media-status-indicator-captions-on-icon {\n        display: block;\n      }\n    }\n\n    .media-status-indicator-content {\n      width: 100%;\n      display: flex;\n    }\n\n    .media-status-indicator-fullscreen-enter-icon {\n      mix-blend-mode: difference;\n      flex-shrink: 0;\n      display: none;\n    }\n\n    @scope (.media-status-indicator) {\n      &[data-status=\"fullscreen\"] .media-status-indicator-fullscreen-enter-icon {\n        display: block;\n      }\n    }\n\n    .media-status-indicator-fullscreen-exit-icon {\n      mix-blend-mode: difference;\n      flex-shrink: 0;\n      display: none;\n    }\n\n    @scope (.media-status-indicator) {\n      &[data-status=\"exit-fullscreen\"] .media-status-indicator-fullscreen-exit-icon {\n        display: block;\n      }\n    }\n\n    .media-status-indicator-pip-enter-icon {\n      mix-blend-mode: difference;\n      flex-shrink: 0;\n      display: none;\n    }\n\n    @scope (.media-status-indicator) {\n      &[data-status=\"pip\"] .media-status-indicator-pip-enter-icon {\n        display: block;\n      }\n    }\n\n    .media-status-indicator-pip-exit-icon {\n      mix-blend-mode: difference;\n      flex-shrink: 0;\n      display: none;\n    }\n\n    @scope (.media-status-indicator) {\n      &[data-status=\"exit-pip\"] .media-status-indicator-pip-exit-icon {\n        display: block;\n      }\n    }\n\n    .media-status-indicator-value {\n      mix-blend-mode: difference;\n      margin-left: auto;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-volume-indicator {\n      width: min(80%, 12rem);\n      transform: translateX(0);\n    }\n\n    @media (prefers-reduced-motion: no-preference) {\n      .media-volume-indicator:is([data-min], [data-max]):not([data-starting-style], [data-ending-style]) {\n        transition: transform .3s linear(0, -24 20%, 16 40%, -8 60%, 4 80%, 1);\n        transform: translateX(.25px);\n      }\n    }\n\n    .media-volume-indicator-fill {\n      border-radius: inherit;\n      background-image: linear-gradient(currentColor, currentColor);\n      background-size: var(--media-volume-fill, 0%) 100%;\n      width: 100%;\n      transition-property: background-size;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-slow);\n      background-position: 0;\n      background-repeat: no-repeat;\n      transition-timing-function: linear;\n      display: flex;\n    }\n\n    .media-volume-indicator-high-icon {\n      mix-blend-mode: difference;\n      flex-shrink: 0;\n      display: none;\n    }\n\n    @scope (.media-volume-indicator) {\n      &[data-level=\"high\"] .media-volume-indicator-high-icon {\n        display: block;\n      }\n    }\n\n    .media-volume-indicator-low-icon {\n      mix-blend-mode: difference;\n      flex-shrink: 0;\n      display: none;\n    }\n\n    @scope (.media-volume-indicator) {\n      &[data-level=\"low\"] .media-volume-indicator-low-icon {\n        display: block;\n      }\n    }\n\n    .media-volume-indicator-off-icon {\n      mix-blend-mode: difference;\n      flex-shrink: 0;\n      display: none;\n    }\n\n    @scope (.media-volume-indicator) {\n      &[data-level=\"off\"] .media-volume-indicator-off-icon {\n        display: block;\n      }\n    }\n\n    .media-volume-indicator-value {\n      mix-blend-mode: difference;\n      margin-left: auto;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .video-status-indicators {\n      pointer-events: none;\n      inset: calc(var(--media-spacing) * 0);\n      color: var(--media-controls-foreground);\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n      place-items: center;\n      display: grid;\n      position: absolute;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-airplay-button:not([data-airplay-state=\"connected\"]) {\n      --media-icon-airplay-fill-animation: none;\n      --media-icon-airplay-triangle-animation: none;\n    }\n\n    .media-airplay-button-enter-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-airplay-button) {\n      &:not([data-airplay-state=\"connected\"]) .media-airplay-button-enter-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-airplay-button-exit-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-airplay-button) {\n      &[data-airplay-state=\"connected\"] .media-airplay-button-exit-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-button-icon {\n      width: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      height: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      filter: drop-shadow(0 1px 0 var(--media-shadow-current-color));\n      transition-property: opacity, scale;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration);\n      grid-row-start: 1;\n      grid-column-start: 1;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-popup {\n      margin: calc(var(--media-spacing) * 0);\n      color: inherit;\n      border-style: solid;\n      border-width: 0;\n      overflow: visible;\n    }\n\n    .media-popup[data-ending-style] {\n      transform: none;\n    }\n\n    .media-popup[data-starting-style] {\n      transform: translate(var(--media-popup-translate-x-distance, 0), var(--media-popup-translate-y-distance, 0));\n    }\n\n    .media-popup[data-side=\"bottom\"] {\n      transform-origin: top;\n      --media-popup-translate-y-distance: calc(var(--media-popup-translate-distance) * -1);\n    }\n\n    .media-popup[data-side=\"left\"] {\n      transform-origin: 100%;\n      --media-popup-translate-x-distance: var(--media-popup-translate-distance);\n    }\n\n    .media-popup[data-side=\"right\"] {\n      transform-origin: 0;\n      --media-popup-translate-x-distance: calc(var(--media-popup-translate-distance) * -1);\n    }\n\n    .media-popup[data-side=\"top\"] {\n      transform-origin: bottom;\n      --media-popup-translate-y-distance: var(--media-popup-translate-distance);\n    }\n\n    .media-popup:is([data-starting-style], [data-ending-style]) {\n      scale: var(--media-hidden-popup-scale) var(--media-hidden-popup-scale);\n      opacity: 0;\n      filter: blur(var(--media-hidden-popup-blur));\n    }\n\n    .media-popup-safe-area:before {\n      pointer-events: auto;\n      content: \"\";\n      position: absolute;\n    }\n\n    .media-popup-safe-area[data-side=\"bottom\"]:before {\n      inset-inline: calc(var(--media-spacing) * 0);\n      content: \"\";\n      height: var(--media-popup-side-offset);\n      bottom: 100%;\n    }\n\n    .media-popup-safe-area[data-side=\"left\"]:before {\n      inset-block: calc(var(--media-spacing) * 0);\n      content: \"\";\n      width: var(--media-popup-side-offset);\n      left: 100%;\n    }\n\n    .media-popup-safe-area[data-side=\"right\"]:before {\n      inset-block: calc(var(--media-spacing) * 0);\n      content: \"\";\n      width: var(--media-popup-side-offset);\n      right: 100%;\n    }\n\n    .media-popup-safe-area[data-side=\"top\"]:before {\n      inset-inline: calc(var(--media-spacing) * 0);\n      content: \"\";\n      height: var(--media-popup-side-offset);\n      top: 100%;\n    }\n\n    .media-popup-surface {\n      background-color: var(--media-popover);\n      color: var(--media-popover-foreground);\n      box-shadow: 0 0 0 1px var(--media-surface-border, var(--media-border)),\n        var(--media-shadow-surface);\n      backdrop-filter: var(--media-backdrop-filter-surface);\n    }\n\n    .media-popup-surface:after {\n      content: \"\";\n      z-index: 10;\n      pointer-events: none;\n      border-radius: inherit;\n      box-shadow: var(--media-shadow-surface-inset);\n      position: absolute;\n      inset: 0;\n    }\n\n    .media-popup-transition {\n      transition-property: opacity, filter, transform, scale;\n      transition-duration: var(--media-duration-fast);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    }\n\n    .media-popup-transition[data-ending-style] {\n      transition-duration: var(--media-duration-instant);\n    }\n\n    .media-tooltip {\n      border-radius: var(--media-control-radius);\n      padding-inline: calc(var(--media-spacing) * 2.5);\n      padding-block: calc(var(--media-spacing) * 1);\n      font-size: calc(var(--media-spacing) * 3.25);\n      white-space: nowrap;\n      --media-popup-side-offset: var(--media-tooltip-side-offset);\n    }\n\n    .media-tooltip[data-open] {\n      align-items: center;\n      gap: calc(var(--media-spacing) * 1);\n      display: flex;\n    }\n\n    .media-tooltip-shortcut {\n      border-radius: calc(var(--media-spacing) * 1);\n      background-color: var(--media-muted);\n      text-align: center;\n      min-width: 1.5em;\n      font-family: inherit;\n      font-size: calc(var(--media-spacing) * 2.75);\n      padding: .1em;\n      font-weight: 600;\n      line-height: 1.25;\n    }\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-popup-surface {\n    background-color: var(--media-popover);\n    color: var(--media-popover-foreground);\n    box-shadow: 0 0 0 1px var(--media-surface-border, var(--media-border)),\n      var(--media-shadow-surface);\n    backdrop-filter: var(--media-backdrop-filter-surface);\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-popup-surface:after {\n    content: \"\";\n    z-index: 10;\n    pointer-events: none;\n    border-radius: inherit;\n    box-shadow: var(--media-shadow-surface-inset);\n    position: absolute;\n    inset: 0;\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-captions-button-off-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-captions-button) {\n      &:not([data-active]) .media-captions-button-off-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-captions-button-on-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-captions-button) {\n      &[data-active] .media-captions-button-on-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-cast-button-enter-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-cast-button) {\n      &:not([data-cast-state=\"connected\"]) .media-cast-button-enter-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-cast-button-exit-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-cast-button) {\n      &[data-cast-state=\"connected\"] .media-cast-button-exit-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-fullscreen-button-enter-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-fullscreen-button) {\n      &:not([data-fullscreen]) .media-fullscreen-button-enter-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-fullscreen-button-exit-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-fullscreen-button) {\n      &[data-fullscreen] .media-fullscreen-button-exit-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-pip-button-enter-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-pip-button) {\n      &:not([data-pip]) .media-pip-button-enter-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-pip-button-exit-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-pip-button) {\n      &[data-pip] .media-pip-button-exit-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-play-button-pause-icon {\n      scale: var(--media-hidden-icon-scale) var(--media-hidden-icon-scale);\n      opacity: 0;\n    }\n\n    @scope (.media-play-button) {\n      &[data-started]:not([data-paused]):not([data-ended]) .media-play-button-pause-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-play-button-play-icon {\n      scale: var(--media-hidden-icon-scale) var(--media-hidden-icon-scale);\n      opacity: 0;\n    }\n\n    @scope (.media-play-button) {\n      &:not([data-ended]):not([data-started]) .media-play-button-play-icon, &:not([data-ended])[data-paused] .media-play-button-play-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-play-button-restart-icon {\n      scale: var(--media-hidden-icon-scale) var(--media-hidden-icon-scale);\n      opacity: 0;\n    }\n\n    @scope (.media-play-button) {\n      &[data-ended] .media-play-button-restart-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-mute-button-high-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-mute-button) {\n      &:not([data-muted]):not([data-volume-level=\"low\"]) .media-mute-button-high-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-mute-button-low-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-mute-button) {\n      &:not([data-muted])[data-volume-level=\"low\"] .media-mute-button-low-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n\n    .media-mute-button-off-icon {\n      opacity: 0;\n    }\n\n    @scope (.media-mute-button) {\n      &[data-muted] .media-mute-button-off-icon {\n        opacity: 1;\n        scale: 1;\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-slider-buffer {\n      pointer-events: none;\n      border-radius: inherit;\n      transition-property: clip-path;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-slider);\n      background-color: currentColor;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-slider-buffer {\n        background-color: color-mix(in oklab, currentcolor 20%, transparent);\n      }\n    }\n\n    @scope (.media-slider) {\n      &:focus-within .media-slider-buffer, &[data-dragging] .media-slider-buffer, &[data-seeking] .media-slider-buffer {\n        transition-duration: 0s;\n      }\n    }\n\n    .media-slider-buffer[data-orientation=\"horizontal\"] {\n      inset-block: calc(var(--media-spacing) * 0);\n      left: calc(var(--media-spacing) * 0);\n      width: 100%;\n      clip-path: inset(0 calc(100% - var(--media-slider-buffer)) 0 0 round var(--media-control-radius));\n    }\n\n    .media-slider-buffer[data-orientation=\"vertical\"] {\n      inset-inline: calc(var(--media-spacing) * 0);\n      bottom: calc(var(--media-spacing) * 0);\n      height: 100%;\n      clip-path: inset(calc(100% - var(--media-slider-buffer)) 0 0 0 round var(--media-control-radius));\n    }\n\n    .media-slider-fill {\n      pointer-events: none;\n      border-radius: inherit;\n      background-color: var(--media-primary);\n      transition-property: clip-path;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-slider);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n    }\n\n    @scope (.media-slider) {\n      &:focus-within .media-slider-fill, &[data-dragging] .media-slider-fill, &[data-seeking] .media-slider-fill {\n        transition-duration: 0s;\n      }\n    }\n\n    .media-slider-fill[data-orientation=\"horizontal\"] {\n      inset-block: calc(var(--media-spacing) * 0);\n      left: calc(var(--media-spacing) * 0);\n      width: 100%;\n      clip-path: inset(0 calc(100% - var(--media-slider-fill)) 0 0 round var(--media-control-radius));\n    }\n\n    @scope (.media-slider) {\n      &[data-dragging] .media-slider-fill[data-orientation=\"horizontal\"] {\n        clip-path: inset(0 calc(100% - var(--media-slider-pointer)) 0 0 round var(--media-control-radius));\n      }\n    }\n\n    .media-slider-fill[data-orientation=\"vertical\"] {\n      inset-inline: calc(var(--media-spacing) * 0);\n      bottom: calc(var(--media-spacing) * 0);\n      height: 100%;\n      clip-path: inset(calc(100% - var(--media-slider-fill)) 0 0 0 round var(--media-control-radius));\n    }\n\n    @scope (.media-slider) {\n      &[data-dragging] .media-slider-fill[data-orientation=\"vertical\"] {\n        clip-path: inset(calc(100% - var(--media-slider-pointer)) 0 0 0 round var(--media-control-radius));\n      }\n    }\n\n    .media-slider-thumb {\n      top: 50%;\n      left: var(--media-slider-fill);\n      z-index: 10;\n      width: calc(var(--media-spacing) * 3);\n      height: calc(var(--media-spacing) * 3);\n      border-radius: var(--media-control-radius);\n      box-shadow: 0 0 #0000,\n        0 0 #0000,\n        0 0 #0000,\n        0 0 #0000,\n        var(--media-shadow-thumb);\n      outline-offset: -4px;\n      transition-property: opacity, height, width, outline-offset, left, top, scale;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-slider);\n      -webkit-user-select: none;\n      user-select: none;\n      background-color: currentColor;\n      outline: 4px solid #0000;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n      translate: -50% -50%;\n    }\n\n    @scope (.media-slider) {\n      &:focus-within .media-slider-thumb {\n        transition-property: opacity, height, width, outline-offset, scale;\n        transition-duration: .15s;\n        transition-timing-function: cubic-bezier(.4, 0, .2, 1);\n      }\n    }\n\n    @scope (.media-slider) {\n      &[data-dragging] .media-slider-thumb {\n        transition-property: opacity, height, width, outline-offset, scale;\n        transition-duration: .15s;\n        transition-timing-function: cubic-bezier(.4, 0, .2, 1);\n        scale: .9;\n      }\n    }\n\n    .media-slider-thumb:after {\n      pointer-events: none;\n      inset: calc(var(--media-spacing) * -1);\n      border-radius: inherit;\n      opacity: 0;\n      transition-property: opacity, scale;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration);\n      content: \"\";\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n      scale: .5;\n      box-shadow: 0 0 #0000, 0 0 #0000, 0 0 #0000, 0 0 #0000, 0 0 0 2px;\n    }\n\n    @media (hover: hover) {\n      .media-slider-thumb:hover {\n        outline-offset: 0px;\n        outline-color: currentColor;\n      }\n\n      @supports (color: color-mix(in lab, red, red)) {\n        .media-slider-thumb:hover {\n          outline-color: color-mix(in oklab, currentcolor 15%, transparent);\n        }\n      }\n    }\n\n    .media-slider-thumb:focus-visible {\n      outline-offset: 0px;\n      outline-color: currentColor;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-slider-thumb:focus-visible {\n        outline-color: color-mix(in oklab, currentcolor 15%, transparent);\n      }\n    }\n\n    .media-slider-thumb:focus-visible:after {\n      content: \"\";\n      opacity: 1;\n      scale: 1;\n    }\n\n    @scope (.media-slider) {\n      &[data-dragging] .media-slider-thumb[data-orientation=\"horizontal\"] {\n        left: var(--media-slider-pointer);\n      }\n    }\n\n    .media-slider-thumb[data-orientation=\"vertical\"] {\n      top: calc(100% - var(--media-slider-fill));\n      left: 50%;\n    }\n\n    @scope (.media-slider) {\n      &[data-dragging] .media-slider-thumb[data-orientation=\"vertical\"] {\n        top: calc(100% - var(--media-slider-pointer));\n      }\n    }\n\n    .media-slider-track {\n      isolation: isolate;\n      -webkit-user-select: none;\n      user-select: none;\n      background-color: currentColor;\n      border-radius: 9999px;\n      width: 100%;\n      position: relative;\n      overflow: hidden;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-slider-track {\n        background-color: color-mix(in oklab, currentcolor 20%, transparent);\n      }\n    }\n\n    .media-slider-track[data-orientation=\"horizontal\"] {\n      height: calc(var(--media-spacing) * 1);\n    }\n\n    .media-slider-track[data-orientation=\"vertical\"] {\n      height: 100%;\n      width: calc(var(--media-spacing) * 1);\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-slider {\n      cursor: pointer;\n      border-radius: 9999px;\n      outline-style: none;\n      flex: 1;\n      justify-content: center;\n      align-items: center;\n      display: flex;\n      position: relative;\n    }\n\n    @media (forced-colors: active) {\n      .media-slider {\n        outline-offset: 2px;\n        outline: 2px solid #0000;\n      }\n    }\n\n    .media-slider[data-disabled] {\n      pointer-events: none;\n    }\n\n    .media-slider[data-orientation=\"horizontal\"] {\n      height: var(--media-slider-height, calc(var(--media-spacing) * 8));\n      min-width: calc(var(--media-spacing) * 18);\n    }\n\n    .media-slider[data-orientation=\"vertical\"] {\n      height: calc(var(--media-spacing) * 18);\n      width: calc(var(--media-spacing) * 8);\n      min-width: calc(var(--media-spacing) * 0);\n    }\n\n    .media-volume-slider-thumb {\n      opacity: 1;\n      scale: 1;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-volume-popover {\n      border-radius: var(--media-control-radius);\n      padding-inline: calc(var(--media-spacing) * 0);\n      padding-block: calc(var(--media-spacing) * 3);\n      --media-popup-side-offset: var(--media-popover-side-offset);\n    }\n\n    .media-volume-popover[data-side=\"right\"] {\n      padding: calc(var(--media-spacing) * 0);\n      padding-inline: calc(var(--media-spacing) * 3);\n      --media-popover-side-offset: 0rem;\n      border-radius: 0;\n      box-shadow: none !important;\n      backdrop-filter: none !important;\n      background-color: #0000 !important;\n    }\n\n    .media-volume-popover[data-side=\"right\"]:after {\n      content: \"\";\n      display: none;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-slider-preview {\n      height: calc(var(--media-spacing) * 1);\n      min-width: var(--media-slider-preview-max-width);\n      --media-slider-preview-max-height: var(--media-slider-preview-max-width);\n      --media-slider-preview-max-width: min(calc(var(--media-spacing) * 32), 100cqi);\n      position: relative;\n    }\n\n    .media-slider-preview:before {\n      pointer-events: none;\n      z-index: 1;\n      width: calc(var(--media-spacing) * 1);\n      height: calc(var(--media-spacing) * 1);\n      border-radius: var(--media-control-radius);\n      opacity: 0;\n      transition-property: opacity, scale;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-slow);\n      content: \"\";\n      background-color: currentColor;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n      top: 50%;\n      left: 50%;\n      translate: -50% -50%;\n      scale: .5;\n    }\n\n    .media-slider-preview[data-pointing]:not([data-dragging]):before {\n      content: \"\";\n      opacity: 1;\n      scale: 1;\n    }\n\n    @container media-root (width >= 30rem) {\n      .media-slider-preview {\n        --media-slider-preview-max-width: min(calc(var(--media-spacing) * 40), 100cqi);\n      }\n    }\n\n    @container media-root (width >= 42rem) {\n      .media-slider-preview {\n        --media-slider-preview-max-width: min(calc(var(--media-spacing) * 48), 100cqi);\n      }\n    }\n\n    .media-slider-preview-content {\n      max-width: var(--media-slider-preview-max-width);\n      transform-origin: bottom;\n      translate: -50% var(--media-hidden-preview-offset);\n      scale: var(--media-hidden-preview-scale) var(--media-hidden-preview-scale);\n      opacity: 0;\n      filter: blur(var(--media-hidden-blur));\n      transition-property: filter, opacity, scale;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n    }\n\n    :where(.media-slider):has(:focus-visible) .media-slider-preview-content, :where(.media-slider-preview)[data-pointing] .media-slider-preview-content {\n      opacity: 1;\n      filter: none;\n      scale: 1;\n    }\n\n    .media-slider-thumbnail {\n      pointer-events: none;\n      bottom: calc(100% + var(--media-slider-preview-offset));\n      max-height: var(--media-slider-preview-max-height);\n      border-radius: var(--media-popup-radius);\n      background-color: var(--media-backdrop);\n      left: 50%;\n      overflow: hidden;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-slider-thumbnail {\n        background-color: color-mix(in oklab, var(--media-backdrop) 90%, transparent);\n      }\n    }\n\n    .media-slider-thumbnail:after {\n      pointer-events: none;\n      inset: calc(var(--media-spacing) * 0);\n      border-radius: inherit;\n      content: \"\";\n      background-image: var(--media-thumbnail-gradient);\n      position: absolute;\n    }\n\n    .media-slider-thumbnail[data-loading] {\n      aspect-ratio: 16 / 9;\n      width: var(--media-slider-preview-max-width);\n    }\n\n    .media-slider-thumbnail-image {\n      transition-property: opacity;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      display: block;\n    }\n\n    @scope (.media-slider-thumbnail) {\n      &[data-loading] .media-slider-thumbnail-image {\n        opacity: 0;\n      }\n    }\n\n    .media-slider-thumbnail-spinner-icon {\n      z-index: 10;\n      width: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      height: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      opacity: 0;\n      filter: drop-shadow(0 1px 0 var(--media-shadow-current-color));\n      transition-property: opacity;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n      top: 50%;\n      left: 50%;\n      translate: -50% -50%;\n    }\n\n    @scope (.media-slider-thumbnail) {\n      &:not([data-loading]) .media-slider-thumbnail-spinner-icon {\n        --media-spinner-animation: none;\n      }\n    }\n\n    @scope (.media-slider-thumbnail) {\n      &[data-loading] .media-slider-thumbnail-spinner-icon {\n        opacity: 1;\n      }\n    }\n\n    .media-time-slider-chapter {\n      inset: calc(var(--media-spacing) * 0);\n      min-height: calc(var(--media-spacing) * 0);\n      min-width: calc(var(--media-spacing) * 0);\n      --media-chapter-inset-end: .5;\n      --media-chapter-inset-start: .5;\n      justify-content: center;\n      align-items: center;\n      display: flex;\n      position: absolute;\n    }\n\n    .media-time-slider-chapter:first-child {\n      --media-chapter-inset-start: 0;\n    }\n\n    .media-time-slider-chapter:last-child {\n      --media-chapter-inset-end: 0;\n    }\n\n    .media-time-slider-chapter[data-orientation=\"horizontal\"] {\n      clip-path: inset(0 calc(100% - var(--media-slider-chapter-end)) 0 var(--media-slider-chapter-start));\n    }\n\n    .media-time-slider-chapter[data-orientation=\"vertical\"] {\n      clip-path: inset(calc(100% - var(--media-slider-chapter-end)) 0 var(--media-slider-chapter-start) 0);\n    }\n\n    .media-time-slider-chapter-title {\n      max-width: var(--media-slider-preview-max-width);\n      min-width: calc(var(--media-spacing) * 0);\n      text-overflow: ellipsis;\n      white-space: nowrap;\n      padding-inline: calc(var(--media-spacing) * 6);\n      overflow: hidden;\n    }\n\n    .media-time-slider-chapter-title:empty {\n      display: none;\n    }\n\n    .media-time-slider-chapter-track {\n      transition-property: height, width;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-slow);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    }\n\n    .media-time-slider-chapter-track[data-orientation=\"horizontal\"] {\n      clip-path: inset(0 calc(100% - var(--media-slider-chapter-end) + var(--media-spacing) * var(--media-chapter-inset-end)) 0\n          calc(var(--media-slider-chapter-start) + var(--media-spacing) * var(--media-chapter-inset-start)) round\n          var(--media-control-radius));\n    }\n\n    @scope (.media-time-slider-chapter) {\n      &[data-highlighted] .media-time-slider-chapter-track[data-orientation=\"horizontal\"] {\n        height: calc(var(--media-spacing) * 1.75);\n      }\n    }\n\n    .media-time-slider-chapter-track[data-orientation=\"vertical\"] {\n      clip-path: inset(calc(100% - var(--media-slider-chapter-end) + var(--media-spacing) * var(--media-chapter-inset-end)) 0\n          calc(var(--media-slider-chapter-start) + var(--media-spacing) * var(--media-chapter-inset-start)) 0 round\n          var(--media-control-radius));\n    }\n\n    @scope (.media-time-slider-chapter) {\n      &[data-highlighted] .media-time-slider-chapter-track[data-orientation=\"vertical\"] {\n        width: calc(var(--media-spacing) * 1.75);\n      }\n    }\n\n    .media-time-slider-chapters {\n      width: 100%;\n      height: 100%;\n      min-height: calc(var(--media-spacing) * 0);\n      min-width: calc(var(--media-spacing) * 0);\n      border-radius: inherit;\n      flex: 1;\n      align-items: center;\n      display: flex;\n      position: relative;\n    }\n\n    .media-time-slider-preview-content {\n      bottom: calc(100% + var(--media-slider-preview-label-offset));\n      font-variant-numeric: tabular-nums;\n      flex-direction: column;\n      align-items: center;\n      display: flex;\n      left: 50%;\n    }\n\n    .media-time-slider-thumb {\n      opacity: 0;\n      scale: .8;\n    }\n\n    .media-time-slider-thumb:focus-visible, .media-time-slider-thumb[data-interactive] {\n      opacity: 1;\n    }\n\n    @media (pointer: fine) {\n      @media (hover: hover) {\n        @scope (.media-slider) {\n          &:hover .media-time-slider-thumb {\n            opacity: 1;\n            scale: 1;\n          }\n        }\n      }\n    }\n\n    .media-time-slider-value {\n      font-variant-numeric: tabular-nums;\n    }\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-slider-preview-content {\n    max-width: var(--media-slider-preview-max-width);\n    transform-origin: bottom;\n    translate: -50% var(--media-hidden-preview-offset);\n    scale: var(--media-hidden-preview-scale) var(--media-hidden-preview-scale);\n    opacity: 0;\n    filter: blur(var(--media-hidden-blur));\n    transition-property: filter, opacity, scale;\n    transition-duration: .15s;\n    transition-duration: var(--media-duration);\n    transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    position: absolute;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) :where(.media-slider):has(:focus-visible) .media-slider-preview-content, :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) :where(.media-slider-preview)[data-pointing] .media-slider-preview-content {\n    opacity: 1;\n    filter: none;\n    scale: 1;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-slider-thumbnail {\n    pointer-events: none;\n    bottom: calc(100% + var(--media-slider-preview-offset));\n    max-height: var(--media-slider-preview-max-height);\n    border-radius: var(--media-popup-radius);\n    background-color: var(--media-backdrop);\n    left: 50%;\n    overflow: hidden;\n  }\n\n  @supports (color: color-mix(in lab, red, red)) {\n    :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-slider-thumbnail {\n      background-color: color-mix(in oklab, var(--media-backdrop) 90%, transparent);\n    }\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-slider-thumbnail:after {\n    pointer-events: none;\n    inset: calc(var(--media-spacing) * 0);\n    border-radius: inherit;\n    content: \"\";\n    background-image: var(--media-thumbnail-gradient);\n    position: absolute;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-slider-thumbnail[data-loading] {\n    aspect-ratio: 16 / 9;\n    width: var(--media-slider-preview-max-width);\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-slider-thumbnail-image {\n    transition-property: opacity;\n    transition-duration: .15s;\n    transition-duration: var(--media-duration);\n    transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    display: block;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) :where(.media-slider-thumbnail)[data-loading] .media-slider-thumbnail-image {\n    opacity: 0;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) .media-slider-thumbnail-spinner-icon {\n    z-index: 10;\n    width: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n    height: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n    opacity: 0;\n    filter: drop-shadow(0 1px 0 var(--media-shadow-current-color));\n    transition-property: opacity;\n    transition-duration: .15s;\n    transition-duration: var(--media-duration);\n    transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    position: absolute;\n    top: 50%;\n    left: 50%;\n    translate: -50% -50%;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) :where(.media-slider-thumbnail):not([data-loading]) .media-slider-thumbnail-spinner-icon {\n    --media-spinner-animation: none;\n  }\n\n  :where(.media-skin[data-theme=\"default\"][data-preset=\"video\"]) :where(.media-slider-thumbnail)[data-loading] .media-slider-thumbnail-spinner-icon {\n    opacity: 1;\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    \n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-menu-back-chevron {\n      width: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 7 / 9);\n      height: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 7 / 9);\n      color: var(--media-muted-foreground);\n      filter: drop-shadow(0 1px 0 var(--media-shadow-current-color));\n      flex-shrink: 0;\n      rotate: 180deg;\n    }\n\n    @scope (.media-menu-back-item) {\n      &:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) .media-menu-back-chevron {\n        color: inherit;\n      }\n    }\n\n    @media (hover: hover) {\n      @scope (.media-menu-back-item) {\n        &:hover:where(:not([aria-disabled=\"true\"])) .media-menu-back-chevron {\n          color: inherit;\n        }\n      }\n    }\n\n    .media-menu-back-chevron:dir(rtl) {\n      rotate: 0deg;\n      scale: 1;\n    }\n\n    .media-menu-forward-chevron {\n      width: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 7 / 9);\n      height: calc(var(--media-icon-size, calc(var(--media-spacing) * 4.5)) * 7 / 9);\n      color: var(--media-muted-foreground);\n      filter: drop-shadow(0 1px 0 var(--media-shadow-current-color));\n      flex-shrink: 0;\n    }\n\n    @scope (.media-menu-trigger-item) {\n      &:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) .media-menu-forward-chevron {\n        color: inherit;\n      }\n    }\n\n    @media (hover: hover) {\n      @scope (.media-menu-trigger-item) {\n        &:hover:where(:not([aria-disabled=\"true\"])) .media-menu-forward-chevron {\n          color: inherit;\n        }\n      }\n    }\n\n    .media-menu-forward-chevron:dir(rtl) {\n      scale: -1 1;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-menu-item-indicator {\n      opacity: 0;\n      flex-shrink: 0;\n      margin-inline-start: auto;\n      margin-inline-end: calc(var(--media-spacing) * -1);\n    }\n\n    @scope (.media-menu-radio-item) {\n      &[aria-checked=\"true\"] .media-menu-item-indicator {\n        opacity: 1;\n      }\n    }\n\n    .media-menu-radio-item {\n      cursor: pointer;\n      justify-content: space-between;\n      align-items: center;\n      gap: calc(var(--media-spacing) * 1.5);\n      border-radius: var(--media-menu-item-radius);\n      padding-inline: calc(var(--media-spacing) * 2);\n      padding-block: calc(var(--media-spacing) * 1.5);\n      text-align: start;\n      white-space: nowrap;\n      color: inherit;\n      font-variant-numeric: tabular-nums;\n      outline-offset: -2px;\n      transition-property: background-color, color;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-fast);\n      -webkit-user-select: none;\n      user-select: none;\n      text-shadow: 0 1px 0 var(--media-shadow-current-color);\n      outline: 2px solid #0000;\n      transition-timing-function: cubic-bezier(.4, 0, .2, 1);\n      display: flex;\n      position: relative;\n    }\n\n    .media-menu-radio-item:focus-visible {\n      outline-offset: 2px;\n      outline-color: var(--media-ring);\n    }\n\n    .media-menu-radio-item[aria-disabled=\"true\"] {\n      pointer-events: none;\n      cursor: not-allowed;\n      opacity: .5;\n    }\n\n    .media-menu-radio-item[data-availability=\"unavailable\"], .media-menu-radio-item[data-availability=\"unsupported\"] {\n      display: none;\n    }\n\n    .media-menu-radio-item:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) {\n      background-color: var(--media-accent);\n      color: var(--media-accent-foreground);\n    }\n\n    @media (hover: hover) {\n      .media-menu-radio-item:hover:where(:not([aria-disabled=\"true\"])) {\n        background-color: var(--media-accent);\n        color: var(--media-accent-foreground);\n      }\n    }\n\n    @supports (top: anchor(top)) {\n      .media-menu-radio-item {\n        transition-duration: var(--media-duration-instant);\n      }\n\n      .media-menu-radio-item[data-highlighted] {\n        anchor-name: --media-menu-item-highlight-anchor;\n      }\n\n      .media-menu-radio-item:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) {\n        transition-duration: var(--media-duration-slow);\n        background-color: #0000;\n      }\n\n      @media (hover: hover) {\n        .media-menu-radio-item:hover:where(:not([aria-disabled=\"true\"])) {\n          transition-duration: var(--media-duration-slow);\n          background-color: #0000;\n        }\n      }\n    }\n\n    .media-menu-radio-item-icon {\n      width: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      height: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      color: var(--media-muted-foreground);\n      filter: drop-shadow(0 1px 0 var(--media-shadow-current-color));\n      flex-shrink: 0;\n    }\n\n    @scope (.media-menu-radio-item) {\n      &:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) .media-menu-radio-item-icon {\n        color: inherit;\n      }\n    }\n\n    @media (hover: hover) {\n      @scope (.media-menu-radio-item) {\n        &:hover:where(:not([aria-disabled=\"true\"])) .media-menu-radio-item-icon {\n          color: inherit;\n        }\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-menu-back-item {\n      margin-bottom: calc(var(--media-spacing) * .5);\n      cursor: pointer;\n      align-items: center;\n      gap: calc(var(--media-spacing) * 1.5);\n      border-radius: var(--media-menu-item-radius);\n      width: 100%;\n      padding-inline: calc(var(--media-spacing) * 2);\n      padding-block: calc(var(--media-spacing) * 1.5);\n      text-align: start;\n      white-space: nowrap;\n      outline-offset: -2px;\n      transition-property: background-color, color;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-fast);\n      -webkit-user-select: none;\n      user-select: none;\n      text-shadow: 0 1px 0 var(--media-shadow-current-color);\n      outline: 2px solid #0000;\n      transition-timing-function: cubic-bezier(.4, 0, .2, 1);\n      display: flex;\n      position: relative;\n    }\n\n    .media-menu-back-item:focus-visible {\n      outline-offset: 2px;\n      outline-color: var(--media-ring);\n    }\n\n    .media-menu-back-item:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) {\n      background-color: var(--media-accent);\n      color: var(--media-accent-foreground);\n    }\n\n    @media (hover: hover) {\n      .media-menu-back-item:hover:where(:not([aria-disabled=\"true\"])) {\n        background-color: var(--media-accent);\n        color: var(--media-accent-foreground);\n      }\n    }\n\n    @supports (top: anchor(top)) {\n      .media-menu-back-item {\n        transition-duration: var(--media-duration-instant);\n      }\n\n      .media-menu-back-item:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) {\n        transition-duration: var(--media-duration-slow);\n      }\n\n      @media (hover: hover) {\n        .media-menu-back-item:hover:where(:not([aria-disabled=\"true\"])) {\n          transition-duration: var(--media-duration-slow);\n        }\n      }\n    }\n\n    .media-menu-content {\n      max-height: inherit;\n      overscroll-behavior: none;\n      transition-property: translate, filter;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-menu);\n      anchor-scope: --media-menu-item-highlight-anchor;\n      outline-style: none;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n      overflow: auto;\n    }\n\n    @media (forced-colors: active) {\n      .media-menu-content {\n        outline-offset: 2px;\n        outline: 2px solid #0000;\n      }\n    }\n\n    .media-menu-content:not([data-submenu]) {\n      inset-inline: calc(var(--media-spacing) * 1);\n      top: calc(var(--media-spacing) * 1);\n      gap: calc(var(--media-spacing) * .5);\n      flex-direction: column;\n      display: flex;\n    }\n\n    .media-menu-content[data-submenu] {\n      inset-inline: calc(var(--media-spacing) * 0);\n      top: calc(var(--media-spacing) * 0);\n      z-index: 10;\n      max-height: inherit;\n      padding: calc(var(--media-spacing) * 1);\n    }\n\n    .media-menu-content:not([data-submenu])[data-child-open] {\n      filter: blur(var(--media-hidden-blur));\n      translate: -100%;\n    }\n\n    .media-menu-content:not([data-submenu])[data-child-open]:before {\n      content: \"\";\n      display: none;\n    }\n\n    .media-menu-content[data-submenu]:is([data-starting-style], [data-ending-style]) {\n      pointer-events: none;\n      filter: blur(var(--media-hidden-blur));\n      overflow: hidden;\n      translate: 100%;\n    }\n\n    @supports (top: anchor(top)) {\n      .media-menu-content:before {\n        content: \"\";\n        position-anchor: --media-menu-item-highlight-anchor;\n        inset: anchor(inside);\n        overflow-anchor: none;\n        pointer-events: none;\n        border-radius: var(--media-menu-item-radius);\n        background-color: var(--media-accent);\n        transition: inset var(--media-duration-fast) ease-in-out;\n        position: absolute;\n      }\n\n      .media-menu-content:has([data-highlighted=\"\"]):before {\n        content: \"\";\n        transition-duration: 0s;\n      }\n    }\n\n    .media-menu-content:not([data-submenu])[data-child-open]:dir(rtl) {\n      translate: 100%;\n    }\n\n    .media-menu-content[data-submenu]:is([data-starting-style], [data-ending-style]):dir(rtl) {\n      translate: -100%;\n    }\n\n    .media-menu-hint {\n      min-width: calc(var(--media-spacing) * 0);\n      align-items: center;\n      gap: calc(var(--media-spacing) * 1);\n      color: currentColor;\n      margin-inline-start: auto;\n      padding-inline-start: calc(var(--media-spacing) * 2);\n      display: inline-flex;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-menu-hint {\n        color: color-mix(in oklab, currentcolor 65%, transparent);\n      }\n    }\n\n    .media-menu-hint-label {\n      max-width: calc(var(--media-spacing) * 24);\n      text-overflow: ellipsis;\n      white-space: nowrap;\n      overflow: hidden;\n    }\n\n    .media-menu-radio-group {\n      max-height: inherit;\n      gap: calc(var(--media-spacing) * .5);\n      anchor-scope: --media-menu-item-highlight-anchor;\n      flex-direction: column;\n      display: flex;\n    }\n\n    @supports (top: anchor(top)) {\n      .media-menu-radio-group:before {\n        content: \"\";\n        position-anchor: --media-menu-item-highlight-anchor;\n        inset: anchor(inside);\n        overflow-anchor: none;\n        pointer-events: none;\n        border-radius: var(--media-menu-item-radius);\n        background-color: var(--media-accent);\n        transition: inset var(--media-duration-fast) ease-in-out;\n        position: absolute;\n      }\n\n      .media-menu-radio-group:has([data-highlighted=\"\"]):before {\n        content: \"\";\n        transition-duration: 0s;\n      }\n    }\n\n    .media-menu-separator {\n      margin-block: calc(var(--media-spacing) * 1);\n      border-bottom-style: solid;\n      border-bottom-width: 1px;\n      border-color: var(--media-border);\n      box-shadow: 0 0 #0000,\n        0 0 #0000,\n        0 0 #0000,\n        0 0 #0000,\n        var(--media-shadow-separator);\n      display: block;\n    }\n\n    @media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {\n      .media-menu-separator {\n        border-color: var(--media-foreground);\n      }\n\n      @supports (color: color-mix(in lab, red, red)) {\n        .media-menu-separator {\n          border-color: color-mix(in oklab, var(--media-foreground) 25%, transparent);\n        }\n      }\n    }\n\n    .media-menu-trigger-item {\n      cursor: pointer;\n      justify-content: space-between;\n      align-items: center;\n      gap: calc(var(--media-spacing) * 1.5);\n      border-radius: var(--media-menu-item-radius);\n      padding-inline: calc(var(--media-spacing) * 2);\n      padding-block: calc(var(--media-spacing) * 1.5);\n      text-align: start;\n      white-space: nowrap;\n      color: inherit;\n      font-variant-numeric: tabular-nums;\n      outline-offset: -2px;\n      transition-property: background-color, color;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-fast);\n      -webkit-user-select: none;\n      user-select: none;\n      text-shadow: 0 1px 0 var(--media-shadow-current-color);\n      outline: 2px solid #0000;\n      transition-timing-function: cubic-bezier(.4, 0, .2, 1);\n      display: flex;\n      position: relative;\n    }\n\n    .media-menu-trigger-item:focus-visible {\n      outline-offset: 2px;\n      outline-color: var(--media-ring);\n    }\n\n    .media-menu-trigger-item[aria-disabled=\"true\"] {\n      pointer-events: none;\n      cursor: not-allowed;\n      opacity: .5;\n    }\n\n    .media-menu-trigger-item[data-availability=\"unavailable\"], .media-menu-trigger-item[data-availability=\"unsupported\"] {\n      display: none;\n    }\n\n    .media-menu-trigger-item:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) {\n      background-color: var(--media-accent);\n      color: var(--media-accent-foreground);\n    }\n\n    @media (hover: hover) {\n      .media-menu-trigger-item:hover:where(:not([aria-disabled=\"true\"])) {\n        background-color: var(--media-accent);\n        color: var(--media-accent-foreground);\n      }\n    }\n\n    @supports (top: anchor(top)) {\n      .media-menu-trigger-item {\n        transition-duration: var(--media-duration-instant);\n      }\n\n      .media-menu-trigger-item[data-highlighted] {\n        anchor-name: --media-menu-item-highlight-anchor;\n      }\n\n      .media-menu-trigger-item:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) {\n        transition-duration: var(--media-duration-slow);\n        background-color: #0000;\n      }\n\n      @media (hover: hover) {\n        .media-menu-trigger-item:hover:where(:not([aria-disabled=\"true\"])) {\n          transition-duration: var(--media-duration-slow);\n          background-color: #0000;\n        }\n      }\n    }\n\n    .media-menu-trigger-item-icon {\n      width: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      height: var(--media-icon-size, calc(var(--media-spacing) * 4.5));\n      color: var(--media-muted-foreground);\n      filter: drop-shadow(0 1px 0 var(--media-shadow-current-color));\n      flex-shrink: 0;\n    }\n\n    @scope (.media-menu-trigger-item) {\n      &:where(:focus-visible, [aria-expanded=\"true\"], [data-highlighted]):where(:not([aria-disabled=\"true\"])) .media-menu-trigger-item-icon {\n        color: inherit;\n      }\n    }\n\n    @media (hover: hover) {\n      @scope (.media-menu-trigger-item) {\n        &:hover:where(:not([aria-disabled=\"true\"])) .media-menu-trigger-item-icon {\n          color: inherit;\n        }\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-menu-badge {\n      border-radius: var(--media-control-radius);\n      background-color: var(--media-accent);\n      padding-inline: calc(var(--media-spacing) * 1.5);\n      font-size: .7em;\n      font-weight: 600;\n    }\n\n    .media-menu-tier {\n      color: currentColor;\n      padding-inline-start: calc(var(--media-spacing) * .5);\n      padding-top: 1px;\n      font-size: .7em;\n      font-weight: 600;\n      line-height: 1;\n    }\n\n    @supports (color: color-mix(in lab, red, red)) {\n      .media-menu-tier {\n        color: color-mix(in oklab, currentcolor 70%, transparent);\n      }\n    }\n\n    @scope (.media-menu-trigger-item) {\n      \n    }\n\n    @media (hover: hover) {\n      @scope (.media-menu-trigger-item) {\n        \n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-menu-popup {\n      margin: calc(var(--media-spacing) * 0);\n      height: var(--media-menu-height);\n      max-height: min(var(--media-menu-available-height, calc(var(--media-spacing) * 56)),\n        calc(var(--media-spacing) * 56));\n      width: var(--media-menu-width);\n      max-width: var(--media-menu-available-width);\n      min-width: calc(var(--media-spacing) * 44);\n      overscroll-behavior: none;\n      border-radius: var(--media-popup-radius);\n      padding: calc(var(--media-spacing) * 1);\n      transition-property: opacity, filter, transform, scale;\n      transition-duration: var(--media-duration-fast);\n      --media-popup-side-offset: var(--media-popover-side-offset);\n      border-style: solid;\n      border-width: 0;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      overflow: hidden !important;\n    }\n\n    .media-menu-popup:is([data-starting-style], [data-ending-style]) {\n      transition-property: opacity, filter, transform, scale;\n      transition-duration: var(--media-duration-fast);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    }\n\n    .media-menu-resizable-popup {\n      transition-property: opacity, filter, transform, scale, width, height;\n      transition-duration: var(--media-duration-fast), var(--media-duration-fast), var(--media-duration-fast), var(--media-duration-fast),\n        var(--media-duration-menu), var(--media-duration-menu);\n    }\n\n    .media-settings-menu-trigger-icon {\n      transition-property: transform, translate, scale, rotate;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration);\n      transition-timing-function: cubic-bezier(.4, 0, .2, 1);\n    }\n\n    @scope (.media-settings-menu-trigger) {\n      &[aria-expanded=\"true\"] .media-settings-menu-trigger-icon {\n        rotate: 90deg;\n      }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n      .media-settings-menu-trigger-icon {\n        transition-property: none !important;\n      }\n    }\n\n    .media-settings-menu-trigger-label {\n      clip-path: inset(50%);\n      white-space: nowrap;\n      border-width: 0;\n      width: 1px;\n      height: 1px;\n      margin: -1px;\n      padding: 0;\n      position: absolute;\n      overflow: hidden;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    \n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    \n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .video-controls-backdrop {\n      pointer-events: none;\n      inset: calc(var(--media-spacing) * 0);\n      z-index: 10;\n      border-radius: inherit;\n      background-image: var(--media-controls-gradient);\n      transition-property: opacity;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-controls);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      position: absolute;\n    }\n\n    .video-controls-backdrop:not([data-visible]) {\n      opacity: 0;\n    }\n\n    @container media-root (width < 32rem) {\n      .video-controls-captions-button {\n        display: none;\n      }\n    }\n\n    .video-controls-content {\n      padding: calc(var(--media-spacing) * 1);\n      color: var(--media-controls-foreground);\n      transition-property: filter, opacity, scale, translate;\n      transition-duration: .15s;\n      transition-duration: calc(var(--media-duration-controls) / 2);\n      text-shadow: 0 1px 0 var(--media-shadow-current-color);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      display: contents;\n    }\n\n    @container media-root (width >= 32rem) {\n      .video-controls-content {\n        inset-inline: calc(var(--media-spacing) * 2);\n        bottom: calc(var(--media-spacing) * 2);\n        z-index: 30;\n        border-radius: var(--media-controls-radius);\n        background-color: var(--media-popover);\n        color: var(--media-popover-foreground);\n        box-shadow: 0 0 0 1px var(--media-surface-border, var(--media-border)),\n          var(--media-shadow-surface);\n        backdrop-filter: var(--media-backdrop-filter-surface);\n        align-items: center;\n        display: flex;\n        position: absolute;\n      }\n\n      .video-controls-content:not([data-visible]) {\n        pointer-events: none;\n        translate: 0 var(--media-hidden-offset);\n        scale: var(--media-hidden-scale) var(--media-hidden-scale);\n        opacity: 0;\n        transition-duration: var(--media-duration-controls);\n      }\n\n      .video-controls-content:after {\n        content: \"\";\n        z-index: 10;\n        pointer-events: none;\n        border-radius: inherit;\n        box-shadow: var(--media-shadow-surface-inset);\n        position: absolute;\n        inset: 0;\n      }\n\n      @media (pointer: fine) {\n        .video-controls-content:not([data-visible]) {\n          filter: blur(var(--media-hidden-blur));\n        }\n      }\n    }\n\n    @container media-root (width >= 42rem) {\n      .video-controls-content {\n        inset-inline: calc(var(--media-spacing) * 3);\n        bottom: calc(var(--media-spacing) * 3);\n      }\n    }\n\n    .video-controls-primary {\n      inset-inline: calc(var(--media-spacing) * 2);\n      bottom: calc(var(--media-spacing) * 2);\n      z-index: 30;\n      transform-origin: bottom;\n      border-radius: var(--media-controls-radius);\n      padding: calc(var(--media-spacing) * .5);\n      transition-property: filter, opacity, scale, translate;\n      transition-duration: .15s;\n      transition-duration: calc(var(--media-duration-controls) / 2);\n      align-items: center;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      display: flex;\n      position: absolute;\n    }\n\n    @container media-root (width >= 32rem) {\n      .video-controls-primary {\n        display: contents;\n      }\n    }\n\n    @container media-root (width < 32rem) {\n      .video-controls-primary {\n        background-color: var(--media-popover);\n        color: var(--media-popover-foreground);\n        box-shadow: 0 0 0 1px var(--media-surface-border, var(--media-border)),\n          var(--media-shadow-surface);\n        backdrop-filter: var(--media-backdrop-filter-surface);\n      }\n\n      @scope (.video-controls-content) {\n        &:not([data-visible]) .video-controls-primary {\n          pointer-events: none;\n          translate: 0 var(--media-hidden-offset);\n          scale: var(--media-hidden-scale) var(--media-hidden-scale);\n          opacity: 0;\n          transition-duration: var(--media-duration-controls);\n        }\n      }\n\n      .video-controls-primary:after {\n        content: \"\";\n        z-index: 10;\n        pointer-events: none;\n        border-radius: inherit;\n        box-shadow: var(--media-shadow-surface-inset);\n        position: absolute;\n        inset: 0;\n      }\n\n      @media (pointer: fine) {\n        @scope (.video-controls-content) {\n          &:not([data-visible]) .video-controls-primary {\n            filter: blur(var(--media-hidden-blur));\n          }\n        }\n      }\n    }\n\n    .video-controls-secondary {\n      top: calc(var(--media-spacing) * 2);\n      right: calc(var(--media-spacing) * 2);\n      z-index: 30;\n      transform-origin: top;\n      border-radius: var(--media-controls-radius);\n      padding: calc(var(--media-spacing) * .5);\n      transition-property: filter, opacity, scale, translate;\n      transition-duration: .15s;\n      transition-duration: calc(var(--media-duration-controls) / 2);\n      align-items: center;\n      gap: 1px;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n      display: flex;\n      position: absolute;\n    }\n\n    @container media-root (width >= 32rem) {\n      .video-controls-secondary {\n        padding: calc(var(--media-spacing) * 0);\n        position: static;\n      }\n    }\n\n    @container media-root (width < 32rem) {\n      .video-controls-secondary {\n        background-color: var(--media-popover);\n        color: var(--media-popover-foreground);\n        box-shadow: 0 0 0 1px var(--media-surface-border, var(--media-border)),\n          var(--media-shadow-surface);\n        backdrop-filter: var(--media-backdrop-filter-surface);\n      }\n\n      @scope (.video-controls-content) {\n        &:not([data-visible]) .video-controls-secondary {\n          pointer-events: none;\n          translate: 0 calc(var(--media-hidden-offset) * -1);\n          scale: var(--media-hidden-scale) var(--media-hidden-scale);\n          opacity: 0;\n          transition-duration: var(--media-duration-controls);\n        }\n      }\n\n      .video-controls-secondary:after {\n        content: \"\";\n        z-index: 10;\n        pointer-events: none;\n        border-radius: inherit;\n        box-shadow: var(--media-shadow-surface-inset);\n        position: absolute;\n        inset: 0;\n      }\n\n      @media (pointer: fine) {\n        @scope (.video-controls-content) {\n          &:not([data-visible]) .video-controls-secondary {\n            filter: blur(var(--media-hidden-blur));\n          }\n        }\n      }\n    }\n\n    @container media-root (width >= 32rem) {\n      .video-controls-settings-button {\n        margin-inline-start: 1px;\n      }\n    }\n\n    .video-controls-volume-button {\n      margin-inline-start: 1px;\n    }\n\n    .video-time-slider-group {\n      align-items: center;\n      gap: calc(var(--media-spacing) * 2.5);\n      padding-inline: calc(var(--media-spacing) * 2);\n      flex: 1;\n      display: flex;\n      container: media-time / inline-size;\n    }\n\n    @container media-root (width >= 32rem) {\n      .video-time-slider-group {\n        padding-inline: calc(var(--media-spacing) * 3);\n      }\n    }\n\n    @container media-time (width < 16rem) {\n      .video-time-value {\n        display: none;\n      }\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    .media-time-toggle {\n      cursor: pointer;\n      font-variant-numeric: tabular-nums;\n      outline-offset: -2px;\n      transition-property: outline-color, outline-offset;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-fast);\n      border-radius: .25rem;\n      outline: 2px solid #0000;\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    }\n\n    .media-time-toggle:focus-visible {\n      outline-offset: 2px;\n      outline-color: var(--media-ring);\n    }\n\n    .media-time-toggle[aria-disabled=\"true\"] {\n      cursor: not-allowed;\n      opacity: .5;\n    }\n\n    .media-time-value {\n      font-variant-numeric: tabular-nums;\n      transition-property: opacity;\n      transition-duration: .15s;\n      transition-duration: var(--media-duration-slow);\n      transition-timing-function: cubic-bezier(0, 0, .2, 1);\n    }\n\n    .media-time-value[data-unavailable] {\n      opacity: .5;\n    }\n  }\n\n  @scope (.media-skin[data-theme=\"default\"][data-preset=\"video\"]) {\n    @media (pointer: fine) {\n      .video-skin:not([data-controls-visible]), :scope.video-skin:not([data-controls-visible]) {\n        cursor: none;\n      }\n    }\n  }\n}\n\n@layer utilities;\n\n@layer base.theme {\n  .media-skin {\n    --media-background: oklch(0% 0 0);\n    --media-foreground: oklch(100% 0 0);\n    --media-controls: oklch(0% 0 0 / .35);\n    --media-controls-foreground: var(--media-foreground);\n    --media-popover: oklch(100% 0 0 / .1);\n    --media-popover-foreground: var(--media-foreground);\n    --media-primary: var(--media-accent-color, var(--media-default-accent-color));\n    --media-primary-foreground: var(--media-accent-text-color, contrast-color(var(--media-accent-color, var(--media-default-accent-color))));\n    --media-accent: var(--media-accent-color, color-mix(in oklab, var(--media-default-accent-color) 10%, transparent));\n    --media-accent-foreground: var(--media-accent-text-color, contrast-color(var(--media-accent-color, var(--media-internal-accent-text-fallback, oklch(0% 0 0)))));\n    --media-muted: oklch(100% 0 0 / .15);\n    --media-muted-foreground: oklch(100% 0 0 / .65);\n    --media-border: oklch(0% 0 0 / .1);\n    --media-ring: oklch(100% 0 0);\n    --media-backdrop: oklch(0% 0 0);\n    --media-live-color: oklch(65% .22 27);\n    --media-shadow-surface: 0 1px 3px 0 oklch(0% 0 0 / .15), 0 1px 2px -1px oklch(0% 0 0 / .15);\n    --media-shadow-surface-inset: inset 0 1px 0 0 #ffffff1a, inset 0 0 0 1px #ffffff0d;\n    --media-shadow-thumb: 0 0 0 1px #0000001a, 0 1px 3px 0 #00000059, 0 1px 2px -1px #00000059;\n    --media-shadow-tooltip: 0 0 0 1px var(--media-border), var(--media-shadow-surface);\n    --media-shadow-separator: 0 1px 0 0 oklch(100% 0 0 / .075);\n    --media-shadow-current-color: oklch(from currentColor 0 0 0 / clamp(0, calc((l - .5) * .5), .15));\n    --media-shadow-subtle-current-color: oklch(from var(--media-shadow-current-color) l c h / calc(alpha * .4));\n    --media-text-shadow-dialog: 0 1px 0 #00000040;\n    --media-backdrop-filter-surface: blur(16px) saturate(150%);\n    --media-backdrop-filter-indicator: blur(8px);\n    --media-backdrop-filter-dialog: blur(16px) saturate(150%);\n    --media-control-corner-shape: round;\n    --media-control-radius: 99px;\n    --media-control-size: calc(var(--media-spacing) * 9);\n    --media-controls-radius: var(--media-control-radius);\n    --media-default-accent-color: oklch(100% 0 0);\n    --media-duration-instant: 50ms;\n    --media-duration-fast: .1s;\n    --media-duration: .15s;\n    --media-duration-slow: .2s;\n    --media-duration-slower: .25s;\n    --media-duration-controls: .1s;\n    --media-duration-dialog: .35s;\n    --media-duration-indicator: var(--media-duration-slower);\n    --media-duration-menu: .25s;\n    --media-duration-slider: var(--media-duration-fast);\n    --media-delay-dialog: .1s;\n    --media-hidden-scale: .95;\n    --media-hidden-blur: 8px;\n    --media-hidden-offset: calc(var(--media-spacing) * 1);\n    --media-hidden-icon-scale: 0;\n    --media-hidden-indicator-scale: .9;\n    --media-hidden-indicator-offset: -25%;\n    --media-hidden-playback-scale: .85;\n    --media-hidden-popup-scale: .95;\n    --media-hidden-popup-blur: 4px;\n    --media-hidden-preview-scale: .8;\n    --media-hidden-preview-offset: calc(var(--media-spacing) * 2);\n    --media-hidden-seek-offset: 60%;\n    --media-menu-item-radius: calc(var(--media-spacing) * 2);\n    --media-popover-boundary-offset: calc(var(--media-spacing) * 3);\n    --media-popover-side-offset: calc(var(--media-spacing) * 3);\n    --media-popup-radius: calc(var(--media-spacing) * 3);\n    --media-popup-translate-distance: calc(var(--media-spacing) * 2);\n    --media-tooltip-boundary-offset: var(--media-popover-boundary-offset);\n    --media-tooltip-side-offset: var(--media-popover-side-offset);\n    --media-dialog-radius: calc(var(--media-spacing) * 7);\n    --media-dialog-width: calc(100% - var(--media-spacing) * 6);\n    --media-dialog-max-width: calc(var(--media-spacing) * 72);\n    --media-slider-preview-label-offset: calc(var(--media-spacing) * 10.5);\n    --media-video-border-radius: var(--media-border-radius, 28px);\n    --media-scale: 1;\n    --media-scrollbar-thumb-color: oklch(from currentColor l c h / .3);\n    --media-spacing: calc(var(--media-scale-unit, 16px) * var(--media-scale) / 4);\n    scrollbar-color: var(--media-scrollbar-thumb-color) transparent;\n    scrollbar-width: thin;\n  }\n\n  .media-skin::-webkit-scrollbar-thumb {\n    background: var(--media-scrollbar-thumb-color);\n    border-radius: 9999px;\n  }\n\n  .media-skin:fullscreen {\n    --media-object-fit: contain;\n    --media-video-border-radius: 0;\n  }\n\n  @media (width >= 1280px) {\n    .media-skin:fullscreen {\n      --media-scale: 1.25;\n    }\n  }\n\n  @media (width >= 1536px) {\n    .media-skin:fullscreen {\n      --media-scale: 1.5;\n    }\n  }\n\n  @media (width >= 1920px) {\n    .media-skin:fullscreen {\n      --media-scale: 1.75;\n    }\n  }\n\n  .media-skin[data-theme=\"minimal\"] {\n    --media-control-corner-shape: squircle;\n    --media-control-radius: calc(var(--media-spacing) * 2);\n    --media-control-size: calc(var(--media-spacing) * 9.5);\n    --media-controls-radius: calc(var(--media-spacing) * 3);\n    --media-popover: oklch(0% 0 0 / .5);\n    --media-border: oklch(100% 0 0 / .1);\n    --media-shadow-surface: 0 1px 2px oklch(0% 0 0 / .2);\n    --media-shadow-thumb: 0 0 0 1px #00000026, 0 1px 3px 0 #00000026, 0 1px 2px -1px #00000026;\n    --media-text-shadow-dialog: 0 1px 0 #00000080;\n    --media-backdrop-filter-dialog: blur(16px) saturate(120%);\n    --media-shadow-tooltip: 0 0 0 1px var(--media-border), 0 4px 6px -1px oklch(0% 0 0 / .2), 0 2px 4px -2px oklch(0% 0 0 / .2);\n    --media-duration-dialog: var(--media-duration);\n    --media-duration-indicator: .4s;\n    --media-hidden-offset: 100%;\n    --media-hidden-indicator-offset: -100%;\n    --media-menu-item-radius: calc(var(--media-spacing) * 1.5);\n    --media-popover-boundary-offset: calc(var(--media-spacing) * 2);\n    --media-popover-side-offset: calc(var(--media-spacing) * 5);\n    --media-popup-radius: calc(var(--media-spacing) * 2.5);\n    --media-popup-translate-distance: calc(var(--media-spacing) * 2);\n    --media-dialog-width: 100%;\n    --media-dialog-max-width: calc(var(--media-spacing) * 64);\n    --media-slider-preview-label-offset: calc(var(--media-spacing) * 5);\n    --media-video-border-radius: var(--media-border-radius, 12px);\n  }\n\n  .media-skin:is([data-preset=\"video\"], [data-preset=\"live-video\"]) {\n    --media-frame-border: var(--media-border-color, light-dark(#0000001a, #ffffff26));\n    --media-controls-gradient: linear-gradient(to top in oklab,\n      oklch(from var(--media-backdrop) l c h / .5),\n      oklch(from var(--media-backdrop) l c h / .3) 25%,\n      transparent);\n    --media-caption-controls-y: calc(var(--media-spacing) * -14);\n    --media-slider-preview-offset: calc(var(--media-spacing) * 9);\n    --media-thumbnail-gradient: linear-gradient(to top,\n      oklch(from var(--media-backdrop) l c h / .5),\n      oklch(from var(--media-backdrop) l c h / .1),\n      transparent);\n  }\n\n  .media-skin:is([data-preset=\"video\"], [data-preset=\"live-video\"])[data-theme=\"minimal\"] {\n    --media-frame-border: var(--media-border-color, light-dark(#00000026, #ffffff26));\n    --media-controls-gradient: linear-gradient(to top in oklab,\n      oklch(from var(--media-backdrop) l c h / .7),\n      oklch(from var(--media-backdrop) l c h / .5) calc(var(--media-spacing) * 30),\n      transparent);\n    --media-indicator-gradient: linear-gradient(to bottom,\n      oklch(from var(--media-backdrop) l c h / .35),\n      oklch(from var(--media-backdrop) l c h / .2) calc(var(--media-spacing) * 12),\n      transparent);\n    --media-caption-controls-y: calc(var(--media-spacing) * -18);\n    --media-slider-preview-offset: calc(var(--media-spacing) * 11);\n  }\n}\n\n@layer base.preferences {\n  @media (pointer: fine) and (prefers-reduced-motion: no-preference) {\n    .media-skin:not([data-controls-visible]) {\n      --media-duration-controls: .3s;\n    }\n  }\n\n  @media (pointer: coarse) and (prefers-reduced-motion: no-preference) {\n    .media-skin:not([data-controls-visible]) {\n      --media-duration-controls: .15s;\n    }\n  }\n\n  @media (prefers-reduced-motion: reduce) {\n    .media-skin {\n      --media-duration-fast: var(--media-duration-instant);\n      --media-duration: var(--media-duration-instant);\n      --media-duration-slow: var(--media-duration-instant);\n      --media-duration-slower: var(--media-duration-instant);\n      --media-duration-controls: var(--media-duration-instant);\n      --media-duration-dialog: var(--media-duration-instant);\n      --media-duration-indicator: var(--media-duration-instant);\n      --media-duration-menu: 0s;\n      --media-duration-slider: 0s;\n      --media-delay-dialog: 0s;\n      --media-hidden-scale: 1;\n      --media-hidden-blur: 0px;\n      --media-hidden-offset: 0px;\n      --media-hidden-icon-scale: 1;\n      --media-hidden-indicator-scale: 1;\n      --media-hidden-indicator-offset: 0px;\n      --media-hidden-playback-scale: 1;\n      --media-hidden-popup-scale: 1;\n      --media-hidden-popup-blur: 0px;\n      --media-hidden-preview-scale: 1;\n      --media-hidden-preview-offset: 0px;\n      --media-hidden-seek-offset: 0px;\n      --media-popup-translate-distance: 0px;\n      --media-spinner-animation: none;\n      --media-icon-airplay-fill-animation: none;\n      --media-icon-airplay-triangle-animation: none;\n    }\n  }\n\n  @media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {\n    .media-skin {\n      --media-popover: var(--media-background);\n      --media-scrollbar-thumb-color: oklch(from currentColor l c h / .8);\n      --media-backdrop-filter-surface: none;\n      --media-backdrop-filter-indicator: none;\n      --media-backdrop-filter-dialog: none;\n      --media-shadow-surface-inset: inset 0 1px 0 0 #ffffff40, inset 0 0 0 1px #ffffff20;\n      scrollbar-width: auto;\n    }\n  }\n\n  @media (forced-colors: active) {\n    .media-skin {\n      --media-border: CanvasText;\n      --media-frame-border: CanvasText;\n      --media-popover: Canvas;\n      --media-popover-foreground: CanvasText;\n      --media-ring: CanvasText;\n      --media-shadow-surface-inset: inset 0 1px 0 0 CanvasText, inset 0 0 0 1px CanvasText;\n    }\n  }\n}\n";
//#endregion
//#region node_modules/@videojs/html/dist/default/presets/video/skin.js
var VideoSkinElement = class extends SkinElement {
	static {
		this.tagName = "video-skin";
	}
	static {
		this.styles = createShadowStyle(skin_default);
	}
	static {
		this.template = template;
	}
};
var i18nContext = n(Symbol.for("@videojs/i18n"));
//#endregion
//#region node_modules/@videojs/html/dist/default/i18n/controller.js
var fallbackTranslator;
function getFallbackTranslator() {
	fallbackTranslator ??= createTranslator(getI18nTranslations("en"), "en");
	return fallbackTranslator;
}
var I18nController = class {
	#host;
	#consumer;
	#unsubscribeRegistry;
	constructor(host, context) {
		this.#host = host;
		this.#consumer = new s$1(host, {
			context,
			callback: () => this.#host.requestUpdate(),
			subscribe: true
		});
		host.addController(this);
	}
	get value() {
		return this.#consumer.value?.translator ?? getFallbackTranslator();
	}
	get locale() {
		return this.#consumer.value?.locale ?? "en";
	}
	hostConnected() {
		fallbackTranslator = void 0;
		this.#unsubscribeRegistry = onI18nRegistryChange(() => {
			fallbackTranslator = void 0;
			if (!this.#consumer.value) this.#host.requestUpdate();
		});
	}
	hostDisconnected() {
		this.#unsubscribeRegistry?.();
		this.#unsubscribeRegistry = void 0;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/i18n/locale.js
function resolvePlayerLocale(explicit, inherited) {
	return effectiveLocale(explicit, inherited);
}
function resolveProviderLocale(host) {
	return resolvePlayerLocale(resolveLangAttr(host.lang), resolveLangAttr(findNearestLang(host.parentElement ?? (typeof document !== "undefined" ? document.documentElement : null))));
}
//#endregion
//#region node_modules/@videojs/html/dist/default/i18n/provider-mixin.js
function createI18nProviderMixin({ context, loader = loadLocale }) {
	return (Base) => {
		class I18nProviderElement extends Base {
			constructor(..._args) {
				super(..._args);
				this.lang = "";
				this.dir = "";
				this.#i18nProvider = new i(this, {
					context,
					initialValue: {
						translator: getFallbackTranslator(),
						locale: "en"
					}
				});
				this.#registryEpoch = 0;
				this.#lazyLayer = {};
				this.#lazySeq = 0;
				this.#i18nValue = {
					translator: getFallbackTranslator(),
					locale: "en"
				};
				this.#publishedRegistryEpoch = -1;
			}
			static {
				this.properties = {
					...Base.properties,
					lang: {
						type: String,
						reflect: true
					},
					dir: {
						type: String,
						reflect: true
					}
				};
			}
			#i18nProvider;
			#registryUnsubscribe;
			#ambientUnsubscribe;
			#registryEpoch;
			#lazyLayer;
			#lazySeq;
			#resolvedLocaleForLazy;
			#lazyResetStartedForLocale;
			#i18nValue;
			#publishedLocale;
			#publishedRegistryEpoch;
			#publishedLazyLayer;
			#derivedDirection;
			get i18nValue() {
				return this.#i18nValue;
			}
			connectedCallback() {
				super.connectedCallback();
				this.#registryUnsubscribe = onI18nRegistryChange(() => {
					this.#registryEpoch += 1;
					this.requestUpdate();
				});
				this.#ambientUnsubscribe = subscribeAmbientLang(() => this.requestUpdate());
				this.#resetLazyAndLoad();
				this.#publish();
				this.requestUpdate();
			}
			disconnectedCallback() {
				super.disconnectedCallback();
				this.#registryUnsubscribe?.();
				this.#registryUnsubscribe = void 0;
				this.#ambientUnsubscribe?.();
				this.#ambientUnsubscribe = void 0;
				this.#lazySeq += 1;
				this.#lazyLayer = {};
				this.#resolvedLocaleForLazy = void 0;
				this.#lazyResetStartedForLocale = void 0;
			}
			willUpdate(changed) {
				super.willUpdate(changed);
				const locale = resolveProviderLocale(this);
				if (this.#resolvedLocaleForLazy !== locale) {
					const hadLocale = this.#resolvedLocaleForLazy !== void 0;
					this.#resolvedLocaleForLazy = locale;
					const localeDriftedBeforeFirstPaint = !hadLocale && this.#lazyResetStartedForLocale !== void 0 && locale !== this.#lazyResetStartedForLocale;
					if (hadLocale || localeDriftedBeforeFirstPaint) this.#resetLazyAndLoad();
				}
				this.#syncDirection(locale);
				this.#publish();
			}
			#resetLazyAndLoad() {
				const localeSnapshot = resolveProviderLocale(this);
				this.#lazyResetStartedForLocale = localeSnapshot;
				this.#lazySeq += 1;
				const seq = this.#lazySeq;
				this.#lazyLayer = {};
				(async () => {
					const { merged, loadedTags } = await mergeLocaleOverlays(localeSnapshot, loader, findLocaleKeys);
					if (seq !== this.#lazySeq) return;
					if (shouldAttemptBrowserTranslation(localeSnapshot, loadedTags, merged)) {
						const browser = await getBrowserTranslations(localeSnapshot);
						if (seq !== this.#lazySeq) return;
						if (Object.keys(browser).length) registerI18n(localeSnapshot, browser);
					}
					if (seq !== this.#lazySeq) return;
					this.#lazyLayer = merged;
					this.requestUpdate();
				})();
			}
			#resolvedLocale() {
				return resolveProviderLocale(this);
			}
			#syncDirection(locale) {
				const current = this.dir.trim().toLowerCase();
				const isDerived = this.#derivedDirection !== void 0 && current === this.#derivedDirection;
				if (!this.lang.trim()) {
					if (isDerived) this.dir = "";
					this.#derivedDirection = void 0;
					return;
				}
				if (current && !isDerived) {
					this.#derivedDirection = void 0;
					return;
				}
				const direction = getTextDirection(locale);
				this.#derivedDirection = direction;
				if (this.dir !== direction) this.dir = direction;
			}
			#publish() {
				const locale = this.#resolvedLocale();
				if (this.#publishedLocale === locale && this.#publishedRegistryEpoch === this.#registryEpoch && this.#publishedLazyLayer === this.#lazyLayer) return;
				const registryLayer = getI18nTranslations(locale);
				const translator = createTranslator({
					...this.#lazyLayer,
					...registryLayer
				}, locale);
				this.#i18nValue = {
					translator,
					locale
				};
				this.#publishedLocale = locale;
				this.#publishedRegistryEpoch = this.#registryEpoch;
				this.#publishedLazyLayer = this.#lazyLayer;
				this.#i18nProvider.setValue(this.#i18nValue);
			}
		}
		return I18nProviderElement;
	};
}
//#endregion
//#region node_modules/@videojs/html/dist/default/i18n/provider-element.js
var I18nProviderMixin = createI18nProviderMixin({ context: i18nContext });
var I18nProviderElement = class extends I18nProviderMixin(ReactiveElement) {
	static {
		this.tagName = "media-i18n";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/i18n/text-mixin.js
function createTextMixin({ context }) {
	return (Base) => {
		class MediaText extends Base {
			constructor(..._args) {
				super(..._args);
				this.#i18n = new I18nController(this, context);
				this.token = "";
			}
			static {
				this.properties = { token: { type: String } };
			}
			#i18n;
			#text;
			connectedCallback() {
				this.#text ??= this.textContent?.trim() ?? "";
				super.connectedCallback();
			}
			updated(changed) {
				super.updated(changed);
				if (!this.#text) {
					this.textContent = "";
					return;
				}
				const text = this.token ? {
					key: this.token,
					text: this.#text
				} : this.#text;
				this.textContent = typeof text === "string" ? text : translateText(text, this.#i18n.value);
			}
		}
		return MediaText;
	};
}
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/text/element.js
var I18nTextMixin = createTextMixin({ context: i18nContext });
var TextElement = class extends I18nTextMixin(ReactiveElement) {
	static {
		this.tagName = "media-text";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/i18n.js
safeDefine(I18nProviderElement);
safeDefine(TextElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/airplay-enter.js
var airPlayEnterIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M14.5 2A3.5 3.5 0 0 1 18 5.5v5l-.005.18a3.5 3.5 0 0 1-3.027 3.288L13 12h1.5a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 14.5 4h-11A1.5 1.5 0 0 0 2 5.5v5A1.5 1.5 0 0 0 3.5 12H5l-1.968 1.967A3.5 3.5 0 0 1 0 10.5v-5A3.5 3.5 0 0 1 3.5 2z\"/><path d=\"M8.631 10.902a.5.5 0 0 1 .738 0l4.363 4.76a.5.5 0 0 1-.369.838H4.637a.5.5 0 0 1-.369-.838z\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/airplay-exit.js
var airPlayExitIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><style>@keyframes media-icon-airplay-triangle{0%{translate:0 0}to{translate:0-2px}}@keyframes media-icon-airplay-fill{0%{opacity:0}to{opacity:.2}}@media (prefers-reduced-motion:reduce){:root{--media-icon-airplay-fill-animation:none;--media-icon-airplay-triangle-animation:none}}</style><path d=\"M14.5 2A3.5 3.5 0 0 1 18 5.5v5a3.5 3.5 0 0 1-3.032 3.468L9.354 8.354a.5.5 0 0 0-.708 0l-5.615 5.614A3.5 3.5 0 0 1 0 10.5v-5A3.5 3.5 0 0 1 3.5 2z\" style=\"animation:var(--media-icon-airplay-fill-animation, media-icon-airplay-fill 1s ease-in-out infinite alternate)\"/><path d=\"M14.5 2A3.5 3.5 0 0 1 18 5.5v5l-.005.18a3.5 3.5 0 0 1-3.027 3.288L13 12h1.5a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 14.5 4h-11A1.5 1.5 0 0 0 2 5.5v5A1.5 1.5 0 0 0 3.5 12H5l-1.968 1.967A3.5 3.5 0 0 1 0 10.5v-5A3.5 3.5 0 0 1 3.5 2z\"/><path d=\"M8.631 10.902a.5.5 0 0 1 .738 0l4.363 4.76a.5.5 0 0 1-.369.838H4.637a.5.5 0 0 1-.369-.838z\" style=\"animation:var(--media-icon-airplay-triangle-animation, media-icon-airplay-triangle 1s ease-in-out infinite alternate)\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/captions-off.js
var captionsOffIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"none\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><rect width=\"16\" height=\"12\" x=\"1\" y=\"3\" stroke=\"currentColor\" stroke-width=\"2\" rx=\"3\"/><rect width=\"3\" height=\"2\" x=\"3\" y=\"8\" fill=\"currentColor\" fill-opacity=\".5\" rx=\"1\"/><rect width=\"2\" height=\"2\" x=\"13\" y=\"8\" fill=\"currentColor\" fill-opacity=\".5\" rx=\"1\"/><rect width=\"4\" height=\"2\" x=\"11\" y=\"11\" fill=\"currentColor\" fill-opacity=\".5\" rx=\"1\"/><rect width=\"5\" height=\"2\" x=\"7\" y=\"8\" fill=\"currentColor\" fill-opacity=\".5\" rx=\"1\"/><rect width=\"7\" height=\"2\" x=\"3\" y=\"11\" fill=\"currentColor\" fill-opacity=\".5\" rx=\"1\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/captions-on.js
var captionsOnIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M15 2a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zM4 11a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2zm8 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2zM4 8a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2zm4 0a1 1 0 0 0 0 2h3a1 1 0 1 0 0-2zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/cast-enter.js
var castEnterIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M14.5 2A3.5 3.5 0 0 1 18 5.5v7l-.005.18a3.5 3.5 0 0 1-3.315 3.315L14.5 16h-7c0-.693-.096-1.363-.271-2H14.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 14.5 4h-11A1.5 1.5 0 0 0 2 5.5v3.271A7.5 7.5 0 0 0 0 8.5v-3A3.5 3.5 0 0 1 3.5 2zM0 12a4 4 0 0 1 4 4H2.5A2.5 2.5 0 0 0 0 13.5z\"/><path d=\"M0 9.5A6.5 6.5 0 0 1 6.5 16H5a5 5 0 0 0-5-5zm0 5A1.5 1.5 0 0 1 1.5 16h-1a.5.5 0 0 1-.5-.5z\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/cast-exit.js
var castExitIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M14.5 2A3.5 3.5 0 0 1 18 5.5v7a3.5 3.5 0 0 1-3.5 3.5h-7c0-.693-.096-1.363-.271-2H14.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 14.5 4h-11A1.5 1.5 0 0 0 2 5.5v3.271A7.5 7.5 0 0 0 0 8.5v-3A3.5 3.5 0 0 1 3.5 2z\"/><path d=\"M13.5 5.5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H6.634A7.53 7.53 0 0 0 3.5 9.366V6.5a1 1 0 0 1 1-1zM0 12a4 4 0 0 1 4 4H2.5A2.5 2.5 0 0 0 0 13.5z\"/><path d=\"M0 9.5A6.5 6.5 0 0 1 6.5 16H5a5 5 0 0 0-5-5zm0 5A1.5 1.5 0 0 1 1.5 16h-1a.5.5 0 0 1-.5-.5z\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/check.js
var checkIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"none\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M4 10.455 6.5 13 14 5\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/chevron.js
var chevronIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"none\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"2\" d=\"m11.964 9.014-4.95-4.95m0 9.9 4.95-4.95\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/fullscreen-enter.js
var fullscreenEnterIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M9.57 3.617A1 1 0 0 0 8.646 3H4c-.552 0-1 .449-1 1v4.646a.996.996 0 0 0 1.001 1 1 1 0 0 0 .706-.293l4.647-4.647a1 1 0 0 0 .216-1.089m4.812 4.812a1 1 0 0 0-1.089.217l-4.647 4.647a.998.998 0 0 0 .708 1.706H14c.552 0 1-.449 1-1V9.353a1 1 0 0 0-.618-.924\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/fullscreen-exit.js
var fullscreenExitIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M7.883 1.93a.99.99 0 0 0-1.09.217L2.146 6.793A.998.998 0 0 0 2.853 8.5H7.5c.551 0 1-.449 1-1V2.854a1 1 0 0 0-.617-.924m7.263 7.57H10.5c-.551 0-1 .449-1 1v4.646a.996.996 0 0 0 1.001 1.001 1 1 0 0 0 .706-.293l4.646-4.646a.998.998 0 0 0-.707-1.707z\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/gear.js
var gearIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M7.519 2.184c.357-1.578 2.605-1.579 2.962 0a1.518 1.518 0 0 0 2.292.949c1.368-.864 2.957.727 2.094 2.096-.56.886-.074 2.06.949 2.292 1.579.356 1.578 2.606 0 2.962a1.52 1.52 0 0 0-.95 2.293c.864 1.369-.725 2.96-2.093 2.095a1.52 1.52 0 0 0-2.292.95c-.357 1.578-2.606 1.578-2.962 0a1.52 1.52 0 0 0-2.292-.95c-1.368.864-2.957-.726-2.094-2.095a1.52 1.52 0 0 0-.949-2.293c-1.579-.356-1.579-2.606 0-2.962a1.52 1.52 0 0 0 .95-2.292c-.864-1.369.725-2.96 2.093-2.096.887.56 2.061.074 2.292-.95m1.48 3.474a3.343 3.343 0 1 0 .002 6.687 3.343 3.343 0 0 0-.002-6.687\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/pause.js
var pauseIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><rect width=\"5\" height=\"14\" x=\"2\" y=\"2\" rx=\"1.75\"/><rect width=\"5\" height=\"14\" x=\"11\" y=\"2\" rx=\"1.75\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/pip-enter.js
var pipEnterIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M13 2a4 4 0 0 1 4 4v2.036A3.5 3.5 0 0 0 16.5 8H15V6.273C15 5.018 13.96 4 12.679 4H4.32C3.04 4 2 5.018 2 6.273v5.454C2 12.982 3.04 14 4.321 14H6v1.5q0 .255.036.5H4a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z\"/><rect width=\"10\" height=\"7\" x=\"8\" y=\"10\" rx=\"2\"/><path d=\"M7.129 5.547a.6.6 0 0 0-.656.13L3.677 8.473A.6.6 0 0 0 4.102 9.5h2.796c.332 0 .602-.27.602-.602V6.103a.6.6 0 0 0-.371-.556\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/pip-exit.js
var pipExitIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M13 2a4 4 0 0 1 4 4v2.036A3.5 3.5 0 0 0 16.5 8H15V6.273C15 5.018 13.96 4 12.679 4H4.32C3.04 4 2 5.018 2 6.273v5.454C2 12.982 3.04 14 4.321 14H6v1.5q0 .255.036.5H4a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z\"/><rect width=\"10\" height=\"7\" x=\"8\" y=\"10\" rx=\"2\"/><path d=\"M4.871 10.454a.6.6 0 0 0 .656-.131l2.796-2.796A.6.6 0 0 0 7.898 6.5H5.102a.603.603 0 0 0-.602.602v2.795a.6.6 0 0 0 .371.556\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/play.js
var playIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"m14.051 10.723-7.985 4.964a1.98 1.98 0 0 1-2.758-.638A2.06 2.06 0 0 1 3 13.964V4.036C3 2.91 3.895 2 5 2c.377 0 .747.109 1.066.313l7.985 4.964a2.057 2.057 0 0 1 .627 2.808c-.16.257-.373.475-.627.637\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/restart.js
var restartIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M9 1a7.98 7.98 0 0 0-6.132 2.867l-1.441-1.44A.25.25 0 0 0 1 2.604V6.75c0 .138.112.25.25.25h4.146a.25.25 0 0 0 .177-.427L4.29 5.29A5.99 5.99 0 0 1 9 3a6 6 0 1 1-6 6H1a8 8 0 1 0 8-8\"/><path d=\"m11.61 9.639-3.331 2.07a.826.826 0 0 1-1.15-.266.86.86 0 0 1-.129-.452V6.849C7 6.38 7.374 6 7.834 6c.158 0 .312.045.445.13l3.331 2.071a.858.858 0 0 1 0 1.438\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/speech.js
var speechIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M6 12a5 5 0 0 1 4.511 2.843c.273.57-.203 1.157-.835 1.157H2.325c-.633 0-1.109-.587-.836-1.157A5 5 0 0 1 6.001 12M8.5 8.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0\"/><path fill-opacity=\".5\" d=\"M14.5 2A1.5 1.5 0 0 1 16 3.5v2A1.5 1.5 0 0 1 14.5 7H12l-1.146 1.146A.5.5 0 0 1 10 7.793v-.88A1.5 1.5 0 0 1 9 5.5v-2A1.5 1.5 0 0 1 10.5 2z\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/speed.js
var speedIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M9 18q-.213 0-.424-.012h.85Q9.214 18 9 18M9 2a8 8 0 0 1 8 8c0 1.975-.719 3.78-1.905 5.175a.75.75 0 0 1-1.204.018l-1.509-1.971a.75.75 0 0 1 .596-1.206h1.674a6 6 0 1 0-11.304 0h1.68a.75.75 0 0 1 .596 1.206l-1.507 1.971a.75.75 0 0 1-1.133.07l-.003.004A8 8 0 0 1 9 2\"/><rect width=\"6\" height=\"2\" x=\"6\" y=\"14\" fill-opacity=\".5\" rx=\"1\"/><path d=\"M8.3 6.318c.246-.64 1.154-.64 1.4 0L10.732 9h-.002a2 2 0 1 1-3.46 0h-.001z\"/><g fill-opacity=\".5\"><circle cx=\"5\" cy=\"10.25\" r=\".75\"/><circle cx=\"13\" cy=\"10.25\" r=\".75\"/><circle cx=\"6\" cy=\"7.25\" r=\".75\"/><circle cx=\"12\" cy=\"7.25\" r=\".75\"/></g></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/spinner.js
var spinnerIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"2\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><style>@keyframes media-spinner-fade{0%{opacity:1}to{opacity:0}}.media-spinner__segment{animation:var(--media-spinner-animation, media-spinner-fade 1s steps(8, end) infinite);animation-delay:var(--media-spinner-delay)}@media (prefers-reduced-motion:reduce){.media-spinner__segment{animation:none}}</style><path d=\"M9 1.5v3\" class=\"media-spinner__segment\" opacity=\".5\" style=\"--media-spinner-delay:0s\"/><path d=\"m14.5 3.5-2 2\" class=\"media-spinner__segment\" opacity=\".45\" style=\"--media-spinner-delay:0.125s\"/><path d=\"M16.5 9h-3\" class=\"media-spinner__segment\" opacity=\".4\" style=\"--media-spinner-delay:0.25s\"/><path d=\"m14.5 14.5-2-2\" class=\"media-spinner__segment\" opacity=\".35\" style=\"--media-spinner-delay:0.375s\"/><path d=\"M9 16.5v-3\" class=\"media-spinner__segment\" opacity=\".3\" style=\"--media-spinner-delay:0.5s\"/><path d=\"m3.5 14.5 2-2\" class=\"media-spinner__segment\" opacity=\".25\" style=\"--media-spinner-delay:0.625s\"/><path d=\"M1.5 9h3\" class=\"media-spinner__segment\" opacity=\".15\" style=\"--media-spinner-delay:0.75s\"/><path d=\"m3.5 3.5 2 2\" class=\"media-spinner__segment\" opacity=\".1\" style=\"--media-spinner-delay:0.875s\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/switches.js
var switchesIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M12.5 9.5a3.5 3.5 0 1 1 0 7h-7a3.5 3.5 0 1 1 0-7zm-2 1.5a2 2 0 1 0 0 4h2a2 2 0 1 0 0-4z\"/><path fill-opacity=\".5\" d=\"M12.5 1.5a3.5 3.5 0 1 1 0 7h-7a3.5 3.5 0 1 1 0-7zM5.5 3a2 2 0 1 0 0 4h2a2 2 0 1 0 0-4z\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/volume-high.js
var volumeHighIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M15.6 3.3c-.4-.4-1-.4-1.4 0s-.4 1 0 1.4C15.4 5.9 16 7.4 16 9s-.6 3.1-1.8 4.3c-.4.4-.4 1 0 1.4.2.2.5.3.7.3.3 0 .5-.1.7-.3C17.1 13.2 18 11.2 18 9s-.9-4.2-2.4-5.7\"/><path d=\"M.714 6.008h3.072l4.071-3.857c.5-.376 1.143 0 1.143.601V15.28c0 .602-.643.903-1.143.602l-4.071-3.858H.714c-.428 0-.714-.3-.714-.752V6.76c0-.451.286-.752.714-.752m10.568.59a.91.91 0 0 1 0-1.316.91.91 0 0 1 1.316 0c1.203 1.203 1.47 2.216 1.522 3.208q.012.255.011.51c0 1.16-.358 2.733-1.533 3.803a.7.7 0 0 1-.298.156c-.382.106-.873-.011-1.018-.156a.91.91 0 0 1 0-1.316c.57-.57.995-1.551.995-2.487 0-.944-.26-1.667-.995-2.402\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/volume-low.js
var volumeLowIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M.714 6.008h3.072l4.071-3.857c.5-.376 1.143 0 1.143.601V15.28c0 .602-.643.903-1.143.602l-4.071-3.858H.714c-.428 0-.714-.3-.714-.752V6.76c0-.451.286-.752.714-.752m10.568.59a.91.91 0 0 1 0-1.316.91.91 0 0 1 1.316 0c1.203 1.203 1.47 2.216 1.522 3.208q.012.255.011.51c0 1.16-.358 2.733-1.533 3.803a.7.7 0 0 1-.298.156c-.382.106-.873-.011-1.018-.156a.91.91 0 0 1 0-1.316c.57-.57.995-1.551.995-2.487 0-.944-.26-1.667-.995-2.402\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/html/default/volume-off.js
var volumeOffIcon = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" aria-hidden=\"true\" viewBox=\"0 0 18 18\"><path d=\"M.714 6.008h3.072l4.071-3.857c.5-.376 1.143 0 1.143.601V15.28c0 .602-.643.903-1.143.602l-4.071-3.858H.714c-.428 0-.714-.3-.714-.752V6.76c0-.451.286-.752.714-.752M14.5 7.586l-1.768-1.768a1 1 0 1 0-1.414 1.414L13.085 9l-1.767 1.768a1 1 0 0 0 1.414 1.414l1.768-1.768 1.768 1.768a1 1 0 0 0 1.414-1.414L15.914 9l1.768-1.768a1 1 0 0 0-1.414-1.414z\"/></svg>";
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/dist/element/base.js
var HTMLElementBase = globalThis.HTMLElement ?? class {};
var MediaIconElement = class MediaIconElement extends HTMLElementBase {
	static #families = new Map();
	static #loaders = new Map();
	static #loading = new Map();
	static #instances = new Set();
	static register(family, icons) {
		const familyIcons = MediaIconElement.#families.get(family) ?? new Map();
		for (const [name, svg] of Object.entries(icons)) familyIcons.set(name, svg);
		MediaIconElement.#families.set(family, familyIcons);
		for (const icon of MediaIconElement.#instances) if (icon.#family === family) icon.#render();
	}
	static registerLoader(family, load) {
		MediaIconElement.#loaders.set(family, load);
		for (const icon of MediaIconElement.#instances) if (icon.#family === family) icon.#render();
	}
	static load(family) {
		if (MediaIconElement.#families.has(family)) return Promise.resolve();
		const pending = MediaIconElement.#loading.get(family);
		if (pending) return pending;
		const loader = MediaIconElement.#loaders.get(family);
		if (!loader) return Promise.resolve();
		const loading = Promise.resolve().then(loader).then((icons) => MediaIconElement.register(family, icons)).finally(() => MediaIconElement.#loading.delete(family));
		MediaIconElement.#loading.set(family, loading);
		return loading;
	}
	static get observedAttributes() {
		return ["name", "family"];
	}
	connectedCallback() {
		MediaIconElement.#instances.add(this);
		this.#render();
	}
	disconnectedCallback() {
		MediaIconElement.#instances.delete(this);
	}
	attributeChangedCallback() {
		this.#render();
	}
	get #family() {
		return this.getAttribute("family") || "default";
	}
	#render() {
		if (!this.isConnected) return;
		const name = this.getAttribute("name");
		const family = this.#family;
		const familyIcons = MediaIconElement.#families.get(family);
		const svg = name ? familyIcons?.get(name) : void 0;
		if (svg !== void 0) {
			if (this.innerHTML !== svg) this.innerHTML = svg;
			return;
		}
		this.replaceChildren();
		if (familyIcons || !name || !MediaIconElement.#loaders.has(family)) return;
		MediaIconElement.load(family).then(() => {
			if (this.isConnected && this.getAttribute("name") === name && this.#family === family) this.#render();
		}, () => {});
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/icons/element/register/index.js
function registerIcons(family, icons) {
	const customElementRegistry = globalThis.customElements;
	const registeredElement = customElementRegistry?.get("media-icon");
	if (registeredElement && !supportsIconRegistration(registeredElement)) throw new Error("The registered <media-icon> element does not support icon registration.");
	(registeredElement ?? MediaIconElement).register(family, icons);
	if (customElementRegistry && globalThis.HTMLElement && !registeredElement) customElementRegistry.define("media-icon", MediaIconElement);
}
function supportsIconRegistration(element) {
	return "register" in element && isFunction(element.register);
}
//#endregion
//#region node_modules/@videojs/html/dist/default/player/popup-group-context.js
var popupGroupContext = n(Symbol.for("@videojs/popup-group"));
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/airplay.js
var prefix$11 = "airplay.";
var startText$1 = {
	key: `${prefix$11}start`,
	text: "Start AirPlay"
};
var stopText$1 = {
	key: `${prefix$11}stop`,
	text: "Stop AirPlay"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/cast.js
var prefix$10 = "cast.";
var startText = {
	key: `${prefix$10}start`,
	text: "Start casting"
};
var stopText = {
	key: `${prefix$10}stop`,
	text: "Stop casting"
};
var connectingText = {
	key: `${prefix$10}connecting`,
	text: "Connecting"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/utils/resolve-label.js
function resolveLabel(label, state) {
	if (isFunction(label)) return label(state) || void 0;
	return label || void 0;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/airplay-button/core.js
var AirPlayButtonCore = class AirPlayButtonCore {
	static defaultProps = {
		label: "",
		disabled: false
	};
	state = createState({
		state: "disconnected",
		availability: "unsupported",
		disabled: true,
		hidden: true,
		label: ""
	});
	#props = { ...AirPlayButtonCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, AirPlayButtonCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		if (state.state === "connected") return stopText$1;
		if (state.state === "connecting") return connectingText;
		return startText$1;
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const availability = supportsWebKitAirPlay() ? media.remotePlaybackAvailability : "unsupported";
		this.state.patch({
			state: media.remotePlaybackState,
			availability,
			disabled: this.#props.disabled || availability !== "available",
			hidden: availability !== "available"
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	async toggle(media) {
		this.setMedia(media);
		if (this.getState().disabled) return;
		try {
			await media.toggleRemotePlayback();
		} catch {}
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/airplay-button/data.js
var AirPlayButtonDataAttrs = {
	state: "data-airplay-state",
	availability: "data-availability",
	disabled: "data-disabled",
	hidden: "data-hidden"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/dialog/core.js
var DialogCore = class {
	static defaultProps = {
		open: false,
		defaultOpen: false,
		closeOnEscape: true
	};
	#role;
	#input = null;
	#titleId = void 0;
	#descriptionId = void 0;
	#documentModal = true;
	constructor(role = "dialog") {
		this.#role = role;
	}
	setProps(_props) {}
	setInput(input) {
		this.#input = input;
	}
	setTitleId(id) {
		this.#titleId = id;
	}
	setDescriptionId(id) {
		this.#descriptionId = id;
	}
	setDocumentModal(documentModal) {
		this.#documentModal = documentModal;
	}
	getState() {
		const input = this.#input;
		return {
			open: input.active,
			status: input.status,
			titleId: this.#titleId,
			descriptionId: this.#descriptionId,
			...getTransitionFlags(input.status)
		};
	}
	getTriggerAttrs(state, popupId) {
		return {
			"aria-expanded": state.open && state.status !== "ending" ? "true" : "false",
			"aria-haspopup": "dialog",
			"aria-controls": popupId
		};
	}
	getPopupAttrs(state) {
		return {
			role: this.#role,
			"aria-modal": this.#documentModal ? "true" : void 0,
			"aria-labelledby": state.titleId,
			"aria-describedby": state.descriptionId
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/alert-dialog/core.js
var AlertDialogCore = class extends DialogCore {
	constructor() {
		super("alertdialog");
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/dialog/data.js
var DialogDataAttrs = {
	open: "data-open",
	transitionStarting: "data-starting-style",
	transitionEnding: "data-ending-style"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/menu.js
var prefix$9 = "menu.";
`${prefix$9}`;
var qualityText = {
	key: `${prefix$9}quality`,
	text: "Quality"
};
var audioText = {
	key: `${prefix$9}audio`,
	text: "Audio"
};
`${prefix$9}`;
`${prefix$9}`;
var captionsText = {
	key: `${prefix$9}captions`,
	text: "Captions"
};
var playbackRateText = {
	key: `${prefix$9}playbackRate`,
	text: "Playback rate"
};
`${prefix$9}`;
var offText = {
	key: `${prefix$9}off`,
	text: "Off"
};
var autoText = {
	key: `${prefix$9}auto`,
	text: "Auto"
};
var autoWithLabelText = {
	key: `${prefix$9}autoWithLabel`,
	text: "Auto ({label})"
};
var subtitlesText = {
	key: `${prefix$9}subtitles`,
	text: "Subtitles"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/audio-track-radio-group/core.js
function formatTrackLabel$1(track) {
	if (track.label) return track.label;
	if (track.language) return track.language;
	if (track.kind) return track.kind;
	return audioText;
}
function getTrackValue(track, index) {
	return track.id || String(index);
}
var AudioTrackRadioGroupCore = class AudioTrackRadioGroupCore {
	static defaultProps = {
		label: "",
		formatTrack: formatTrackLabel$1,
		disabled: false
	};
	state = createState({
		options: [],
		value: "",
		disabled: true,
		hidden: true,
		availability: "unavailable",
		label: ""
	});
	#props = { ...AudioTrackRadioGroupCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, AudioTrackRadioGroupCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		return audioText;
	}
	getTrackLabel(track) {
		return this.#props.formatTrack(track);
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const enabledIndex = media.audioTrackList.findIndex((track) => track.enabled);
		const options = media.audioTrackList.map((track, index) => ({
			value: getTrackValue(track, index),
			label: this.getTrackLabel(track),
			disabled: false
		}));
		const availability = options.length > 1 ? "available" : "unavailable";
		this.state.patch({
			options,
			value: enabledIndex === -1 ? "" : getTrackValue(media.audioTrackList[enabledIndex], enabledIndex),
			disabled: this.#props.disabled || availability === "unavailable",
			hidden: availability === "unavailable",
			availability
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	select(media, value) {
		if (this.#props.disabled) return;
		if (!media.audioTrackList.some((track, index) => getTrackValue(track, index) === value)) return;
		media.selectAudioTrack(value);
	}
	selectValue(media, value) {
		this.select(media, value);
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/audio-track-radio-group/data.js
var AudioTrackRadioGroupDataAttrs = {
	value: "data-audio-track",
	disabled: "data-disabled",
	hidden: "data-hidden",
	availability: "data-availability"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/buffering-indicator/core.js
var BufferingIndicatorCore = class BufferingIndicatorCore {
	static defaultProps = { delay: 500 };
	state = createState({ visible: false });
	#props = { ...BufferingIndicatorCore.defaultProps };
	#timer = null;
	setProps(props) {
		this.#props = defaults(props, BufferingIndicatorCore.defaultProps);
	}
	destroy() {
		this.#clearTimer();
	}
	update(media) {
		const buffering = media.waiting && !media.paused;
		if (buffering && !this.state.current.visible && !this.#timer) this.#timer = setTimeout(() => {
			this.#timer = null;
			this.state.patch({ visible: true });
		}, this.#props.delay);
		else if (!buffering) {
			this.#clearTimer();
			this.state.patch({ visible: false });
		}
	}
	#clearTimer() {
		if (this.#timer !== null) {
			clearTimeout(this.#timer);
			this.#timer = null;
		}
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/buffering-indicator/data.js
var BufferingIndicatorDataAttrs = { visible: "data-visible" };
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/captions.js
var prefix$8 = "captions.";
var enableText = {
	key: `${prefix$8}enable`,
	text: "Enable captions"
};
var disableText = {
	key: `${prefix$8}disable`,
	text: "Disable captions"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/captions-button/core.js
var CaptionsButtonCore = class CaptionsButtonCore {
	static defaultProps = {
		label: "",
		disabled: false,
		menuTrigger: false
	};
	state = createState({
		subtitlesShowing: false,
		availability: "unavailable",
		disabled: true,
		hidden: true,
		label: ""
	});
	#props = { ...CaptionsButtonCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, CaptionsButtonCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		return state.subtitlesShowing ? disableText : enableText;
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const availability = media.textTrackList.some(isCaptionOrSubtitleTrack) ? "available" : "unavailable";
		this.state.patch({
			subtitlesShowing: media.subtitlesShowing,
			availability,
			disabled: this.#props.disabled || availability !== "available",
			hidden: availability === "unavailable"
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	toggle(media) {
		this.setMedia(media);
		if (this.getState().disabled) return;
		if (this.#props.menuTrigger && getCaptionTrackCount$1(media) > 1) return;
		media.toggleSubtitles();
	}
};
function getCaptionTrackCount$1(media) {
	return media.textTrackList.filter(isCaptionOrSubtitleTrack).length;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/captions-button/data.js
var CaptionsButtonDataAttrs = {
	subtitlesShowing: "data-active",
	availability: "data-availability",
	disabled: "data-disabled",
	hidden: "data-hidden"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/captions-radio-group/core.js
function formatTrackLabel(track) {
	if (track.label) return track.label;
	if (track.language) return track.language;
	return track.kind === "captions" ? captionsText : subtitlesText;
}
function sortCaptionTracks(a, b) {
	return a.kind > b.kind ? 1 : a.kind < b.kind ? -1 : 0;
}
function getCaptionTracks(textTrackList) {
	return textTrackList.filter(isCaptionOrSubtitleTrack).sort(sortCaptionTracks);
}
var CaptionsRadioGroupCore = class CaptionsRadioGroupCore {
	static defaultProps = {
		label: "",
		formatTrack: formatTrackLabel,
		disabled: false
	};
	state = createState({
		options: [{
			value: "off",
			label: offText,
			disabled: false
		}],
		value: "off",
		subtitlesShowing: false,
		disabled: true,
		hidden: true,
		availability: "unavailable",
		label: ""
	});
	#props = { ...CaptionsRadioGroupCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, CaptionsRadioGroupCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		return captionsText;
	}
	getTrackLabel(track) {
		return this.#props.formatTrack(track);
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const captionTracks = getCaptionTracks(media.textTrackList);
		const showingIndex = captionTracks.findIndex((track) => track.mode === "showing");
		const options = [{
			value: "off",
			label: offText,
			disabled: false
		}, ...captionTracks.map((track, index) => ({
			value: track.id || String(index),
			label: this.getTrackLabel(track),
			disabled: false
		}))];
		const availability = captionTracks.length > 0 ? "available" : "unavailable";
		this.state.patch({
			options,
			value: showingIndex === -1 ? "off" : captionTracks[showingIndex].id || String(showingIndex),
			subtitlesShowing: media.subtitlesShowing,
			disabled: this.#props.disabled || captionTracks.length === 0,
			hidden: availability === "unavailable",
			availability
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	select(media, value) {
		if (this.#props.disabled) return;
		const captionTracks = getCaptionTracks(media.textTrackList);
		if (!captionTracks.length) return;
		if (value === "off") {
			media.selectSubtitlesTrack("off");
			return;
		}
		if (!captionTracks.some((track, index) => (track.id || String(index)) === value)) return;
		media.selectSubtitlesTrack(value);
	}
	selectValue(media, value) {
		this.select(media, value);
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/captions-radio-group/data.js
var CaptionsRadioGroupDataAttrs = {
	subtitlesShowing: "data-active",
	disabled: "data-disabled",
	hidden: "data-hidden",
	availability: "data-availability"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/cast-button/core.js
var CastButtonCore = class CastButtonCore {
	static defaultProps = {
		label: "",
		disabled: false
	};
	state = createState({
		connection: "disconnected",
		availability: "unsupported",
		disabled: true,
		hidden: true,
		label: ""
	});
	#props = { ...CastButtonCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, CastButtonCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		if (state.connection === "connected") return stopText;
		if (state.connection === "connecting") return connectingText;
		return startText;
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const availability = !!globalThis.chrome ? media.remotePlaybackAvailability : "unsupported";
		this.state.patch({
			connection: media.remotePlaybackState,
			availability,
			disabled: this.#props.disabled || availability !== "available",
			hidden: availability === "unsupported"
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	async toggle(media) {
		this.setMedia(media);
		if (this.getState().disabled) return;
		return media.toggleRemotePlayback();
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/cast-button/data.js
var CastButtonDataAttrs = {
	connection: "data-cast-state",
	availability: "data-availability",
	disabled: "data-disabled",
	hidden: "data-hidden"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/container/core.js
var ContainerCore = class {
	#media = null;
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		return { controlsVisible: this.#media.controlsVisible };
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/container/data.js
var ContainerDataAttrs = { controlsVisible: "data-controls-visible" };
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/controls/core.js
var ControlsCore = class ControlsCore {
	static defaultProps = { visibility: "auto" };
	#props = { ...ControlsCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, ControlsCore.defaultProps);
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		if (!media) return this.#props.visibility === "always" ? {
			visible: true,
			userActive: true
		} : null;
		return {
			visible: this.#props.visibility === "always" || media.controlsVisible,
			userActive: media.userActive
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/controls/data.js
var ControlsDataAttrs = {
	visible: "data-visible",
	userActive: "data-user-active"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/error-dialog/core.js
var ErrorDialogCore = class extends AlertDialogCore {
	setProps() {}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/error-dialog/data.js
var ErrorDialogDataAttrs = { ...DialogDataAttrs };
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/common.js
var prefix$7 = "common.";
var emptyText = {
	key: `${prefix$7}empty`,
	text: ""
};
var okText = {
	key: `${prefix$7}ok`,
	text: "OK"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/errors.js
var prefix$6 = "errors.";
var abortedText = {
	key: `${prefix$6}aborted`,
	text: "You stopped media playback before it finished."
};
var networkText = {
	key: `${prefix$6}network`,
	text: "This media could not be loaded due to a network or server issue."
};
var decodeText = {
	key: `${prefix$6}decode`,
	text: "This media could not be played. It may be corrupted, or your browser may not support its format."
};
var sourceText = {
	key: `${prefix$6}source`,
	text: "This media could not be loaded. It may be unavailable, or your browser may not support its format."
};
var encryptedText = {
	key: `${prefix$6}encrypted`,
	text: "This media could not be played because it could not be decrypted."
};
var unplayableText = {
	key: `${prefix$6}unplayable`,
	text: "This media is unsupported by the player."
};
var titleText = {
	key: `${prefix$6}title`,
	text: "Something went wrong."
};
var unexpectedText = {
	key: `${prefix$6}unexpected`,
	text: "An unexpected error occurred."
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/error-dialog/i18n.js
var SVTA_UNSUPPORTED_PLAYBACK_FEATURE = 99001;
var MEDIA_ERROR_TRANSLATIONS = {
	[MediaError.MEDIA_ERR_ABORTED]: abortedText,
	[MediaError.MEDIA_ERR_NETWORK]: networkText,
	[MediaError.MEDIA_ERR_DECODE]: decodeText,
	[MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED]: sourceText,
	[MediaError.MEDIA_ERR_ENCRYPTED]: encryptedText,
	[MediaError.MEDIA_ERR_CUSTOM]: emptyText,
	[SVTA_UNSUPPORTED_PLAYBACK_FEATURE]: unplayableText
};
var STANDARD_CODE_UA_MESSAGES = { [MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED]: ["Failed to open media"] };
function isStandardMediaErrorCode(code) {
	return code >= MediaError.MEDIA_ERR_ABORTED && code <= MediaError.MEDIA_ERR_ENCRYPTED;
}
function getErrorDialogTitleText() {
	return titleText;
}
function getErrorDialogDismissText() {
	return okText;
}
function getErrorDialogUnexpectedText() {
	return unexpectedText;
}
function resolveErrorDialogDescription(error, cachedMessage) {
	if (error) {
		const text = MEDIA_ERROR_TRANSLATIONS[error.code];
		const message = error.message?.trim();
		if (message) {
			const defaultForCode = MediaError.defaultMessages[error.code];
			if (text && defaultForCode && message === defaultForCode) return text;
			const uaVariants = STANDARD_CODE_UA_MESSAGES[error.code];
			if (text && isStandardMediaErrorCode(error.code) && !error.context && uaVariants?.includes(message)) return text;
			return message;
		}
		if (text) return text;
	}
	const cached = cachedMessage?.trim();
	if (cached) return cached;
	return unexpectedText;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/fullscreen.js
var prefix$5 = "fullscreen.";
var enterText$1 = {
	key: `${prefix$5}enter`,
	text: "Enter fullscreen"
};
var exitText$1 = {
	key: `${prefix$5}exit`,
	text: "Exit fullscreen"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/fullscreen-button/core.js
var FullscreenButtonCore = class FullscreenButtonCore {
	static defaultProps = {
		label: "",
		disabled: false
	};
	state = createState({
		fullscreen: false,
		availability: "unavailable",
		disabled: true,
		hidden: true,
		label: ""
	});
	#props = { ...FullscreenButtonCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, FullscreenButtonCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		return state.fullscreen ? exitText$1 : enterText$1;
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const availability = media.fullscreenAvailability;
		this.state.patch({
			fullscreen: media.fullscreen,
			availability,
			disabled: this.#props.disabled || availability !== "available",
			hidden: availability !== "available"
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	async toggle(media) {
		this.setMedia(media);
		if (this.getState().disabled) return;
		return media.fullscreen ? media.exitFullscreen() : media.requestFullscreen();
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/fullscreen-button/data.js
var FullscreenButtonDataAttrs = {
	fullscreen: "data-fullscreen",
	availability: "data-availability",
	disabled: "data-disabled",
	hidden: "data-hidden"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/status.js
var prefix$4 = "status.";
var captionsOnText = {
	key: `${prefix$4}captionsOn`,
	text: "Captions on"
};
var captionsOffText = {
	key: `${prefix$4}captionsOff`,
	text: "Captions off"
};
var pausedText = {
	key: `${prefix$4}paused`,
	text: "Paused"
};
var playingText = {
	key: `${prefix$4}playing`,
	text: "Playing"
};
var fullscreenText = {
	key: `${prefix$4}fullscreen`,
	text: "Fullscreen"
};
var pipText = {
	key: `${prefix$4}pip`,
	text: "Picture in picture"
};
var exitPipText = {
	key: `${prefix$4}exitPip`,
	text: "Exit picture in picture"
};
var seekedToText = {
	key: `${prefix$4}seekedTo`,
	text: "Seeked to {time}"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/volume.js
var prefix$3 = "volume.";
var mutedValueText = {
	key: `${prefix$3}mutedValue`,
	text: "{percent}, muted"
};
var mutedText = {
	key: `${prefix$3}muted`,
	text: "Muted"
};
var labelText$1 = {
	key: `${prefix$3}label`,
	text: "Volume"
};
var valueText = {
	key: `${prefix$3}value`,
	text: "Volume {value}"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/indicator/labels.js
var DEFAULT_INPUT_INDICATOR_LABELS = {
	muted: translateText(mutedText),
	volume: translateText(labelText$1),
	captionsOn: translateText(captionsOnText),
	captionsOff: translateText(captionsOffText),
	paused: translateText(pausedText),
	playing: translateText(playingText),
	fullscreen: translateText(fullscreenText),
	exitFullscreen: translateText(exitText$1),
	pictureInPicture: translateText(pipText),
	exitPictureInPicture: translateText(exitPipText)
};
function createInputIndicatorLabels(translator) {
	return {
		muted: translator(mutedText),
		volume: translator(labelText$1),
		captionsOn: translator(captionsOnText),
		captionsOff: translator(captionsOffText),
		paused: translator(pausedText),
		playing: translator(playingText),
		fullscreen: translator(fullscreenText),
		exitFullscreen: translator(exitText$1),
		pictureInPicture: translator(pipText),
		exitPictureInPicture: translator(exitPipText)
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/input-action.js
function isInputActionIncluded(action, actions) {
	if (!action) return false;
	return !actions || actions.includes(action);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/menu/core.js
function resolveMenuOptionState(states) {
	const options = [...states];
	if (options.length === 0) return null;
	const visible = options.filter((state) => !state.hidden);
	const availability = visible.filter((state) => state.availability === "available").length > 0 ? "available" : options.every((state) => state.availability === "unsupported") ? "unsupported" : "unavailable";
	return {
		value: options.length === 1 ? options[0].value : "",
		disabled: visible.length === 0 || visible.every((state) => state.disabled),
		hidden: visible.length === 0,
		availability
	};
}
var MenuCore = class MenuCore {
	static defaultProps = {
		side: "bottom",
		align: "start",
		open: false,
		defaultOpen: false,
		closeOnEscape: true,
		closeOnOutsideClick: true
	};
	#props = { ...MenuCore.defaultProps };
	#input = null;
	get props() {
		return this.#props;
	}
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, MenuCore.defaultProps);
	}
	setInput(input) {
		this.#input = input;
	}
	getState() {
		const input = this.#input;
		const isSubmenu = input.isSubmenu;
		return {
			open: input.active,
			status: input.status,
			side: isSubmenu ? void 0 : this.#props.side,
			align: isSubmenu ? void 0 : this.#props.align,
			isSubmenu,
			...getTransitionFlags(input.status)
		};
	}
	getTriggerAttrs(state, contentId) {
		return {
			...!state.isSubmenu && { tabIndex: 0 },
			"aria-haspopup": "menu",
			"aria-expanded": state.open && state.status !== "ending" ? "true" : "false",
			"aria-controls": contentId
		};
	}
	getContentAttrs() {
		return {
			role: "menu",
			tabIndex: -1
		};
	}
	getPopupAttrs() {
		return { popover: "manual" };
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/buttons.js
var prefix$2 = "buttons.";
var playText = {
	key: `${prefix$2}play`,
	text: "Play"
};
var pauseText = {
	key: `${prefix$2}pause`,
	text: "Pause"
};
var replayText = {
	key: `${prefix$2}replay`,
	text: "Replay"
};
var muteText = {
	key: `${prefix$2}mute`,
	text: "Mute"
};
var unmuteText = {
	key: `${prefix$2}unmute`,
	text: "Unmute"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/mute-button/core.js
var MuteButtonCore = class MuteButtonCore {
	static defaultProps = {
		label: "",
		disabled: false
	};
	state = createState({
		muted: false,
		volumeLevel: "off",
		availability: "unavailable",
		hidden: true,
		label: ""
	});
	#props = { ...MuteButtonCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, MuteButtonCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		return state.muted ? unmuteText : muteText;
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": this.#props.disabled ? "true" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const availability = media.mutedAvailability;
		this.state.patch({
			muted: media.muted || media.volume === 0,
			volumeLevel: getVolumeLevel$1(media),
			availability,
			hidden: availability !== "available"
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	toggle(media) {
		if (this.#props.disabled || media.mutedAvailability !== "available") return;
		media.toggleMuted();
	}
};
function getVolumeLevel$1(media) {
	if (media.muted || media.volume === 0) return "off";
	if (media.volume < .5) return "low";
	if (media.volume < .75) return "medium";
	return "high";
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/mute-button/data.js
var MuteButtonDataAttrs = {
	muted: "data-muted",
	volumeLevel: "data-volume-level",
	availability: "data-availability",
	hidden: "data-hidden"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/pip.js
var prefix$1 = "pip.";
var enterText = {
	key: `${prefix$1}enter`,
	text: "Enter picture-in-picture"
};
var exitText = {
	key: `${prefix$1}exit`,
	text: "Exit picture-in-picture"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/pip-button/core.js
var PiPButtonCore = class PiPButtonCore {
	static defaultProps = {
		label: "",
		disabled: false
	};
	state = createState({
		pip: false,
		availability: "unavailable",
		disabled: true,
		hidden: true,
		label: ""
	});
	#props = { ...PiPButtonCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, PiPButtonCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		return state.pip ? exitText : enterText;
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const availability = media.pipAvailability;
		const actionable = media.pip || availability === "available";
		this.state.patch({
			pip: media.pip,
			availability,
			disabled: this.#props.disabled || !actionable,
			hidden: !actionable
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	async toggle(media) {
		this.setMedia(media);
		if (this.getState().disabled) return;
		return media.pip ? media.exitPictureInPicture() : media.requestPictureInPicture();
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/pip-button/data.js
var PiPButtonDataAttrs = {
	pip: "data-pip",
	availability: "data-availability",
	disabled: "data-disabled",
	hidden: "data-hidden"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/play-button/core.js
var PlayButtonCore = class PlayButtonCore {
	static defaultProps = {
		label: "",
		disabled: false
	};
	state = createState({
		paused: true,
		ended: false,
		started: false,
		label: ""
	});
	#props = { ...PlayButtonCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, PlayButtonCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		if (state.ended) return replayText;
		return state.paused ? playText : pauseText;
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": this.#props.disabled ? "true" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		this.state.patch({
			paused: media.paused,
			ended: media.ended,
			started: media.started
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	async toggle(media) {
		if (this.#props.disabled) return;
		if (media.paused || media.ended) return media.play();
		media.pause();
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/play-button/data.js
var PlayButtonDataAttrs = {
	paused: "data-paused",
	ended: "data-ended",
	started: "data-started"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/playback.js
var rateText = {
	key: `playback.rate`,
	text: "Playback rate {rate}"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/playback-rate-radio-group/core.js
function formatPlaybackRate(rate) {
	return `${rate}×`;
}
var PlaybackRateRadioGroupCore = class PlaybackRateRadioGroupCore {
	static defaultProps = {
		label: "",
		formatRate: formatPlaybackRate,
		disabled: false
	};
	state = createState({
		rate: 1,
		value: "1",
		options: [],
		disabled: true,
		hidden: true,
		availability: "unavailable",
		label: ""
	});
	#props = { ...PlaybackRateRadioGroupCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, PlaybackRateRadioGroupCore.defaultProps);
	}
	getLabel(state) {
		const custom = resolveLabel(this.#props.label, state);
		if (custom !== void 0) return custom;
		return playbackRateText;
	}
	getLabelParams(_state) {}
	getRateLabel(rate) {
		return this.#props.formatRate(rate);
	}
	getRateValue(rate) {
		return String(rate);
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const availability = media.playbackRates.length > 0 ? "available" : "unavailable";
		this.state.patch({
			rate: media.playbackRate,
			value: this.getRateValue(media.playbackRate),
			options: media.playbackRates.map((rate) => ({
				rate,
				value: this.getRateValue(rate),
				label: this.getRateLabel(rate),
				disabled: false
			})),
			disabled: this.#props.disabled || media.playbackRates.length === 0,
			hidden: availability === "unavailable",
			availability
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	select(media, rate) {
		if (this.#props.disabled) return;
		if (!media.playbackRates.includes(rate)) return;
		media.setPlaybackRate(rate);
	}
	selectValue(media, value) {
		const rate = media.playbackRates.find((candidate) => this.getRateValue(candidate) === value);
		if (isUndefined(rate)) return;
		this.select(media, rate);
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/playback-rate-radio-group/data.js
var PlaybackRateRadioGroupDataAttrs = {
	rate: "data-rate",
	disabled: "data-disabled",
	hidden: "data-hidden",
	availability: "data-availability"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/popover/core.js
var PopoverCore = class PopoverCore {
	static defaultProps = {
		side: "top",
		align: "center",
		modal: false,
		closeOnEscape: true,
		closeOnOutsideClick: true,
		open: false,
		defaultOpen: false,
		openOnHover: false,
		delay: 300,
		closeDelay: 0
	};
	#props = { ...PopoverCore.defaultProps };
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, PopoverCore.defaultProps);
	}
	#input = null;
	setInput(input) {
		this.#input = input;
	}
	getState() {
		const input = this.#input;
		return {
			open: input.active,
			status: input.status,
			side: this.#props.side,
			align: this.#props.align,
			modal: this.#props.modal,
			...getTransitionFlags(input.status)
		};
	}
	getTriggerAttrs(state, popupId) {
		return {
			"aria-expanded": state.open && state.status !== "ending" ? "true" : "false",
			"aria-haspopup": "dialog",
			"aria-controls": popupId
		};
	}
	getPopupAttrs(state) {
		return {
			popover: "manual",
			role: "dialog",
			"aria-modal": state.modal === true ? "true" : void 0
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/popover/data.js
var PopoverDataAttrs = {
	open: "data-open",
	side: "data-side",
	align: "data-align",
	...TransitionDataAttrs
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/popover/host.js
var POPUP_HOST_ATTR = "data-popup";
var POPUP_HOST_SELECTOR = `[${POPUP_HOST_ATTR}]`;
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/poster/core.js
var PosterCore = class {
	#media = null;
	#loadState = "none";
	setMedia(media) {
		this.#media = media;
	}
	setImageLoadState(loadState) {
		this.#loadState = loadState;
	}
	getState() {
		const media = this.#media;
		return {
			visible: !media.started,
			src: media.poster,
			loading: this.#loadState === "loading",
			loaded: this.#loadState === "loaded",
			error: this.#loadState === "error"
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/poster/data.js
var PosterDataAttrs = {
	visible: "data-visible",
	loading: "data-loading",
	loaded: "data-loaded",
	error: "data-error"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/quality-radio-group/core.js
var QUALITY_AUTO_VALUE = "auto";
var STANDARD_RENDITION_SIZES = [
	4320,
	2160,
	1440,
	1080,
	720,
	480,
	360,
	240
];
function formatBitrate(bitrate) {
	return bitrate >= 1e6 ? `${Math.round(bitrate / 1e5) / 10} Mbps` : `${Math.round(bitrate / 1e3)} kbps`;
}
function getWidescreenSize(width) {
	const size = Math.round(width * 9 / 16);
	return STANDARD_RENDITION_SIZES.includes(size) ? size : void 0;
}
function getRenditionSize(rendition) {
	const { width, height } = rendition;
	if (width && height) {
		if (width > height && width * 9 > height * 16) return getWidescreenSize(width) ?? height;
		return Math.min(width, height);
	}
	if (height) return height;
	if (width) return getWidescreenSize(width) ?? width;
}
function hasSameSize(rendition, renditions) {
	const size = getRenditionSize(rendition);
	return Boolean(size && renditions.some((other) => other !== rendition && getRenditionSize(other) === size));
}
function formatRenditionLabel(rendition) {
	const size = getRenditionSize(rendition);
	if (size) return `${size}p`;
	if (rendition.bitrate) return formatBitrate(rendition.bitrate);
	return qualityText;
}
function formatRenditionBadge(rendition, renditions = []) {
	if (!getRenditionSize(rendition) || !rendition.bitrate || !hasSameSize(rendition, renditions)) return void 0;
	return formatBitrate(rendition.bitrate);
}
function formatRenditionTier(rendition) {
	const size = getRenditionSize(rendition);
	if (!size) return void 0;
	if (size >= 4320) return "8K";
	if (size >= 2160) return "4K";
	if (size >= 1080) return "HD";
}
function getRenditionValue(rendition, index) {
	return rendition.id || String(index);
}
function isSameRendition(a, b) {
	if (a.id !== void 0 || b.id !== void 0) return a.id === b.id;
	return a.width === b.width && a.height === b.height && a.bitrate === b.bitrate && a.frameRate === b.frameRate && a.codec === b.codec;
}
var QualityRadioGroupCore = class QualityRadioGroupCore {
	static defaultProps = {
		label: "",
		formatRendition: formatRenditionLabel,
		disabled: false
	};
	state = createState({
		options: [{
			value: QUALITY_AUTO_VALUE,
			label: autoText,
			disabled: false
		}],
		value: QUALITY_AUTO_VALUE,
		disabled: true,
		hidden: true,
		availability: "unavailable",
		label: ""
	});
	#props = { ...QualityRadioGroupCore.defaultProps };
	#media = null;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, QualityRadioGroupCore.defaultProps);
	}
	getLabel(state) {
		const label = resolveLabel(this.#props.label, state);
		if (label) return label;
		return qualityText;
	}
	getRenditionLabel(rendition) {
		if (this.#props.formatRendition !== QualityRadioGroupCore.defaultProps.formatRendition) return this.#props.formatRendition(rendition);
		return formatRenditionLabel(rendition);
	}
	getRenditionBadge(rendition, renditions = []) {
		if (this.#props.formatRendition !== QualityRadioGroupCore.defaultProps.formatRendition) return void 0;
		return formatRenditionBadge(rendition, renditions);
	}
	getRenditionTier(rendition) {
		if (this.#props.formatRendition !== QualityRadioGroupCore.defaultProps.formatRendition) return void 0;
		return formatRenditionTier(rendition);
	}
	getRenditionValue(rendition, index) {
		return getRenditionValue(rendition, index);
	}
	getAttrs(state) {
		return {
			"aria-label": this.getLabel(state),
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		};
	}
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const media = this.#media;
		const selectedIndex = media.videoRenditionList.findIndex((rendition) => rendition.selected);
		const availability = media.videoRenditionList.length > 1 ? "available" : "unavailable";
		const toOption = (rendition, index) => {
			const tier = this.getRenditionTier(rendition);
			const badge = this.getRenditionBadge(rendition, media.videoRenditionList);
			return {
				value: this.getRenditionValue(rendition, index),
				label: this.getRenditionLabel(rendition),
				disabled: false,
				...tier && { tier },
				...badge && { badge }
			};
		};
		const activeIndex = media.activeVideoRendition === null ? -1 : media.videoRenditionList.findIndex((rendition) => isSameRendition(rendition, media.activeVideoRendition));
		const active = media.activeVideoRendition && activeIndex !== -1 ? toOption(media.activeVideoRendition, activeIndex) : void 0;
		const autoOption = {
			value: QUALITY_AUTO_VALUE,
			label: selectedIndex === -1 && active ? autoWithLabelText : autoText,
			disabled: false,
			...selectedIndex === -1 && active && { labelParams: { label: resolveText(active.label) } }
		};
		this.state.patch({
			options: [autoOption, ...media.videoRenditionList.map(toOption)],
			value: selectedIndex === -1 ? QUALITY_AUTO_VALUE : this.getRenditionValue(media.videoRenditionList[selectedIndex], selectedIndex),
			disabled: this.#props.disabled || availability === "unavailable",
			hidden: availability === "unavailable",
			availability
		});
		this.state.patch({ label: resolveText(this.getLabel(this.state.current)) });
		return this.state.current;
	}
	select(media, value) {
		if (this.#props.disabled) return;
		if (value === "auto") {
			media.selectVideoRendition(value);
			return;
		}
		if (!media.videoRenditionList.some((rendition, index) => this.getRenditionValue(rendition, index) === value)) return;
		media.selectVideoRendition(value);
	}
	selectValue(media, value) {
		this.select(media, value);
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/quality-radio-group/data.js
var QualityRadioGroupDataAttrs = {
	value: "data-quality",
	disabled: "data-disabled",
	hidden: "data-hidden",
	availability: "data-availability"
};
//#endregion
//#region node_modules/@videojs/utils/dist/time/format.js
var durationFormatters = new Map();
function createDurationFormatter(style, hoursDisplay, locale) {
	if (style === "digital") {
		const number = new Intl.NumberFormat(locale, { useGrouping: false });
		const padded = new Intl.NumberFormat(locale, {
			minimumIntegerDigits: 2,
			useGrouping: false
		});
		return { format: (duration) => {
			const body = `${padded.format(duration.minutes ?? 0)}:${padded.format(duration.seconds ?? 0)}`;
			return hoursDisplay === "always" || duration.hours !== void 0 ? `${number.format(duration.hours ?? 0)}:${body}` : body;
		} };
	}
	const units = [
		["hours", new Intl.NumberFormat(locale, {
			style: "unit",
			unit: "hour",
			unitDisplay: style
		})],
		["minutes", new Intl.NumberFormat(locale, {
			style: "unit",
			unit: "minute",
			unitDisplay: style
		})],
		["seconds", new Intl.NumberFormat(locale, {
			style: "unit",
			unit: "second",
			unitDisplay: style
		})]
	];
	const list = new Intl.ListFormat(locale, {
		type: "unit",
		style
	});
	return { format: (duration) => list.format(units.filter(([unit]) => duration[unit] !== void 0).map(([unit, formatter]) => formatter.format(duration[unit] ?? 0))) };
}
function localeCacheKey$1(locale) {
	if (locale === void 0) return "";
	return Array.isArray(locale) ? locale.join(":") : locale;
}
function getDurationFormatter(locale, style = "long", hoursDisplay) {
	const key = `${localeCacheKey$1(locale)}:${style}:${hoursDisplay ?? ""}`;
	let formatter = durationFormatters.get(key);
	if (!formatter) {
		formatter = createDurationFormatter(style, hoursDisplay, locale);
		durationFormatters.set(key, formatter);
	}
	return formatter;
}
function isValidTime(value) {
	return isNumber(value) && Number.isFinite(value);
}
function formatTime(seconds, guide, options) {
	if (!isValidTime(seconds)) return "0:00";
	const negative = seconds < 0;
	const totalSeconds = Math.floor(Math.abs(seconds));
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor(totalSeconds % 3600 / 60);
	const secondsPart = totalSeconds % 60;
	const guideSeconds = isValidTime(guide ?? 0) ? Math.abs(guide ?? 0) : 0;
	const guideHours = Math.floor(guideSeconds / 3600);
	const guideMinutes = Math.floor(guideSeconds / 60 % 60);
	const showHours = hours > 0 || guideHours > 0;
	const padMinutes = showHours || guideMinutes >= 10;
	const duration = showHours ? {
		hours,
		minutes,
		seconds: secondsPart
	} : {
		minutes,
		seconds: secondsPart
	};
	const { locale = "en" } = options ?? {};
	let body = getDurationFormatter(locale, "digital", showHours ? "always" : "auto").format(duration);
	if (!padMinutes) {
		const zero = new Intl.NumberFormat(locale, { useGrouping: false }).format(0);
		body = body.replace(new RegExp(`^${zero}(?=\\p{Nd}\\D)`, "u"), "");
	}
	return `${negative ? "-" : ""}${body}`;
}
function secondsToIsoDuration(seconds) {
	if (!isValidTime(seconds)) return "PT0S";
	const positiveSeconds = Math.abs(seconds);
	const h = Math.floor(positiveSeconds / 3600);
	const m = Math.floor(positiveSeconds / 60 % 60);
	const s = Math.floor(positiveSeconds % 60);
	let duration = "PT";
	if (h > 0) duration += `${h}H`;
	if (m > 0) duration += `${m}M`;
	if (s > 0 || duration === "PT") duration += `${s}S`;
	return duration;
}
function formatTimeAsPhrase(seconds, options) {
	if (!isValidTime(seconds)) return "";
	const { locale = "en", style = "long", formatRemaining } = options ?? {};
	const negative = seconds < 0;
	const totalSeconds = Math.floor(Math.abs(seconds));
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor(totalSeconds % 3600 / 60);
	const secondsPart = totalSeconds % 60;
	const record = {};
	if (hours > 0) record.hours = hours;
	if (minutes > 0) record.minutes = minutes;
	if (secondsPart > 0 || hours === 0 && minutes === 0) record.seconds = secondsPart;
	const body = getDurationFormatter(locale, style).format(record);
	if (negative) {
		if (formatRemaining) return formatRemaining(body);
		if (isDefaultLocale(locale)) return `${body} remaining`;
		return body;
	}
	return body;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/seek-indicator/status.js
function isSeekIndicatorAction(action) {
	return action === "seekStep" || action === "seekToPercent";
}
function formatCurrentTime(snapshot) {
	return formatTime(snapshot.currentTime ?? 0, snapshot.duration);
}
function getSeekIndicatorDisplayValue(state) {
	return state.value ?? state.currentTime;
}
function getSeekToPercent(event) {
	if (event.value !== void 0) return clamp(event.value, 0, 100);
	if (!event.key || event.key < "0" || event.key > "9") return null;
	return Number(event.key) * 10;
}
function getSeekDirection(event, snapshot) {
	if (event.action === "seekStep" && event.value !== void 0) {
		if (event.value > 0) return "forward";
		if (event.value < 0) return "backward";
	}
	if (event.action === "seekToPercent") {
		const percent = getSeekToPercent(event);
		if (percent === null || snapshot.duration === void 0 || snapshot.duration <= 0) return null;
		const targetTime = percent / 100 * snapshot.duration;
		const currentTime = snapshot.currentTime ?? 0;
		if (targetTime > currentTime) return "forward";
		if (targetTime < currentTime) return "backward";
	}
	return null;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/seek-indicator/core.js
var INITIAL_STATE$2 = {
	open: false,
	generation: 0,
	direction: null,
	count: 0,
	seekTotal: 0,
	value: null,
	currentTime: "0:00",
	transitionStarting: false,
	transitionEnding: false
};
var SeekIndicatorCore = class {
	state = createState({ ...INITIAL_STATE$2 });
	#props = {};
	#originTime = null;
	#close = new IndicatorCloseController(() => {
		this.#originTime = null;
		this.state.patch({
			open: false,
			direction: null,
			count: 0,
			seekTotal: 0,
			value: null
		});
	}, () => getIndicatorCloseDelay(this.#props));
	setProps(props) {
		this.#props = props;
	}
	destroy() {
		this.#close.destroy();
	}
	close() {
		this.#close.close();
	}
	processEvent(event, snapshot) {
		if (!isSeekIndicatorAction(event.action)) return false;
		const current = this.state.current;
		const direction = getSeekDirection(event, snapshot);
		const rapidRepeat = current.open && event.action === "seekStep" && current.direction === direction;
		if (!rapidRepeat) this.#originTime = snapshot.currentTime ?? null;
		const value = this.#getEffectiveSeekValue(event, snapshot, rapidRepeat);
		const seekTotal = rapidRepeat ? current.seekTotal + Math.abs(value) : Math.abs(value);
		this.state.patch({
			open: true,
			generation: current.generation + 1,
			direction,
			count: rapidRepeat ? current.count + 1 : 1,
			seekTotal,
			value: event.action === "seekStep" && seekTotal > 0 ? `${seekTotal}s` : null,
			currentTime: formatCurrentTime(snapshot)
		});
		this.#close.arm();
		return true;
	}
	#getEffectiveSeekValue(event, snapshot, rapidRepeat) {
		if (event.action !== "seekStep" || event.value === void 0) return 0;
		if (!rapidRepeat || this.#originTime === null) return event.value;
		const originTime = this.#originTime;
		const duration = snapshot.duration ?? Infinity;
		const currentTotal = this.state.current.seekTotal;
		const step = Math.abs(event.value);
		return (event.value < 0 ? Math.max(0, originTime - currentTotal) : Math.max(0, duration - originTime - currentTotal)) >= step ? event.value : 0;
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/seek-indicator/data.js
var SeekIndicatorDataAttrs = {
	open: "data-open",
	direction: "data-direction",
	transitionStarting: "data-starting-style",
	transitionEnding: "data-ending-style"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/slider/core.js
var SliderCore = class SliderCore {
	static defaultProps = {
		label: "",
		step: 1,
		largeStep: 10,
		orientation: "horizontal",
		disabled: false,
		thumbAlignment: "center",
		value: 0,
		min: 0,
		max: 100
	};
	static defaultInput = {
		pointerPercent: 0,
		dragPercent: 0,
		dragging: false,
		pointing: false,
		focused: false
	};
	#props = { ...SliderCore.defaultProps };
	#input = { ...SliderCore.defaultInput };
	get props() {
		return this.#props;
	}
	get input() {
		return this.#input;
	}
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, SliderCore.defaultProps);
	}
	setInput(input) {
		this.#input = input;
	}
	getSliderState(value) {
		const { orientation, disabled, thumbAlignment } = this.#props;
		const { pointerPercent, dragging, pointing, focused } = this.#input;
		return {
			value,
			fillPercent: this.percentFromValue(value),
			pointerPercent,
			dragging,
			pointing,
			interactive: dragging || pointing || focused,
			orientation,
			disabled,
			thumbAlignment
		};
	}
	getLabel(state) {
		return resolveLabel(this.#props.label, state) || "";
	}
	getAttrs(state) {
		return {
			role: "slider",
			tabIndex: state.disabled ? -1 : 0,
			autoComplete: "off",
			"aria-label": this.getLabel(state),
			"aria-valuemin": this.#props.min,
			"aria-valuemax": this.#props.max,
			"aria-valuenow": state.value,
			"aria-orientation": state.orientation,
			"aria-disabled": state.disabled ? "true" : void 0
		};
	}
	valueFromPercent(percent) {
		const { min, max, step } = this.#props;
		return roundToStep(clamp(min + percent / 100 * (max - min), min, max), step, min);
	}
	rawValueFromPercent(percent) {
		const { min, max } = this.#props;
		return clamp(min + percent / 100 * (max - min), min, max);
	}
	percentFromValue(value) {
		const { min, max } = this.#props;
		return toPercent(value, min, max);
	}
	getStepPercent() {
		const { step, min, max } = this.#props;
		const range = max - min;
		return range > 0 ? step / range * 100 : 0;
	}
	getLargeStepPercent() {
		const { largeStep, min, max } = this.#props;
		const range = max - min;
		return range > 0 ? largeStep / range * 100 : 0;
	}
	adjustPercentForAlignment(rawPercent, thumbSize, trackSize) {
		if (this.#props.thumbAlignment === "center" || trackSize === 0) return rawPercent;
		const thumbHalf = thumbSize / trackSize * 100 / 2;
		const minPercent = thumbHalf;
		const maxPercent = 100 - thumbHalf;
		return minPercent + rawPercent / 100 * (maxPercent - minPercent);
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/slider/data.js
var SliderDataAttrs = {
	dragging: "data-dragging",
	pointing: "data-pointing",
	interactive: "data-interactive",
	orientation: "data-orientation",
	disabled: "data-disabled"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/slider/segments.js
var SliderSegmentsCore = class {
	getGeometry(input) {
		const { ranges, min, max, orientation } = input;
		const domain = max - min;
		if (!Number.isFinite(domain) || domain <= 0) return [];
		const valid = ranges.filter((segment) => {
			const size = (segment.end - segment.start) / domain;
			const offset = (segment.start - min) / domain;
			return Number.isFinite(size) && Number.isFinite(offset) && size > 0;
		});
		return valid.map((segment, index) => {
			const offset = (segment.start - min) / domain;
			const size = (segment.end - segment.start) / domain;
			const segmentSize = `${size * 100}%`;
			return {
				...segment,
				index,
				last: index === valid.length - 1,
				orientation,
				width: orientation === "horizontal" ? segmentSize : void 0,
				height: orientation === "vertical" ? segmentSize : void 0,
				startPercent: `${offset * 100}%`,
				endPercent: `${(offset + size) * 100}%`
			};
		});
	}
	getState(segment, slider, pointerValue) {
		const { last, ...geometry } = segment;
		const contains = (value) => value >= segment.start && (value < segment.end || last && value === segment.end);
		const active = contains(slider.value);
		const pointing = slider.pointing && contains(pointerValue);
		const dragging = slider.dragging && contains(pointerValue);
		const focused = slider.interactive && !slider.pointing && !slider.dragging;
		return {
			...geometry,
			fillPercent: toPercent(slider.value, segment.start, segment.end),
			active,
			pointing,
			dragging,
			highlighted: segment.highlight !== false && pointing,
			interactive: pointing || dragging || focused && active
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/status-announcer/labels.js
var DEFAULT_STATUS_ANNOUNCER_LABELS = {
	...DEFAULT_INPUT_INDICATOR_LABELS,
	volumeWithValue: (value) => translateText(valueText, { value }),
	seekedTo: (time) => translateText(seekedToText, { time: formatTimeAsPhrase(time) }),
	playbackRate: (rate) => translateText(rateText, { rate })
};
function createStatusAnnouncerLabels(translator, locale = "en") {
	return {
		...createInputIndicatorLabels(translator),
		volumeWithValue: (value) => translator(valueText, { value }),
		seekedTo: (time) => translator(seekedToText, { time: formatTimeAsPhrase(time, { locale }) }),
		playbackRate: (rate) => translator(rateText, { rate })
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/volume-indicator/status.js
function isVolumeIndicatorAction(action) {
	return action === "toggleMuted" || action === "volumeStep";
}
function getVolumeLevel(volume) {
	if (volume <= 0) return "off";
	return volume <= .5 ? "low" : "high";
}
function formatVolumeValue(volume) {
	return `${Math.round(clamp(volume, 0, 1) * 100)}%`;
}
function getVolumeIndicatorDisplayValue(state) {
	return state.value ?? "";
}
function predictVolumeActionOutcome(event, snapshot) {
	const muted = snapshot.muted === true;
	const snapshotVolume = snapshot.volume ?? 0;
	if (event.action === "toggleMuted") return {
		snapshotVolume,
		nextMuted: !muted,
		nextVolume: snapshotVolume
	};
	if (event.action === "volumeStep") {
		const nextVolume = clamp(snapshotVolume + (event.value ?? 0), 0, 1);
		return {
			snapshotVolume,
			nextMuted: muted && nextVolume <= 0,
			nextVolume
		};
	}
	return {
		snapshotVolume,
		nextMuted: muted,
		nextVolume: snapshotVolume
	};
}
function deriveVolumeStatus(event, snapshot, labels = DEFAULT_INPUT_INDICATOR_LABELS, cachedPrediction) {
	const prediction = cachedPrediction ?? predictVolumeActionOutcome(event, snapshot);
	const level = prediction.nextMuted ? "off" : getVolumeLevel(prediction.nextVolume);
	const value = prediction.nextMuted ? "0%" : formatVolumeValue(prediction.nextVolume);
	return {
		status: level === "off" ? "volume-off" : level === "low" ? "volume-low" : "volume-high",
		label: level === "off" ? labels.muted : labels.volume,
		value,
		volumeLevel: level
	};
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/status-announcer/status.js
function deriveStatusAnnouncement(previous, snapshot, labels = DEFAULT_STATUS_ANNOUNCER_LABELS) {
	const announcements = [];
	if (hasChanged(previous.paused, snapshot.paused)) announcements.push(snapshot.paused ? labels.paused : labels.playing);
	if (hasChanged(previous.subtitlesShowing, snapshot.subtitlesShowing) && snapshot.subtitlesAvailable !== false) announcements.push(snapshot.subtitlesShowing ? labels.captionsOn : labels.captionsOff);
	if (hasChanged(previous.fullscreen, snapshot.fullscreen)) announcements.push(snapshot.fullscreen ? labels.fullscreen : labels.exitFullscreen);
	if (hasChanged(previous.pip, snapshot.pip)) announcements.push(snapshot.pip ? labels.pictureInPicture : labels.exitPictureInPicture);
	if (hasChanged(previous.playbackRate, snapshot.playbackRate)) announcements.push(labels.playbackRate(`${snapshot.playbackRate}×`));
	return announcements.length > 0 ? announcements.join(". ") : null;
}
function deriveVolumeAnnouncement(previous, snapshot, labels = DEFAULT_STATUS_ANNOUNCER_LABELS) {
	if (!hasChanged(previous.volume, snapshot.volume) && !hasChanged(previous.muted, snapshot.muted)) return null;
	const volume = snapshot.volume ?? previous.volume;
	const muted = snapshot.muted ?? previous.muted;
	if (volume === void 0 && muted === void 0) return null;
	return muted || (volume ?? 0) <= 0 ? labels.muted : labels.volumeWithValue(formatVolumeValue(volume ?? 0));
}
function hasChanged(previous, next) {
	return previous !== void 0 && next !== void 0 && !Object.is(previous, next);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/status-announcer/core.js
var ANNOUNCEMENT_DEBOUNCE = 200;
var StatusAnnouncerCore = class {
	state = createState({
		generation: 0,
		label: null
	});
	#props = {};
	#snapshot = null;
	#seekStartTime = null;
	#seekTargetTime = null;
	#timer = null;
	#close = new IndicatorCloseController(() => this.state.patch({ label: null }), () => getIndicatorCloseDelay(this.#props));
	setProps(props) {
		this.#props = props;
	}
	resetSnapshot() {
		this.#snapshot = null;
		this.#seekStartTime = null;
		this.#seekTargetTime = null;
		this.#clearTimer();
		this.#close.close();
	}
	destroy() {
		this.#clearTimer();
		this.#close.destroy();
	}
	processSnapshot(snapshot) {
		const previous = this.#snapshot;
		this.#snapshot = snapshot;
		if (!previous) return false;
		const labels = this.#getLabels();
		const statusLabel = deriveStatusAnnouncement(previous, snapshot, labels);
		const statusHandled = statusLabel !== null && this.#announce(statusLabel);
		const seekHandled = this.#processSeekSnapshot(previous, snapshot, labels, statusHandled);
		const volumeHandled = this.#processVolumeSnapshot(previous, snapshot, labels, statusHandled || seekHandled);
		return statusHandled || seekHandled || volumeHandled;
	}
	#getLabels() {
		return {
			...DEFAULT_STATUS_ANNOUNCER_LABELS,
			...this.#props.labels
		};
	}
	#announce(label) {
		this.#clearTimer();
		this.state.patch({
			generation: this.state.current.generation + 1,
			label
		});
		this.#close.arm();
		return true;
	}
	#processVolumeSnapshot(previous, snapshot, labels, alreadyHandled) {
		const label = deriveVolumeAnnouncement(previous, snapshot, labels);
		if (label === null || alreadyHandled || !this.#shouldAnnounce()) return false;
		this.#schedule(label);
		return true;
	}
	#processSeekSnapshot(previous, snapshot, labels, alreadyHandled) {
		if (previous.seeking !== true && snapshot.seeking === true) {
			this.#seekStartTime = previous.currentTime ?? null;
			this.#seekTargetTime = snapshot.currentTime ?? null;
			this.#clearTimer();
			return false;
		}
		if (snapshot.seeking === true) {
			this.#seekTargetTime = snapshot.currentTime ?? this.#seekTargetTime;
			return false;
		}
		if (previous.seeking !== true || snapshot.seeking !== false) return false;
		const targetTime = snapshot.currentTime ?? this.#seekTargetTime;
		const startTime = this.#seekStartTime;
		this.#seekStartTime = null;
		this.#seekTargetTime = null;
		if (targetTime === void 0 || targetTime === null || Object.is(targetTime, startTime)) return false;
		if (alreadyHandled || !this.#shouldAnnounce()) return false;
		this.#schedule(labels.seekedTo(targetTime));
		return true;
	}
	#schedule(label) {
		this.#clearTimer();
		this.#timer = setTimeout(() => {
			this.#timer = null;
			if (!this.#shouldAnnounce()) return;
			this.#announce(label);
		}, ANNOUNCEMENT_DEBOUNCE);
	}
	#shouldAnnounce() {
		return this.#props.shouldAnnounce?.() !== false;
	}
	#clearTimer() {
		if (this.#timer === null) return;
		clearTimeout(this.#timer);
		this.#timer = null;
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/status-indicator/status.js
function deriveStatus(event, snapshot, labels = DEFAULT_INPUT_INDICATOR_LABELS) {
	switch (event.action) {
		case "togglePaused": {
			const paused = snapshot.paused !== void 0 ? !snapshot.paused : true;
			return {
				status: paused ? "pause" : "play",
				label: paused ? labels.paused : labels.playing,
				value: null
			};
		}
		case "toggleMuted":
		case "volumeStep": return deriveVolumeStatus(event, snapshot, labels);
		case "toggleSubtitles": {
			if (snapshot.subtitlesAvailable === false) return null;
			const showing = snapshot.subtitlesShowing !== void 0 ? !snapshot.subtitlesShowing : true;
			return {
				status: showing ? "captions-on" : "captions-off",
				label: showing ? labels.captionsOn : labels.captionsOff,
				value: null
			};
		}
		case "toggleFullscreen": {
			const fullscreen = snapshot.fullscreen !== void 0 ? !snapshot.fullscreen : true;
			return {
				status: fullscreen ? "fullscreen" : "exit-fullscreen",
				label: fullscreen ? labels.fullscreen : labels.exitFullscreen,
				value: null
			};
		}
		case "togglePictureInPicture": {
			const pip = snapshot.pip !== void 0 ? !snapshot.pip : true;
			return {
				status: pip ? "pip" : "exit-pip",
				label: pip ? labels.pictureInPicture : labels.exitPictureInPicture,
				value: null
			};
		}
		default: return null;
	}
}
function getStatusIndicatorDisplayValue(state) {
	return state.value ?? state.label ?? "";
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/status-indicator/core.js
var INITIAL_STATE$1 = {
	open: false,
	generation: 0,
	status: null,
	label: null,
	value: null,
	transitionStarting: false,
	transitionEnding: false
};
var StatusIndicatorCore = class {
	state = createState({ ...INITIAL_STATE$1 });
	#props = {};
	#close = new IndicatorCloseController(() => this.state.patch({
		open: false,
		status: null,
		label: null,
		value: null
	}), () => getIndicatorCloseDelay(this.#props));
	setProps(props) {
		this.#props = props;
	}
	destroy() {
		this.#close.destroy();
	}
	close() {
		this.#close.close();
	}
	processEvent(event, snapshot) {
		if (!isInputActionIncluded(event.action, this.#props.actions)) return false;
		const details = deriveStatus(event, snapshot, {
			...DEFAULT_INPUT_INDICATOR_LABELS,
			...this.#props.labels
		});
		if (!details) return false;
		this.state.patch({
			open: true,
			generation: this.state.current.generation + 1,
			status: details.status,
			label: details.label,
			value: details.value
		});
		this.#close.arm();
		return true;
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/status-indicator/data.js
var StatusIndicatorDataAttrs = {
	open: "data-open",
	status: "data-status",
	transitionStarting: "data-starting-style",
	transitionEnding: "data-ending-style"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/thumbnail/data.js
var ThumbnailDataAttrs = {
	loading: "data-loading",
	error: "data-error",
	hidden: "data-hidden"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/thumbnail/media-fragment.js
function parseMediaFragment(text, baseURL) {
	const parts = text.trim().split("#");
	const rawURL = parts[0] ?? "";
	const hash = parts[1];
	const url = baseURL ? new URL(rawURL, baseURL).href : rawURL;
	if (!hash) return { url };
	const eqIndex = hash.indexOf("=");
	if (eqIndex === -1) return { url };
	const keys = hash.slice(0, eqIndex);
	const values = hash.slice(eqIndex + 1).split(",").map(Number);
	const data = {};
	for (let i = 0; i < keys.length; i++) {
		const key = keys[i];
		const value = values[i];
		if (key && isNumber(value) && !Number.isNaN(value)) data[key] = value;
	}
	const result = { url };
	if (isNumber(data.w)) result.width = data.w;
	if (isNumber(data.h)) result.height = data.h;
	if (isNumber(data.x) && isNumber(data.y)) result.coords = {
		x: data.x,
		y: data.y
	};
	return result;
}
function mapCuesToThumbnails(cues, baseURL) {
	const images = [];
	for (const cue of cues) {
		const fragment = parseMediaFragment(cue.text, baseURL);
		const image = {
			url: fragment.url,
			startTime: cue.startTime,
			endTime: cue.endTime
		};
		if (fragment.width) image.width = fragment.width;
		if (fragment.height) image.height = fragment.height;
		if (fragment.coords) image.coords = fragment.coords;
		images.push(image);
	}
	return images;
}
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/time.js
var prefix = "time.";
var currentText = {
	key: `${prefix}current`,
	text: "Current time"
};
var durationText = {
	key: `${prefix}duration`,
	text: "Duration"
};
var remainingText = {
	key: `${prefix}remaining`,
	text: "Remaining"
};
var elapsedSuffixText = {
	key: `${prefix}elapsedSuffix`,
	text: "{duration} elapsed"
};
var durationSuffixText = {
	key: `${prefix}durationSuffix`,
	text: "{duration} duration"
};
var remainingSuffixText = {
	key: `${prefix}remainingSuffix`,
	text: "{duration} remaining"
};
var showElapsedText = {
	key: `${prefix}showElapsed`,
	text: "Show elapsed time, {duration}."
};
var showDurationText = {
	key: `${prefix}showDuration`,
	text: "Show duration, {duration}."
};
var showRemainingText = {
	key: `${prefix}showRemaining`,
	text: "Show remaining time, {duration}."
};
var toggleElapsedText = {
	key: `${prefix}toggleElapsed`,
	text: "Toggle between elapsed and remaining time."
};
var toggleDurationText = {
	key: `${prefix}toggleDuration`,
	text: "Toggle between duration and remaining time."
};
var positionText = {
	key: `${prefix}position`,
	text: "{current} of {duration}"
};
var unknownText = {
	key: `${prefix}unknown`,
	text: "Media not loaded, unknown time."
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/time/core.js
var TOGGLE_LABELS = {
	current: showElapsedText,
	duration: showDurationText,
	remaining: showRemainingText
};
var DEFAULT_LABELS = {
	current: currentText,
	duration: durationText,
	remaining: remainingText
};
var TOGGLE_DESCRIPTIONS = {
	current: toggleElapsedText,
	duration: toggleDurationText,
	remaining: toggleDurationText
};
var TimeCore = class TimeCore {
	static defaultProps = {
		type: "current",
		negativeSign: "-",
		label: "",
		toggle: false
	};
	#props = { ...TimeCore.defaultProps };
	#media = null;
	#formatLocale;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, TimeCore.defaultProps);
	}
	setMedia(media) {
		this.#media = media;
	}
	setFormatLocale(locale) {
		this.#formatLocale = locale;
	}
	#getSeconds() {
		const media = this.#media;
		const duration = getTimeRangeEnd(media);
		const { type } = this.#props;
		switch (type) {
			case "current": return media.currentTime;
			case "duration": return duration;
			case "remaining": return media.currentTime - duration;
			default: return 0;
		}
	}
	#getText() {
		const media = this.#media;
		const seconds = this.#getSeconds();
		const duration = getTimeRangeEnd(media);
		const options = this.#formatLocale === void 0 ? void 0 : { locale: this.#formatLocale };
		return formatTime(Math.abs(seconds), duration, options);
	}
	#getPhrase() {
		const { type } = this.#props;
		const seconds = this.#getSeconds();
		if (type === "remaining") return formatTimeAsPhrase(seconds < 0 ? seconds : -Math.abs(seconds));
		return formatTimeAsPhrase(seconds);
	}
	#getDatetime() {
		const seconds = this.#getSeconds();
		return secondsToIsoDuration(Math.abs(seconds));
	}
	#getToggleType(type, currentType) {
		if (type === "current") return currentType === "remaining" ? "current" : "remaining";
		return currentType === "duration" ? "remaining" : "duration";
	}
	getLabel(state, type = this.#props.type) {
		const custom = resolveLabel(this.#props.label, state);
		if (custom !== void 0) return custom;
		if (state.disabled || state.unavailable) return unknownText;
		if (!this.#props.toggle) return DEFAULT_LABELS[this.#props.type];
		return TOGGLE_LABELS[this.#getToggleType(type, state.type)];
	}
	getLabelParams(state) {
		if (resolveLabel(this.#props.label, state) !== void 0 || state.disabled || !this.#props.toggle) return void 0;
		const options = this.#formatLocale === void 0 ? void 0 : { locale: this.#formatLocale };
		const duration = formatTimeAsPhrase(Math.abs(state.seconds), options);
		switch (state.type) {
			case "current": return { duration: `${duration} elapsed` };
			case "duration": return { duration: `${duration} duration` };
			case "remaining": return { duration: `${duration} remaining` };
		}
	}
	getDescription(state, type = this.#props.type) {
		return this.#props.toggle && !state.disabled ? TOGGLE_DESCRIPTIONS[type] : void 0;
	}
	getAttrs(state, type = this.#props.type) {
		return {
			"aria-label": this.getLabel(state, type),
			"aria-description": this.getDescription(state, type),
			"aria-disabled": this.#props.toggle && state.disabled ? "true" : void 0,
			role: this.#props.toggle ? "button" : void 0,
			tabIndex: this.#props.toggle ? state.disabled ? -1 : 0 : void 0
		};
	}
	getState() {
		const seconds = this.#getSeconds();
		const unavailable = !hasTimeRange(this.#media);
		return {
			type: this.#props.type,
			disabled: this.#props.toggle && unavailable,
			unavailable: !this.#props.toggle && unavailable,
			seconds,
			negative: this.#props.type === "remaining" && seconds < 0,
			text: this.#getText(),
			phrase: this.#getPhrase(),
			datetime: this.#getDatetime()
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/time/data.js
var TimeDataAttrs = {
	type: "data-type",
	disabled: "data-disabled",
	unavailable: "data-unavailable"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/slider.js
var seekText = {
	key: `slider.seek`,
	text: "Seek"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/time-slider/core.js
var TimeSliderCore = class TimeSliderCore extends SliderCore {
	static defaultProps = {
		...SliderCore.defaultProps,
		label: "",
		changeThrottle: 100,
		pauseOnDrag: false
	};
	#props = { ...TimeSliderCore.defaultProps };
	#media = null;
	#formatLocale;
	#wasPlayingBeforeDrag = false;
	constructor(props) {
		super();
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, TimeSliderCore.defaultProps);
		super.setProps({
			...props,
			min: 0
		});
	}
	setMedia(media) {
		this.#media = media;
	}
	setFormatLocale(locale) {
		this.#formatLocale = locale;
	}
	getState() {
		const media = this.#media;
		const { currentTime, seeking, buffered } = media;
		const duration = getTimeRangeEnd(media);
		super.setProps({
			...this.#props,
			disabled: this.#props.disabled || !hasTimeRange(media),
			min: 0,
			max: duration
		});
		const base = super.getSliderState(currentTime);
		const bufferPercent = toPercent(buffered.length > 0 ? buffered[buffered.length - 1][1] : 0, 0, duration);
		return {
			...base,
			currentTime,
			duration,
			seeking,
			bufferPercent
		};
	}
	getLabel(state) {
		return super.getLabel(state) || seekText;
	}
	#announceValue(state) {
		return state.dragging ? this.rawValueFromPercent(state.pointerPercent) : state.value;
	}
	#formatTimeAsPhrase(seconds) {
		return this.#formatLocale === void 0 ? formatTimeAsPhrase(seconds) : formatTimeAsPhrase(seconds, { locale: this.#formatLocale });
	}
	getValueText(state) {
		if (state.duration <= 0) return unknownText;
		return Number.isFinite(state.duration) ? positionText : this.getValueTextParams(state).current;
	}
	getValueTextParams(state) {
		const current = this.#formatTimeAsPhrase(this.#announceValue(state));
		if (!Number.isFinite(state.duration)) return { current };
		return {
			current,
			duration: this.#formatTimeAsPhrase(state.duration)
		};
	}
	startDrag(playback) {
		this.#wasPlayingBeforeDrag = false;
		if (this.#props.pauseOnDrag && playback && !playback.paused) {
			this.#wasPlayingBeforeDrag = true;
			playback.pause();
		}
	}
	endDrag(playback) {
		if (this.#wasPlayingBeforeDrag) playback?.play().catch(() => {});
		this.#wasPlayingBeforeDrag = false;
	}
	getAttrs(state) {
		const base = super.getAttrs(state);
		const announceValue = this.#announceValue(state);
		return {
			...base,
			"aria-valuenow": announceValue,
			"aria-valuetext": this.getValueText(state)
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/time-slider/data.js
var TimeSliderDataAttrs = {
	...SliderDataAttrs,
	seeking: "data-seeking"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/time-slider/chapters/core.js
var cueKeys = new WeakMap();
var cueKey = 0;
function getCueKey(cue) {
	let key = cueKeys.get(cue);
	if (!key) {
		const id = cue.id;
		key = `cue-${typeof id === "string" && id ? `${id}-` : ""}${cueKey++}`;
		cueKeys.set(cue, key);
	}
	return key;
}
function normalizeChapterCues(cues, min, max) {
	if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) return [];
	const sorted = cues.map((cue, index) => ({
		cue,
		index,
		key: getCueKey(cue)
	})).filter(({ cue }) => Number.isFinite(cue.startTime) && Number.isFinite(cue.endTime)).sort((a, b) => a.cue.startTime - b.cue.startTime || a.index - b.index);
	const chapters = [];
	let end = min;
	let previousKey = "start";
	for (const { cue, key } of sorted) {
		const start = Math.max(min, cue.startTime);
		const cueEnd = Math.min(max, cue.endTime);
		if (cueEnd <= start) continue;
		if (start > end) chapters.push({
			key: `gap-${previousKey}-${key}`,
			start: end,
			end: start,
			cue: null
		});
		const segmentStart = Math.max(start, end);
		if (cueEnd <= segmentStart) continue;
		chapters.push({
			key,
			start: segmentStart,
			end: cueEnd,
			cue
		});
		end = cueEnd;
		previousKey = key;
	}
	if (chapters.length === 0) return [{
		key: "gap-start-end",
		start: min,
		end: max,
		cue: null
	}];
	if (end < max) chapters.push({
		key: `gap-${previousKey}-end`,
		start: end,
		end: max,
		cue: null
	});
	return chapters;
}
var TimeSliderChaptersCore = class {
	#cues = null;
	#min = 0;
	#max = 0;
	#result = null;
	getRanges(cues, min, max) {
		if (this.#result && (this.#cues === cues || this.#cues?.length === 0 && cues.length === 0) && this.#min === min && this.#max === max) return this.#result;
		const hasRange = max > min;
		const rangeMax = hasRange ? max : min + 1;
		const chapters = normalizeChapterCues(hasRange ? cues : [], min, rangeMax);
		const ranges = chapters.map(({ key, start, end, cue }) => ({
			key,
			start,
			end,
			highlight: cue !== null
		}));
		this.#cues = cues;
		this.#min = min;
		this.#max = max;
		this.#result = {
			chapters,
			ranges,
			max: rangeMax
		};
		return this.#result;
	}
	findChapter(chapters, value) {
		return findRangeAt(chapters, value, (chapter) => chapter.start, (chapter) => chapter.end);
	}
	getState(segment, chapters, bufferedEnd) {
		return {
			...segment,
			cue: chapters[segment.index]?.cue ?? null,
			bufferPercent: toPercent(bufferedEnd, segment.start, segment.end)
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/time-slider/chapters/data.js
var TimeSliderChapterDataAttrs = {
	active: "data-active",
	highlighted: "data-highlighted"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/time-slider/chapters/vars.js
var TimeSliderChapterCSSVars = {
	start: "--media-slider-chapter-start",
	end: "--media-slider-chapter-end",
	width: "--media-slider-chapter-width",
	fill: "--media-slider-chapter-fill",
	buffer: "--media-slider-chapter-buffer"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/tooltip/core.js
var TooltipCore = class TooltipCore {
	static defaultProps = {
		side: "top",
		align: "center",
		open: false,
		defaultOpen: false,
		delay: 600,
		closeDelay: 0,
		disableHoverablePopup: true,
		disabled: false,
		sticky: false
	};
	#props = { ...TooltipCore.defaultProps };
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, TooltipCore.defaultProps);
	}
	#input = null;
	setInput(input) {
		this.#input = input;
	}
	getState() {
		const input = this.#input;
		return {
			open: input.active,
			status: input.status,
			side: this.#props.side,
			align: this.#props.align,
			...getTransitionFlags(input.status)
		};
	}
	getPopupAttrs(_state) {
		return {
			popover: "manual",
			role: "presentation"
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/tooltip/data.js
var TooltipDataAttrs = {
	open: "data-open",
	side: "data-side",
	align: "data-align",
	...TransitionDataAttrs
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/tooltip/group.js
var TooltipGroupCore = class TooltipGroupCore {
	static defaultProps = {
		delay: 600,
		closeDelay: 0,
		timeout: 400
	};
	#props = { ...TooltipGroupCore.defaultProps };
	#lastCloseTime = 0;
	#isOpen = false;
	constructor(props) {
		if (props) this.setProps(props);
	}
	setProps(props) {
		this.#props = defaults(props, TooltipGroupCore.defaultProps);
	}
	get delay() {
		return this.#props.delay;
	}
	get closeDelay() {
		return this.#props.closeDelay;
	}
	shouldSkipDelay() {
		if (this.#isOpen) return true;
		return Date.now() - this.#lastCloseTime < this.#props.timeout;
	}
	notifyOpen() {
		this.#isOpen = true;
	}
	notifyClose() {
		this.#isOpen = false;
		this.#lastCloseTime = Date.now();
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/tooltip/vars.js
var TooltipCSSVars = {
	sideOffset: "--media-tooltip-side-offset",
	alignOffset: "--media-tooltip-align-offset",
	boundaryOffset: "--media-tooltip-boundary-offset",
	anchorWidth: "--media-tooltip-anchor-width",
	anchorHeight: "--media-tooltip-anchor-height",
	availableWidth: "--media-tooltip-available-width",
	availableHeight: "--media-tooltip-available-height"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/volume-indicator/core.js
var BOUNDARY_CLEAR_DELAY = 300;
var INITIAL_STATE = {
	open: false,
	generation: 0,
	level: null,
	value: null,
	fill: null,
	min: false,
	max: false,
	transitionStarting: false,
	transitionEnding: false
};
var VolumeIndicatorCore = class {
	state = createState({ ...INITIAL_STATE });
	#props = {};
	#boundaryTimer = null;
	#close = new IndicatorCloseController(() => this.state.patch({
		open: false,
		level: null,
		value: null,
		fill: null,
		min: false,
		max: false
	}), () => getIndicatorCloseDelay(this.#props));
	setProps(props) {
		this.#props = props;
	}
	destroy() {
		this.#close.destroy();
		this.#clearBoundaryTimers();
	}
	close() {
		this.#clearBoundaryTimers();
		this.#close.close();
	}
	processEvent(event, snapshot) {
		if (!isVolumeIndicatorAction(event.action)) return false;
		const current = this.state.current;
		const prediction = predictVolumeActionOutcome(event, snapshot);
		const details = deriveVolumeStatus(event, snapshot, {
			...DEFAULT_INPUT_INDICATOR_LABELS,
			...this.#props.labels
		}, prediction);
		const boundary = getVolumeBoundary(event, prediction.snapshotVolume, prediction.nextVolume);
		const showBoundary = boundary !== null && !event.repeat;
		if (!boundary) this.#clearBoundaryTimers();
		this.state.patch({
			open: true,
			generation: current.generation + 1,
			level: details.volumeLevel,
			value: details.value,
			fill: details.value,
			min: boundary && event.repeat ? current.min : showBoundary && boundary === "min",
			max: boundary && event.repeat ? current.max : showBoundary && boundary === "max"
		});
		if (showBoundary) this.#scheduleBoundaryClear();
		this.#close.arm();
		return true;
	}
	#scheduleBoundaryClear() {
		this.#clearBoundaryTimer();
		this.#boundaryTimer = setTimeout(() => {
			this.#boundaryTimer = null;
			this.state.patch({
				min: false,
				max: false
			});
		}, BOUNDARY_CLEAR_DELAY);
	}
	#clearBoundaryTimer() {
		if (this.#boundaryTimer === null) return;
		clearTimeout(this.#boundaryTimer);
		this.#boundaryTimer = null;
	}
	#clearBoundaryTimers() {
		this.#clearBoundaryTimer();
	}
};
function getVolumeBoundary(event, currentVolume, nextVolume) {
	if (event.action !== "volumeStep" || event.value === void 0 || event.value === 0) return null;
	if (nextVolume !== currentVolume) return null;
	return event.value < 0 ? "min" : "max";
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/volume-indicator/data.js
var VolumeIndicatorDataAttrs = {
	open: "data-open",
	level: "data-level",
	min: "data-min",
	max: "data-max",
	transitionStarting: "data-starting-style",
	transitionEnding: "data-ending-style"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/volume-indicator/vars.js
var VolumeIndicatorCSSVars = { fill: "--media-volume-fill" };
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/volume-popover/core.js
var VolumePopoverCore = class extends PopoverCore {
	static defaultProps = PopoverCore.defaultProps;
	#media = null;
	setMedia(media) {
		this.#media = media;
	}
	getState() {
		const availability = this.#media.volumeAvailability;
		return {
			...super.getState(),
			availability,
			hidden: availability !== "available"
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/volume-popover/data.js
var VolumePopoverDataAttrs = {
	open: "data-open",
	side: "data-side",
	align: "data-align",
	transitionStarting: "data-starting-style",
	transitionEnding: "data-ending-style",
	availability: "data-availability",
	hidden: "data-hidden"
};
//#endregion
//#region node_modules/@videojs/utils/dist/percent/percent.js
var formatters = new Map();
function localeCacheKey(locale) {
	if (locale === void 0) return "";
	return Array.isArray(locale) ? locale.join(":") : locale;
}
function getFormatter(locale) {
	const key = localeCacheKey(locale);
	let formatter = formatters.get(key);
	if (!formatter) try {
		formatter = new Intl.NumberFormat(locale, {
			style: "percent",
			maximumFractionDigits: 0
		});
		formatters.set(key, formatter);
	} catch {
		return;
	}
	return formatter;
}
function formatFallback(fraction) {
	return `${Math.round(Math.min(1, Math.max(0, fraction)) * 100)}%`;
}
function formatPercent(fraction, locale) {
	const value = !isNumber(fraction) || !Number.isFinite(fraction) ? 0 : Math.min(1, Math.max(0, fraction));
	try {
		const formatter = getFormatter(locale) ?? getFormatter(void 0);
		if (formatter) return formatter.format(value);
	} catch {}
	return formatFallback(value);
}
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/volume-slider/core.js
var VolumeSliderCore = class VolumeSliderCore extends SliderCore {
	static defaultProps = {
		...SliderCore.defaultProps,
		label: "",
		step: 5,
		wheelStep: 5
	};
	#media = null;
	#formatLocale;
	constructor(props) {
		super();
		if (props) this.setProps(props);
	}
	setProps(props) {
		super.setProps(defaults(props, VolumeSliderCore.defaultProps));
	}
	setMedia(media) {
		this.#media = media;
	}
	setFormatLocale(locale) {
		this.#formatLocale = locale;
	}
	getState() {
		const media = this.#media;
		const { volume, muted } = media;
		const effectivelyMuted = muted || volume === 0;
		const { dragging, dragPercent } = this.input;
		const volumePercent = volume * 100;
		const value = dragging ? this.valueFromPercent(dragPercent) : volumePercent;
		const base = super.getSliderState(value);
		const availability = media.volumeAvailability;
		return {
			...base,
			disabled: base.disabled || availability !== "available",
			fillPercent: effectivelyMuted ? 0 : base.fillPercent,
			volume,
			muted: effectivelyMuted,
			availability,
			hidden: availability !== "available"
		};
	}
	getWheelStepPercent() {
		const props = this.props;
		const range = props.max - props.min;
		return range > 0 ? props.wheelStep / range * 100 : 0;
	}
	getLabel(state) {
		return super.getLabel(state) || labelText$1;
	}
	getValueText(state) {
		return state.muted ? mutedValueText : this.getValueTextParams(state).percent;
	}
	getValueTextParams(state) {
		return { percent: formatPercent(state.value / 100, this.#formatLocale) };
	}
	getAttrs(state) {
		return {
			...super.getAttrs(state),
			"aria-valuetext": this.getValueText(state)
		};
	}
};
//#endregion
//#region node_modules/@videojs/core/dist/default/core/ui/volume-slider/data.js
var VolumeSliderDataAttrs = {
	...SliderDataAttrs,
	availability: "data-availability",
	hidden: "data-hidden"
};
//#endregion
//#region node_modules/@videojs/core/dist/default/i18n/text/container.js
var labelText = {
	key: `container.label`,
	text: "Media player"
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/container/element.js
var ContainerElement = class extends UIElement {
	static {
		this.tagName = "media-container";
	}
	#releaseContainer = null;
	#disconnect = null;
	#label = null;
	#core = new ContainerCore();
	#controls = new PlayerController(this, playerContext, selectControls);
	#i18n = new I18nController(this, i18nContext);
	#popupGroup = createPopupGroup();
	#popupGroupProvider = new i(this, {
		context: popupGroupContext,
		initialValue: this.#popupGroup
	});
	#container = new s$1(this, {
		context: containerContext,
		callback: (value) => this.#register(value)
	});
	connectedCallback() {
		super.connectedCallback();
		this.#popupGroupProvider.setValue(this.#popupGroup);
		this.#register(this.#container.value);
		applyContainerAttrs(this);
		this.#applyLabel();
		this.#disconnect = new AbortController();
		listen(this, "pointerup", this.#onPointerUp, { signal: this.#disconnect.signal });
	}
	disconnectedCallback() {
		this.#releaseContainer?.();
		this.#releaseContainer = null;
		this.#disconnect?.abort();
		this.#disconnect = null;
		super.disconnectedCallback();
	}
	update(changed) {
		super.update(changed);
		this.#applyLabel();
		const controls = this.#controls.value;
		if (controls) {
			this.#core.setMedia(controls);
			applyStateDataAttrs(this, this.#core.getState(), ContainerDataAttrs);
		} else this.removeAttribute(ContainerDataAttrs.controlsVisible);
	}
	#register(value) {
		this.#releaseContainer?.();
		this.#releaseContainer = null;
		if (this.isConnected && value) this.#releaseContainer = value.registerContainer(this);
	}
	#applyLabel() {
		const current = this.getAttribute("aria-label");
		if (current && current !== this.#label) return;
		if (this.hasAttribute("aria-labelledby")) {
			if (current === this.#label) {
				this.removeAttribute("aria-label");
				this.#label = null;
			}
			return;
		}
		const label = this.#i18n.value(labelText);
		this.setAttribute("aria-label", label);
		this.#label = label;
	}
	#onPointerUp = () => {
		focusContainer(this);
	};
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/container.js
safeDefine(ContainerElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/poster/element.js
var SHADOW_CSS$1 = `\
:host {
  display: block;
}
img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: var(--media-object-fit, contain);
  object-position: var(--media-object-position, center);
}
img:not([src]) {
  visibility: hidden;
}`;
function hasSource(img) {
	if (img.hasAttribute("src") || img.hasAttribute("srcset")) return true;
	const parent = img.parentElement;
	return parent?.localName === "picture" && parent.querySelector("source") !== null;
}
function hasOwnSource(img) {
	return !!img.getAttribute("src") || img.hasAttribute("srcset");
}
function createFallbackImage$1() {
	const img = document.createElement("img");
	img.alt = "";
	img.setAttribute("part", "image");
	img.setAttribute("decoding", "async");
	return img;
}
var PosterElement = class extends UIElement {
	static {
		this.tagName = "media-poster";
	}
	#core = new PosterCore();
	#shadow = this.attachShadow({ mode: "open" });
	#fallback = createFallbackImage$1();
	#children = new MutationObserver(() => this.requestUpdate());
	#playback = new PlayerController(this, playerContext, selectPlayback);
	#metadata = new PlayerController(this, playerContext, selectMetadata);
	#image = null;
	#owned = false;
	#imageLoadState = "pending";
	#imageEvents = null;
	#disconnect = null;
	constructor() {
		super();
		const style = document.createElement("style");
		style.textContent = SHADOW_CSS$1;
		this.#shadow.append(style, document.createElement("slot"), this.#fallback);
	}
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.#disconnect = new AbortController();
		const { signal } = this.#disconnect;
		this.addEventListener("slotchange", () => this.requestUpdate(), { signal });
		this.#children.observe(this, {
			childList: true,
			subtree: true
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#adopt(null);
		this.#children.disconnect();
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	get #loadState() {
		if (!this.#image || !hasSource(this.#image)) return "none";
		return this.#imageLoadState === "pending" ? "loading" : this.#imageLoadState;
	}
	update(changed) {
		super.update(changed);
		const playback = this.#playback.value;
		if (!playback) return;
		this.#core.setMedia({
			started: playback.started,
			poster: this.#metadata.value?.poster ?? ""
		});
		const { src } = this.#core.getState();
		this.#adopt(findComposedElement(this, isHTMLImageElement) ?? this.#fallback);
		this.#applySource(src);
		this.#core.setImageLoadState(this.#loadState);
		applyStateDataAttrs(this, this.#core.getState(), PosterDataAttrs);
	}
	#adopt(next) {
		if (next === this.#image) return;
		if (this.#owned) this.#image?.removeAttribute("src");
		this.#imageEvents?.abort();
		this.#imageEvents = null;
		this.#image = next;
		this.#owned = next !== null && !hasSource(next);
		this.#imageLoadState = "pending";
		if (next === this.#fallback) this.#shadow.append(this.#fallback);
		else if (next) this.#fallback.remove();
		if (!next) return;
		if (next.naturalWidth > 0) this.#imageLoadState = "loaded";
		else if (next.complete && hasOwnSource(next)) this.#imageLoadState = "error";
		this.#imageEvents = new AbortController();
		const { signal } = this.#imageEvents;
		const settle = (loadState) => () => {
			this.#imageLoadState = loadState;
			this.requestUpdate();
		};
		next.addEventListener("load", settle("loaded"), { signal });
		next.addEventListener("error", settle("error"), { signal });
	}
	#applySource(src) {
		const img = this.#image;
		if (!img || !this.#owned) return;
		if (!src) {
			this.#imageLoadState = "pending";
			img.removeAttribute("src");
		} else if (img.getAttribute("src") !== src) {
			this.#imageLoadState = "pending";
			img.setAttribute("src", src);
		}
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/poster.js
safeDefine(PosterElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/buffering-indicator/element.js
var BufferingIndicatorElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.delay = BufferingIndicatorCore.defaultProps.delay;
		this.#core = new BufferingIndicatorCore();
		this.#state = new PlayerController(this, playerContext, selectPlayback);
		this.#disconnect = null;
	}
	static {
		this.tagName = "media-buffering-indicator";
	}
	static {
		this.properties = { delay: { type: Number } };
	}
	#core;
	#state;
	#disconnect;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.#disconnect = new AbortController();
		this.#core.state.subscribe(() => this.requestUpdate(), { signal: this.#disconnect.signal });
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		this.#core.setProps(this);
	}
	update(changed) {
		super.update(changed);
		const media = this.#state.value;
		if (!media) return;
		this.#core.update(media);
		applyStateDataAttrs(this, this.#core.state.current, BufferingIndicatorDataAttrs);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/buffering-indicator.js
safeDefine(BufferingIndicatorElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/dialog/context.js
var dialogContext = n(Symbol("@videojs/dialog"));
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/error-dialog/element.js
var idCounter$1 = 0;
function hasAuthoredContent$1(host) {
	return Array.from(host.childNodes).some((node) => !!node.textContent?.trim());
}
var ErrorDialogElement = class extends UIElement {
	static {
		this.tagName = "media-error-dialog";
	}
	#core = new ErrorDialogCore();
	#provider = new i(this, { context: dialogContext });
	#popupId = `vjs-error-dialog-popup-${idCounter$1++}`;
	#titleId = `vjs-error-dialog-title-${idCounter$1++}`;
	#descriptionId = `vjs-error-dialog-desc-${idCounter$1++}`;
	#errorState = new PlayerController(this, playerContext, selectError);
	#i18n = new I18nController(this, i18nContext);
	#container = new s$1(this, {
		context: containerContext,
		subscribe: true
	});
	#dialog = null;
	#snapshot = null;
	#modalitySnapshot = null;
	#lastError = null;
	#lastDescription = null;
	#seenCopyParts = new WeakSet();
	#authoredCopyParts = new WeakSet();
	constructor() {
		super();
		this.#core.setTitleId(this.#titleId);
		this.#core.setDescriptionId(this.#descriptionId);
	}
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.#dialog = createDialog({
			transition: createTransition(),
			onOpenChange: (nextOpen) => {
				if (!nextOpen) this.#errorState.value?.dismissError();
			}
		});
		if (this.#snapshot) this.#snapshot.track(this.#dialog.input);
		else this.#snapshot = new SnapshotController(this, this.#dialog.input);
		if (this.#modalitySnapshot) this.#modalitySnapshot.track(this.#dialog.modality);
		else this.#modalitySnapshot = new SnapshotController(this, this.#dialog.modality);
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#dialog?.destroy();
		this.#dialog = null;
	}
	willUpdate(_changed) {
		super.willUpdate(_changed);
		if (!this.#dialog) return;
		this.#dialog.setInteractionRoot(this.#container.value?.container ?? null);
		const errorState = this.#errorState.value;
		const hasError = Boolean(errorState?.error);
		const { active: isOpen } = this.#dialog.input.current;
		if (errorState?.error) this.#lastError = errorState.error;
		const errorForCopy = errorState?.error ?? (isOpen ? this.#lastError : null);
		this.#syncDialogCopy(errorForCopy);
		if (!hasError && !isOpen) {
			this.#lastError = null;
			this.#lastDescription = null;
		}
		if (hasError && !isOpen) this.#dialog.open();
		else if (!hasError && isOpen) this.#dialog.close();
	}
	update(_changed) {
		super.update(_changed);
		if (!this.#dialog) return;
		const input = this.#dialog.input.current;
		this.#core.setInput(input);
		this.#core.setDocumentModal(this.#dialog.modality.current.documentModal);
		const state = this.#core.getState();
		applyStateDataAttrs(this, state, ErrorDialogDataAttrs);
		this.#provider.setValue({
			state,
			stateAttrMap: ErrorDialogDataAttrs,
			dialog: this.#dialog,
			popupId: this.#popupId,
			popupAttrs: this.#core.getPopupAttrs(state),
			close: () => this.#dialog?.close()
		});
	}
	#syncDialogCopy(error) {
		const t = this.#i18n.value;
		const title = this.querySelector("media-dialog-title");
		if (title && !this.#hasAuthoredCopy(title)) title.textContent = translateText(getErrorDialogTitleText(), t);
		const desc = this.querySelector("media-dialog-description");
		if (desc && !this.#hasAuthoredCopy(desc)) {
			const description = error ? resolveErrorDialogDescription(error) : null;
			if (description) this.#lastDescription = description;
			const copy = description ?? this.#lastDescription;
			desc.textContent = copy ? translateText(copy, t) : translateText(getErrorDialogUnexpectedText(), t);
		}
		const close = this.querySelector("media-dialog-close");
		if (close && !this.#hasAuthoredCopy(close)) close.textContent = translateText(getErrorDialogDismissText(), t);
	}
	#hasAuthoredCopy(el) {
		if (!this.#seenCopyParts.has(el)) {
			this.#seenCopyParts.add(el);
			if (hasAuthoredContent$1(el)) this.#authoredCopyParts.add(el);
		}
		return this.#authoredCopyParts.has(el);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/error-dialog.js
safeDefine(ErrorDialogElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/context-part-element.js
var ContextPartElement = class extends UIElement {
	connectedCallback() {
		super.connectedCallback();
		this.#applyState();
	}
	update(_changed) {
		super.update(_changed);
		this.#applyState();
	}
	#applyState() {
		const ctx = this.consumer.value;
		if (ctx) applyStateDataAttrs(this, ctx.state, ctx.stateAttrMap);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/dialog/backdrop.js
var DialogBackdropElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: dialogContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-dialog-backdrop";
	}
	connectedCallback() {
		super.connectedCallback();
		this.setAttribute("role", "presentation");
		this.setAttribute("aria-hidden", "true");
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/dialog-backdrop.js
safeDefine(DialogBackdropElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/dialog/popup.js
var DialogPopupElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: dialogContext,
			subscribe: true
		});
		this.#dialog = null;
	}
	static {
		this.tagName = "media-dialog-popup";
	}
	#dialog;
	disconnectedCallback() {
		this.#dialog?.setPopupElement(null);
		this.#dialog = null;
		super.disconnectedCallback();
	}
	update(changed) {
		super.update(changed);
		const ctx = this.consumer.value;
		if (!ctx) return;
		if (this.#dialog !== ctx.dialog) {
			this.#dialog?.setPopupElement(null);
			this.#dialog = ctx.dialog;
			this.#dialog.setPopupElement(this);
		}
		applyElementProps(this, {
			id: ctx.popupId,
			tabIndex: -1,
			...ctx.popupAttrs
		});
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/dialog-popup.js
safeDefine(DialogPopupElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/dialog/title.js
var DialogTitleElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: dialogContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-dialog-title";
	}
	update(changed) {
		super.update(changed);
		const titleId = this.consumer.value?.state.titleId;
		if (titleId) this.id = titleId;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/dialog-title.js
safeDefine(DialogTitleElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/dialog/description.js
var DialogDescriptionElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: dialogContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-dialog-description";
	}
	update(changed) {
		super.update(changed);
		const descriptionId = this.consumer.value?.state.descriptionId;
		if (descriptionId) this.id = descriptionId;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/dialog-description.js
safeDefine(DialogDescriptionElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/dialog/close.js
var DialogCloseElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.disabled = false;
		this.#ctx = new s$1(this, {
			context: dialogContext,
			subscribe: true
		});
		this.#disconnect = null;
	}
	static {
		this.tagName = "media-dialog-close";
	}
	static {
		this.properties = { disabled: { type: Boolean } };
	}
	#ctx;
	#disconnect;
	connectedCallback() {
		super.connectedCallback();
		this.#disconnect = new AbortController();
		const buttonProps = createButton({
			onActivate: () => this.#ctx.value?.close(),
			isDisabled: () => this.disabled
		});
		applyElementProps(this, buttonProps, { signal: this.#disconnect.signal });
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	update(_changed) {
		super.update(_changed);
		const ctx = this.#ctx.value;
		if (ctx) applyStateDataAttrs(this, ctx.state, ctx.stateAttrMap);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/dialog-close.js
safeDefine(DialogCloseElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/controls/context.js
var controlsContext = n(Symbol("@videojs/controls"));
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/controls/element.js
var ControlsElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.visibility = ControlsCore.defaultProps.visibility;
		this.#core = new ControlsCore();
		this.#mediaState = new PlayerController(this, playerContext, selectControls);
		this.#provider = new i(this, { context: controlsContext });
		this.#visible = true;
	}
	static {
		this.tagName = "media-controls";
	}
	static {
		this.properties = { visibility: { type: String } };
	}
	#core;
	#mediaState;
	#provider;
	#visible;
	connectedCallback() {
		super.connectedCallback();
	}
	update(_changed) {
		super.update(_changed);
		this.#core.setProps({ visibility: this.visibility });
		this.#core.setMedia(this.#mediaState.value ?? null);
		const state = this.#core.getState();
		if (!state) return;
		applyStateDataAttrs(this, state, ControlsDataAttrs);
		this.#provider.setValue({
			state,
			stateAttrMap: ControlsDataAttrs
		});
		const wasVisible = this.#visible;
		this.#visible = state.visible;
		if (wasVisible && !state.visible) this.#closeOwnedOverlays();
	}
	#closeOwnedOverlays() {
		for (const element of this.querySelectorAll(POPUP_HOST_SELECTOR)) {
			const host = element;
			if (!isFunction(host.close)) continue;
			host.close("imperative-action");
		}
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/controls.js
safeDefine(ControlsElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/controls/backdrop.js
var ControlsBackdropElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: controlsContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-controls-backdrop";
	}
	connectedCallback() {
		super.connectedCallback();
		this.setAttribute("role", "presentation");
		this.setAttribute("aria-hidden", "true");
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/controls-backdrop.js
safeDefine(ControlsBackdropElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/controls/content.js
var ControlsContentElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: controlsContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-controls-content";
	}
	connectedCallback() {
		super.connectedCallback();
		this.setAttribute("data-interactive", "");
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/controls-content.js
safeDefine(ControlsContentElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/tooltip/context.js
var tooltipGroupContext = n(Symbol("@videojs/tooltip-group"));
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/tooltip/group.js
var TooltipGroupElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.delay = TooltipGroupCore.defaultProps.delay;
		this.closeDelay = TooltipGroupCore.defaultProps.closeDelay;
		this.timeout = TooltipGroupCore.defaultProps.timeout;
		this.#core = new TooltipGroupCore();
		this.#provider = new i(this, {
			context: tooltipGroupContext,
			initialValue: this.#core
		});
	}
	static {
		this.tagName = "media-tooltip-group";
	}
	static {
		this.properties = {
			delay: { type: Number },
			closeDelay: {
				type: Number,
				attribute: "close-delay"
			},
			timeout: { type: Number }
		};
	}
	#core;
	#provider;
	update(_changed) {
		super.update(_changed);
		this.#core.setProps(this);
		this.#provider.setValue(this.#core);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/tooltip-group.js
safeDefine(TooltipGroupElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/controls/group.js
var ControlsGroupElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: controlsContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-controls-group";
	}
	connectedCallback() {
		super.connectedCallback();
		if (this.hasAttribute("aria-label") || this.hasAttribute("aria-labelledby")) this.setAttribute("role", "group");
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/controls-group.js
safeDefine(ControlsGroupElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/hotkey/aria-key-shortcuts-controller.js
var AriaKeyShortcutsController = class {
	#host;
	#action;
	#getValue;
	#container;
	#unsubscribe = null;
	constructor(host, action, options = {}) {
		this.#host = host;
		this.#action = action;
		this.#getValue = options.value;
		this.#container = new s$1(host, {
			context: containerContext,
			callback: (ctx) => this.#connect(ctx?.container),
			subscribe: true
		});
		host.addController(this);
	}
	get value() {
		return this.aria;
	}
	get aria() {
		return this.details.aria;
	}
	get shortcut() {
		return this.details.shortcut;
	}
	get details() {
		const container = this.#container.value?.container;
		if (!container) return {};
		return getHotkeyCoordinator(container).getShortcut(this.#action, this.#getValue?.());
	}
	hostConnected() {
		this.#connect(this.#container.value?.container);
	}
	hostDisconnected() {
		this.#disconnect();
	}
	#connect(container) {
		this.#disconnect();
		if (!container) return;
		const coordinator = getHotkeyCoordinator(container);
		const notify = () => {
			this.#host.requestUpdate();
		};
		this.#unsubscribe = coordinator.subscribeShortcutChanges(notify);
		notify();
	}
	#disconnect() {
		this.#unsubscribe?.();
		this.#unsubscribe = null;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/media-button-element.js
function getLabelParams(core, state) {
	return core.getLabelParams?.(state);
}
var MediaButtonElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.disabled = false;
		this.label = "";
		this.hotkeyAction = void 0;
		this.#disconnect = null;
		this.#hotkeyRegistry = null;
		this.#i18n = new I18nController(this, i18nContext);
	}
	static {
		this.properties = {
			label: { type: String },
			disabled: { type: Boolean }
		};
	}
	getIsButtonDisabled() {
		return this.disabled || !this.mediaState.value;
	}
	handleActivate(event, source) {
		Promise.resolve(this.activate(this.mediaState.value, event, source)).catch((error) => {});
	}
	get hotkeyValue() {}
	get $state() {
		return this.core.state;
	}
	#disconnect;
	#hotkeyRegistry;
	#lastHotkeyShortcut;
	#i18n;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		if (this.hotkeyAction && !this.#hotkeyRegistry) this.#hotkeyRegistry = new AriaKeyShortcutsController(this, this.hotkeyAction, { value: () => this.hotkeyValue });
		this.#disconnect = new AbortController();
		const buttonProps = createButton({
			onActivate: (event, source) => this.handleActivate(event, source),
			isDisabled: () => this.getIsButtonDisabled()
		});
		applyElementProps(this, buttonProps, { signal: this.#disconnect.signal });
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	getLabel() {
		return this.core.state.current.label ? resolveText(this.core.state.current.label) : void 0;
	}
	getShortcut() {
		return this.#hotkeyRegistry?.shortcut;
	}
	getResolvedLabel() {
		const media = this.mediaState.value;
		if (!media) return void 0;
		this.core.setMedia(media);
		const state = this.core.getState();
		return translateText(this.core.getLabel(state), this.#i18n.value, getLabelParams(this.core, state));
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		this.core.setProps?.(this);
	}
	update(changed) {
		super.update(changed);
		const media = this.mediaState.value;
		this.#syncHotkeyShortcut();
		if (!media) return;
		this.core.setMedia(media);
		const state = this.core.getState();
		const attrs = this.core.getAttrs?.(state) ?? {};
		if (isText(attrs["aria-label"])) attrs["aria-label"] = translateText(attrs["aria-label"], this.#i18n.value, getLabelParams(this.core, state));
		applyElementProps(this, {
			...attrs,
			"aria-keyshortcuts": this.#hotkeyRegistry?.aria,
			...isHideable(state) && { hidden: state.hidden ? "" : void 0 }
		});
		applyStateDataAttrs(this, state, this.stateAttrMap);
	}
	#syncHotkeyShortcut() {
		const shortcut = this.getShortcut();
		if (shortcut === this.#lastHotkeyShortcut) return;
		this.#lastHotkeyShortcut = shortcut;
		this.dispatchEvent(new CustomEvent(HOTKEY_SHORTCUT_CHANGE_EVENT));
	}
};
function isHideable(state) {
	return isObject(state) && isBoolean(state.hidden);
}
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/play-button/element.js
var PlayButtonElement = class extends MediaButtonElement {
	constructor(..._args) {
		super(..._args);
		this.core = new PlayButtonCore();
		this.stateAttrMap = PlayButtonDataAttrs;
		this.mediaState = new PlayerController(this, playerContext, selectPlayback);
		this.hotkeyAction = "togglePaused";
	}
	static {
		this.tagName = "media-play-button";
	}
	activate(state) {
		this.core.toggle(state);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/play-button.js
safeDefine(PlayButtonElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/position-controller.js
var popupId = 0;
var PositionController = class {
	#host;
	#positioner = new PopupPositioner();
	#implicitBinding = null;
	constructor(host) {
		this.#host = host;
		host.addController(this);
	}
	findTrigger(trigger) {
		const root = this.#host.getRootNode();
		if (root.nodeType !== Node.DOCUMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
			this.#releaseImplicitBinding();
			return null;
		}
		const scopedRoot = root;
		if (trigger) {
			this.#releaseImplicitBinding();
			return scopedRoot.getElementById(trigger);
		}
		if (this.#implicitBinding) {
			const { id, trigger: boundTrigger } = this.#implicitBinding;
			if (this.#host.id === id && boundTrigger.getAttribute("commandfor") === id && this.#host.previousElementSibling === boundTrigger) return boundTrigger;
			this.#releaseImplicitBinding();
		}
		if (this.#host.id) return scopedRoot.querySelector(`[commandfor="${this.#host.id}"]`);
		const adjacent = this.#host.previousElementSibling;
		if (!(adjacent instanceof HTMLElement)) return null;
		if (adjacent.getAttribute("commandfor")) return null;
		const id = nextPopupId(scopedRoot);
		this.#host.id = id;
		adjacent.setAttribute("commandfor", id);
		this.#implicitBinding = {
			id,
			trigger: adjacent
		};
		return adjacent;
	}
	sync(options) {
		this.#positioner.sync({
			...options,
			popup: this.#host
		});
	}
	cleanup() {
		this.#positioner.cleanup();
	}
	hostDisconnected() {
		this.cleanup();
		this.#releaseImplicitBinding();
	}
	hostDestroyed() {
		this.cleanup();
		this.#releaseImplicitBinding();
	}
	#releaseImplicitBinding() {
		const binding = this.#implicitBinding;
		if (!binding) return;
		if (binding.trigger.getAttribute("commandfor") === binding.id) binding.trigger.removeAttribute("commandfor");
		if (this.#host.id === binding.id) this.#host.removeAttribute("id");
		this.#implicitBinding = null;
	}
};
function nextPopupId(root) {
	let id;
	do
		id = `vjs-popup-${++popupId}`;
	while (root.getElementById(id));
	return id;
}
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/tooltip/label.js
function hasAuthoredContent(host) {
	return Array.from(host.childNodes).some((node) => !!node.textContent?.trim());
}
var TooltipLabelElement = class TooltipLabelElement extends UIElement {
	static {
		this.tagName = "media-tooltip-label";
	}
	#hasAuthoredContent = false;
	static findIn(host) {
		return host.querySelector(TooltipLabelElement.tagName);
	}
	static create() {
		return document.createElement(TooltipLabelElement.tagName);
	}
	connectedCallback() {
		this.#hasAuthoredContent ||= hasAuthoredContent(this);
		super.connectedCallback();
	}
	setSyncedText(text) {
		if (this.#hasAuthoredContent) return;
		this.textContent = text;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/tooltip/shortcut.js
var TooltipShortcutElement = class TooltipShortcutElement extends UIElement {
	static {
		this.tagName = "media-tooltip-shortcut";
	}
	static findIn(host) {
		return host.querySelector(TooltipShortcutElement.tagName);
	}
	static create() {
		return document.createElement(TooltipShortcutElement.tagName);
	}
	setSyncedShortcut(shortcut) {
		if (shortcut) {
			this.textContent = shortcut;
			this.hidden = false;
		} else {
			this.textContent = "";
			this.hidden = true;
		}
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/tooltip/element.js
function isLabelTrigger(el) {
	return "$state" in el;
}
var TooltipElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.open = TooltipCore.defaultProps.open;
		this.defaultOpen = TooltipCore.defaultProps.defaultOpen;
		this.side = TooltipCore.defaultProps.side;
		this.align = TooltipCore.defaultProps.align;
		this.delay = TooltipCore.defaultProps.delay;
		this.closeDelay = TooltipCore.defaultProps.closeDelay;
		this.disableHoverablePopup = TooltipCore.defaultProps.disableHoverablePopup;
		this.disabled = TooltipCore.defaultProps.disabled;
		this.sticky = TooltipCore.defaultProps.sticky;
		this.boundary = "container";
		this.trigger = "";
		this.#core = new TooltipCore();
		this.#i18n = new I18nController(this, i18nContext);
		this.#groupConsumer = new s$1(this, { context: tooltipGroupContext });
		this.#containerCtx = new s$1(this, {
			context: containerContext,
			subscribe: true
		});
		this.#popupGroupCtx = new s$1(this, { context: popupGroupContext });
		this.#position = new PositionController(this);
		this.#tooltip = null;
		this.#snapshot = null;
		this.#disconnect = null;
		this.#triggerAbort = null;
		this.#currentTrigger = null;
	}
	static {
		this.tagName = "media-tooltip";
	}
	static {
		this.properties = {
			open: { type: Boolean },
			defaultOpen: {
				type: Boolean,
				attribute: "default-open"
			},
			side: { type: String },
			align: { type: String },
			delay: { type: Number },
			closeDelay: {
				type: Number,
				attribute: "close-delay"
			},
			disableHoverablePopup: {
				type: Boolean,
				attribute: "disable-hoverable-popup"
			},
			disabled: { type: Boolean },
			sticky: { type: Boolean },
			boundary: { type: String },
			trigger: { type: String }
		};
	}
	#core;
	#i18n;
	#groupConsumer;
	#containerCtx;
	#popupGroupCtx;
	#position;
	#tooltip;
	#snapshot;
	#disconnect;
	#triggerAbort;
	#currentTrigger;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.setAttribute(POPUP_HOST_ATTR, "");
		this.#disconnect = new AbortController();
		this.#tooltip = createTooltip({
			transition: createTransition(),
			onOpenChange: (nextOpen, details) => {
				this.open = nextOpen;
				this.dispatchEvent(new CustomEvent("open-change", { detail: {
					open: nextOpen,
					...details
				} }));
			},
			delay: () => this.delay,
			closeDelay: () => this.closeDelay,
			disableHoverablePopup: () => this.disableHoverablePopup,
			disabled: () => this.disabled,
			sticky: () => this.sticky,
			group: () => this.#groupConsumer.value,
			popupGroup: () => this.#popupGroupCtx.value
		});
		this.#tooltip.setPopupElement(this);
		applyElementProps(this, this.#tooltip.popupProps, { signal: this.#disconnect.signal });
		if (this.#snapshot) this.#snapshot.track(this.#tooltip.input);
		else this.#snapshot = new SnapshotController(this, this.#tooltip.input);
	}
	firstUpdated(changed) {
		super.firstUpdated(changed);
		if (this.defaultOpen && !this.open) this.#tooltip?.open();
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#cleanupTrigger();
		this.#tooltip?.destroy();
		this.#tooltip = null;
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	close(reason = "imperative-action") {
		this.#tooltip?.close(reason);
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		this.#core.setProps(this);
		if (this.#tooltip && changed.has("open")) {
			const { active: interactionOpen } = this.#tooltip.input.current;
			if (this.open !== interactionOpen) if (this.open) this.#tooltip.open();
			else this.#tooltip.close();
		}
	}
	update(_changed) {
		super.update(_changed);
		if (!this.#tooltip) return;
		const triggerEl = this.#position.findTrigger(this.trigger);
		this.#syncTrigger(triggerEl);
		if (this.#currentTrigger && isLabelTrigger(this.#currentTrigger)) this.#syncContent(this.#currentTrigger);
		const input = this.#tooltip.input.current;
		this.#core.setInput(input);
		const state = this.#core.getState();
		applyElementProps(this, this.#core.getPopupAttrs(state));
		applyStateDataAttrs(this, state, TooltipDataAttrs);
		if (state.open) tryShowPopover(this);
		else tryHidePopover(this);
		if (!state.open) {
			this.#position.cleanup();
			return;
		}
		this.#position.sync({
			anchorName: this.id,
			position: {
				side: state.side,
				align: state.align
			},
			trigger: this.#currentTrigger,
			boundary: this.boundary,
			container: this.#containerCtx.value?.container ?? null,
			cssVars: TooltipCSSVars,
			onSideChange: (side) => this.setAttribute(TooltipDataAttrs.side, side)
		});
	}
	#syncTrigger(triggerEl) {
		if (triggerEl === this.#currentTrigger) return;
		this.#position.cleanup();
		this.#cleanupTrigger();
		this.#currentTrigger = triggerEl;
		this.#tooltip?.setTriggerElement(triggerEl);
		if (triggerEl && this.#tooltip) {
			this.#triggerAbort = new AbortController();
			applyElementProps(triggerEl, this.#tooltip.triggerProps, { signal: this.#triggerAbort.signal });
			if (isLabelTrigger(triggerEl)) {
				this.#syncContent(triggerEl);
				triggerEl.$state.subscribe(() => this.#syncContent(triggerEl), { signal: this.#triggerAbort.signal });
				listen(triggerEl, HOTKEY_SHORTCUT_CHANGE_EVENT, () => this.#syncContent(triggerEl), { signal: this.#triggerAbort.signal });
			}
		}
	}
	#syncContent(triggerEl) {
		const label = triggerEl.getLabel();
		let resolved = isFunction(triggerEl.getResolvedLabel) ? triggerEl.getResolvedLabel() : void 0;
		if (resolved === void 0 && label) resolved = translateText(label, this.#i18n.value);
		const shortcut = triggerEl.getShortcut?.();
		let labelEl = TooltipLabelElement.findIn(this);
		let shortcutEl = TooltipShortcutElement.findIn(this);
		if (!labelEl && !shortcutEl) {
			if (this.#hostHasAuthoredTooltipContent()) return;
			labelEl = TooltipLabelElement.create();
			shortcutEl = TooltipShortcutElement.create();
			this.replaceChildren(labelEl, shortcutEl);
		}
		labelEl?.setSyncedText(resolved ?? "");
		shortcutEl?.setSyncedShortcut(shortcut);
	}
	#hostHasAuthoredTooltipContent() {
		return Array.from(this.childNodes).some((node) => !!node.textContent?.trim());
	}
	#cleanupTrigger() {
		this.#triggerAbort?.abort();
		this.#triggerAbort = null;
		this.#currentTrigger = null;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/tooltip.js
safeDefine(TooltipElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/tooltip-label.js
safeDefine(TooltipLabelElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/tooltip-shortcut.js
safeDefine(TooltipShortcutElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/mute-button/element.js
var MuteButtonElement = class extends MediaButtonElement {
	constructor(..._args) {
		super(..._args);
		this.core = new MuteButtonCore();
		this.stateAttrMap = MuteButtonDataAttrs;
		this.mediaState = new PlayerController(this, playerContext, selectVolume);
		this.hotkeyAction = "toggleMuted";
	}
	static {
		this.tagName = "media-mute-button";
	}
	activate(state) {
		this.core.toggle(state);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/mute-button.js
safeDefine(MuteButtonElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/popover/element.js
var PopoverElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.open = PopoverCore.defaultProps.open;
		this.defaultOpen = PopoverCore.defaultProps.defaultOpen;
		this.side = PopoverCore.defaultProps.side;
		this.align = PopoverCore.defaultProps.align;
		this.modal = PopoverCore.defaultProps.modal;
		this.closeOnEscape = PopoverCore.defaultProps.closeOnEscape;
		this.closeOnOutsideClick = PopoverCore.defaultProps.closeOnOutsideClick;
		this.openOnHover = PopoverCore.defaultProps.openOnHover;
		this.delay = PopoverCore.defaultProps.delay;
		this.closeDelay = PopoverCore.defaultProps.closeDelay;
		this.boundary = "container";
		this.#core = new PopoverCore();
		this.#containerCtx = new s$1(this, {
			context: containerContext,
			subscribe: true
		});
		this.#popupGroupCtx = new s$1(this, { context: popupGroupContext });
		this.#position = new PositionController(this);
		this.#popover = null;
		this.#snapshot = null;
		this.#disconnect = null;
		this.#triggerAbort = null;
		this.#currentTrigger = null;
	}
	static {
		this.tagName = "media-popover";
	}
	static {
		this.properties = {
			open: { type: Boolean },
			defaultOpen: {
				type: Boolean,
				attribute: "default-open"
			},
			side: { type: String },
			align: { type: String },
			modal: { type: Boolean },
			closeOnEscape: {
				type: Boolean,
				attribute: "close-on-escape"
			},
			closeOnOutsideClick: {
				type: Boolean,
				attribute: "close-on-outside-click"
			},
			openOnHover: {
				type: Boolean,
				attribute: "open-on-hover"
			},
			delay: { type: Number },
			closeDelay: {
				type: Number,
				attribute: "close-delay"
			},
			boundary: { type: String }
		};
	}
	#core;
	#containerCtx;
	#popupGroupCtx;
	#position;
	#popover;
	#snapshot;
	#disconnect;
	#triggerAbort;
	#currentTrigger;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.setAttribute(POPUP_HOST_ATTR, "");
		this.#disconnect = new AbortController();
		this.#popover = createPopover({
			transition: createTransition(),
			onOpenChange: (nextOpen, details) => {
				this.open = nextOpen;
				this.dispatchEvent(new CustomEvent("open-change", { detail: {
					open: nextOpen,
					...details
				} }));
			},
			closeOnEscape: () => this.closeOnEscape,
			closeOnOutsideClick: () => this.closeOnOutsideClick,
			openOnHover: () => this.openOnHover,
			delay: () => this.delay,
			closeDelay: () => this.closeDelay,
			group: () => this.#popupGroupCtx.value
		});
		this.#popover.setPopupElement(this);
		applyElementProps(this, this.#popover.popupProps, { signal: this.#disconnect.signal });
		if (this.#snapshot) this.#snapshot.track(this.#popover.input);
		else this.#snapshot = new SnapshotController(this, this.#popover.input);
	}
	firstUpdated(changed) {
		super.firstUpdated(changed);
		if (this.defaultOpen && !this.open) this.#popover?.open();
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	destroyCallback() {
		this.#cleanupTrigger();
		this.#popover?.destroy();
		super.destroyCallback();
	}
	close(reason = "imperative-action") {
		this.#popover?.close(reason);
	}
	get triggerElement() {
		return this.#currentTrigger;
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		this.#core.setProps(this);
		if (this.#popover && changed.has("open")) {
			const { active: interactionOpen } = this.#popover.input.current;
			if (this.open !== interactionOpen) if (this.open) this.#popover.open();
			else this.#popover.close();
		}
	}
	update(_changed) {
		super.update(_changed);
		if (!this.#popover) return;
		const triggerEl = this.#position.findTrigger();
		this.#syncTrigger(triggerEl);
		const input = this.#popover.input.current;
		this.#core.setInput(input);
		const state = this.#core.getState();
		applyElementProps(this, this.#core.getPopupAttrs(state));
		applyStateDataAttrs(this, state, PopoverDataAttrs);
		if (state.open) tryShowPopover(this);
		else tryHidePopover(this);
		if (this.#currentTrigger) applyElementProps(this.#currentTrigger, this.#core.getTriggerAttrs(state, this.id));
		if (!state.open) {
			this.#position.cleanup();
			return;
		}
		this.#position.sync({
			anchorName: this.id,
			position: {
				side: state.side,
				align: state.align
			},
			trigger: this.#currentTrigger,
			boundary: this.boundary,
			container: this.#containerCtx.value?.container ?? null,
			onSideChange: (side) => this.setAttribute(PopoverDataAttrs.side, side)
		});
	}
	#syncTrigger(triggerEl) {
		if (triggerEl === this.#currentTrigger) return;
		this.#position.cleanup();
		this.#cleanupTrigger();
		this.#currentTrigger = triggerEl;
		this.#popover?.setTriggerElement(triggerEl);
		if (triggerEl && this.#popover) {
			this.#triggerAbort = new AbortController();
			applyElementProps(triggerEl, this.#popover.triggerProps, { signal: this.#triggerAbort.signal });
		}
	}
	#cleanupTrigger() {
		if (this.#currentTrigger) applyElementProps(this.#currentTrigger, {
			"aria-expanded": void 0,
			"aria-haspopup": void 0,
			"aria-controls": void 0
		});
		this.#triggerAbort?.abort();
		this.#triggerAbort = null;
		this.#currentTrigger = null;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/volume-popover/element.js
var unavailableVolume = {
	volume: 0,
	muted: false,
	volumeAvailability: "unsupported",
	mutedAvailability: "unsupported",
	setVolume: () => 0,
	toggleMuted: () => false
};
var VolumePopoverElement = class extends PopoverElement {
	static {
		this.tagName = "media-volume-popover";
	}
	#core = new VolumePopoverCore();
	#volume = new PlayerController(this, playerContext, selectVolume);
	update(changed) {
		super.update(changed);
		this.#core.setProps(this);
		this.#core.setInput({
			active: this.hasAttribute("data-open"),
			status: this.hasAttribute("data-starting-style") ? "starting" : this.hasAttribute("data-ending-style") ? "ending" : "idle"
		});
		this.#core.setMedia(this.#volume.value ?? unavailableVolume);
		const state = this.#core.getState();
		applyStateDataAttrs(this, state, VolumePopoverDataAttrs);
		this.hidden = state.hidden;
		if (state.hidden) {
			this.close();
			if (this.triggerElement) applyElementProps(this.triggerElement, {
				"aria-expanded": void 0,
				"aria-haspopup": void 0,
				"aria-controls": void 0
			});
		}
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/volume-popover.js
safeDefine(VolumePopoverElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/slider/context.js
var sliderContext = n(Symbol("@videojs/slider"));
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/volume-slider/element.js
var VolumeSliderElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.label = "";
		this.step = VolumeSliderCore.defaultProps.step;
		this.largeStep = VolumeSliderCore.defaultProps.largeStep;
		this.wheelStep = VolumeSliderCore.defaultProps.wheelStep;
		this.orientation = VolumeSliderCore.defaultProps.orientation;
		this.disabled = VolumeSliderCore.defaultProps.disabled;
		this.thumbAlignment = VolumeSliderCore.defaultProps.thumbAlignment;
		this.#core = new VolumeSliderCore();
		this.#controlsState = new PlayerController(this, playerContext, selectControls);
		this.#provider = new i(this, { context: sliderContext });
		this.#volumeState = new PlayerController(this, playerContext, selectVolume);
		this.#i18n = new I18nController(this, i18nContext);
		this.#slider = null;
		this.#disconnect = null;
		this.#releaseControlsLock = null;
	}
	static {
		this.tagName = "media-volume-slider";
	}
	static {
		this.properties = {
			label: { type: String },
			step: { type: Number },
			largeStep: {
				type: Number,
				attribute: "large-step"
			},
			wheelStep: {
				type: Number,
				attribute: "wheel-step"
			},
			orientation: { type: String },
			disabled: { type: Boolean },
			thumbAlignment: {
				type: String,
				attribute: "thumb-alignment"
			}
		};
	}
	#core;
	#controlsState;
	#provider;
	#volumeState;
	#i18n;
	#slider;
	#disconnect;
	#releaseControlsLock;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.#disconnect = new AbortController();
		const signal = this.#disconnect.signal;
		const isDisabled = () => {
			const volume = this.#volumeState.value;
			return this.disabled || !volume || volume.volumeAvailability !== "available";
		};
		const getPercent = () => (this.#volumeState.value?.volume ?? 0) * 100;
		const getStepPercent = () => this.#core.getStepPercent();
		const setVolume = (percent) => this.#setVolume(percent);
		this.#slider = createSlider({
			getElement: () => this,
			getThumbElement: () => this.querySelector("media-slider-thumb"),
			getOrientation: () => this.orientation,
			isDisabled,
			getPercent,
			getStepPercent,
			getLargeStepPercent: () => this.#core.getLargeStepPercent(),
			onValueChange: setVolume,
			onValueCommit: setVolume,
			onPressStart: () => {
				this.#releaseControlsLock ??= this.#controlsState.value?.requestControlsLock() ?? null;
			},
			onPressEnd: () => this.#releaseControlsVisibilityLock(),
			onDragStart: () => {
				this.dispatchEvent(new CustomEvent("drag-start", { bubbles: true }));
			},
			onDragEnd: () => {
				this.dispatchEvent(new CustomEvent("drag-end", { bubbles: true }));
			},
			adjustPercent: (raw, thumbSize, trackSize) => this.#core.adjustPercentForAlignment(raw, thumbSize, trackSize),
			onResize: () => this.requestUpdate()
		});
		const wheelProps = createWheelStep({
			isDisabled,
			getPercent,
			getStepPercent: () => this.#core.getWheelStepPercent(),
			onValueChange: setVolume
		});
		applyElementProps(this, this.#slider.rootProps, { signal });
		applyElementProps(this, wheelProps, { signal });
		applyStyles(this, this.#slider.rootStyle);
		this.#slider.input.subscribe(() => this.requestUpdate(), { signal });
	}
	disconnectedCallback() {
		this.#releaseControlsVisibilityLock();
		super.disconnectedCallback();
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	destroyCallback() {
		this.#releaseControlsVisibilityLock();
		this.#slider?.destroy();
		super.destroyCallback();
	}
	#releaseControlsVisibilityLock() {
		this.#releaseControlsLock?.();
		this.#releaseControlsLock = null;
	}
	willUpdate(_changed) {
		super.willUpdate(_changed);
		this.#core.setProps(this);
		this.#core.setFormatLocale(this.#i18n.locale);
	}
	update(_changed) {
		super.update(_changed);
		if (!this.#slider) return;
		const media = this.#volumeState.value;
		if (!media) return;
		this.#core.setInput(this.#slider.input.current);
		this.#core.setMedia(media);
		const state = this.#core.getState();
		const cssVars = getSliderCSSVars(this.#slider.adjustForAlignment(state));
		const thumbAttrs = this.#core.getAttrs(state);
		applyStyles(this, cssVars);
		applyStateDataAttrs(this, state, VolumeSliderDataAttrs);
		applyElementProps(this, { hidden: state.hidden ? "" : void 0 });
		this.#provider.setValue({
			state,
			stateAttrMap: VolumeSliderDataAttrs,
			pointerValue: this.#core.valueFromPercent(state.pointerPercent),
			thumbAttrs: {
				...thumbAttrs,
				"aria-label": translateText(thumbAttrs["aria-label"], this.#i18n.value),
				"aria-valuetext": translateText(thumbAttrs["aria-valuetext"], this.#i18n.value, this.#core.getValueTextParams(state))
			},
			thumbProps: this.#slider.thumbProps,
			formatValue: (value) => `${Math.round(value)}%`
		});
	}
	#setVolume(percent) {
		this.#volumeState.value?.setVolume(this.#core.valueFromPercent(percent) / 100);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/volume-slider.js
safeDefine(VolumeSliderElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/slider/track.js
var SliderTrackElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: sliderContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-slider-track";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/slider-track.js
safeDefine(SliderTrackElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/slider/fill.js
var SliderFillElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: sliderContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-slider-fill";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/slider-fill.js
safeDefine(SliderFillElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/slider/thumb.js
var SliderThumbElement = class extends UIElement {
	static {
		this.tagName = "media-slider-thumb";
	}
	#ctx = new s$1(this, {
		context: sliderContext,
		subscribe: true
	});
	#disconnect = null;
	#thumbPropsApplied = false;
	connectedCallback() {
		super.connectedCallback();
		this.#disconnect = new AbortController();
		this.#thumbPropsApplied = false;
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#disconnect?.abort();
		this.#disconnect = null;
		this.#thumbPropsApplied = false;
	}
	update(_changed) {
		super.update(_changed);
		const ctx = this.#ctx.value;
		if (!ctx) return;
		if (!this.#thumbPropsApplied && this.#disconnect) {
			applyElementProps(this, ctx.thumbProps, { signal: this.#disconnect.signal });
			this.#thumbPropsApplied = true;
		}
		applyElementProps(this, ctx.thumbAttrs);
		applyStateDataAttrs(this, ctx.state, ctx.stateAttrMap);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/slider-thumb.js
safeDefine(SliderThumbElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/time/element.js
var TimeElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.type = TimeCore.defaultProps.type;
		this.negativeSign = TimeCore.defaultProps.negativeSign;
		this.label = "";
		this.toggle = TimeCore.defaultProps.toggle;
		this.#core = new TimeCore();
		this.#state = new PlayerController(this, playerContext, selectTime);
		this.#buffer = new PlayerController(this, playerContext, selectBuffer);
		this.#i18n = new I18nController(this, i18nContext);
		this.#signSpan = document.createElement("span");
		this.#textNode = new Text();
		this.#disconnect = null;
		this.#listening = false;
		this.#activeType = TimeCore.defaultProps.type;
		this.#handleClick = (event) => {
			if (event.defaultPrevented || !this.toggle || !this.#state.value || !this.#hasTimeRange()) return;
			this.#toggleType();
		};
		this.#handleKeyDown = (event) => {
			if (event.defaultPrevented || !isInteractiveActivation(event)) return;
			if (!this.toggle || !this.#state.value || !this.#hasTimeRange()) return;
			event.preventDefault();
			if (event.repeat) return;
			this.#toggleType();
		};
	}
	static {
		this.tagName = "media-time";
	}
	static {
		this.properties = {
			type: { type: String },
			negativeSign: {
				type: String,
				attribute: "negative-sign"
			},
			label: { type: String },
			toggle: { type: Boolean }
		};
	}
	#core;
	#state;
	#buffer;
	#i18n;
	#signSpan;
	#textNode;
	#disconnect;
	#listening;
	#activeType;
	connectedCallback() {
		super.connectedCallback();
		this.#disconnect = new AbortController();
		this.#syncListeners();
		if (!this.#signSpan.parentNode) {
			this.#signSpan.setAttribute("aria-hidden", "true");
			this.#signSpan.hidden = true;
			this.append(this.#signSpan, this.#textNode);
		}
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#disconnect?.abort();
		this.#disconnect = null;
		this.#listening = false;
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		if (changed.has("type") || changed.has("toggle")) this.#activeType = this.type;
	}
	update(changed) {
		super.update(changed);
		if (changed.has("toggle")) this.#syncListeners();
		const media = this.#state.value;
		if (!media) {
			this.#clearAttrs();
			return;
		}
		this.#core.setProps({
			type: this.toggle ? this.#activeType : this.type,
			negativeSign: this.negativeSign,
			label: this.label,
			toggle: this.toggle
		});
		this.#core.setMedia({
			...media,
			seekable: this.#buffer.value?.seekable ?? []
		});
		this.#core.setFormatLocale(this.#i18n.locale);
		const state = this.#core.getState();
		this.#signSpan.hidden = !state.negative;
		this.#signSpan.textContent = state.negative ? this.negativeSign : "";
		this.#textNode.textContent = state.text;
		const attrs = this.#core.getAttrs(state, this.type);
		const label = translateText(attrs["aria-label"], this.#i18n.value, this.#getLabelParams(state));
		const description = attrs["aria-description"] ? translateText(attrs["aria-description"], this.#i18n.value) : void 0;
		applyElementProps(this, {
			"aria-label": label,
			"aria-description": description,
			"aria-disabled": attrs["aria-disabled"],
			role: this.toggle ? attrs.role : "time",
			tabIndex: attrs.tabIndex,
			datetime: this.toggle || state.unavailable ? void 0 : state.datetime
		});
		applyStateDataAttrs(this, state, TimeDataAttrs);
	}
	#getLabelParams(state) {
		if (!this.#core.getLabelParams(state)) return void 0;
		const duration = formatTimeAsPhrase(Math.abs(state.seconds), { locale: this.#i18n.locale });
		const text = {
			current: elapsedSuffixText,
			duration: durationSuffixText,
			remaining: remainingSuffixText
		}[state.type];
		return { duration: translateText(text, this.#i18n.value, { duration }) };
	}
	#handleClick;
	#handleKeyDown;
	#toggleType() {
		if (this.type === "current") this.#activeType = this.#activeType === "remaining" ? "current" : "remaining";
		else this.#activeType = this.#activeType === "duration" ? "remaining" : "duration";
		this.requestUpdate();
	}
	#hasTimeRange() {
		const media = this.#state.value;
		if (!media) return false;
		return hasTimeRange({
			...media,
			seekable: this.#buffer.value?.seekable ?? []
		});
	}
	#syncListeners() {
		if (!this.toggle || !this.#disconnect || this.#listening) return;
		this.#listening = true;
		applyElementProps(this, {
			onClick: this.#handleClick,
			onKeyDown: this.#handleKeyDown
		}, { signal: this.#disconnect.signal });
	}
	#clearAttrs() {
		applyElementProps(this, {
			"aria-label": void 0,
			"aria-description": void 0,
			"aria-disabled": void 0,
			role: void 0,
			tabIndex: void 0,
			datetime: void 0,
			"data-type": void 0,
			"data-disabled": void 0,
			"data-unavailable": void 0
		});
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/time.js
safeDefine(TimeElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/time-slider/element.js
var TimeSliderElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.label = "";
		this.changeThrottle = TimeSliderCore.defaultProps.changeThrottle;
		this.step = TimeSliderCore.defaultProps.step;
		this.largeStep = TimeSliderCore.defaultProps.largeStep;
		this.orientation = TimeSliderCore.defaultProps.orientation;
		this.disabled = TimeSliderCore.defaultProps.disabled;
		this.thumbAlignment = TimeSliderCore.defaultProps.thumbAlignment;
		this.pauseOnDrag = TimeSliderCore.defaultProps.pauseOnDrag;
		this.#core = new TimeSliderCore();
		this.#controlsState = new PlayerController(this, playerContext, selectControls);
		this.#provider = new i(this, { context: sliderContext });
		this.#timeState = new PlayerController(this, playerContext, selectTime);
		this.#bufferState = new PlayerController(this, playerContext, selectBuffer);
		this.#playbackState = new PlayerController(this, playerContext, selectPlayback);
		this.#i18n = new I18nController(this, i18nContext);
		this.#slider = null;
		this.#disconnect = null;
		this.#releaseControlsLock = null;
	}
	static {
		this.tagName = "media-time-slider";
	}
	static {
		this.properties = {
			label: { type: String },
			changeThrottle: {
				type: Number,
				attribute: "change-throttle"
			},
			step: { type: Number },
			largeStep: {
				type: Number,
				attribute: "large-step"
			},
			orientation: { type: String },
			disabled: { type: Boolean },
			thumbAlignment: {
				type: String,
				attribute: "thumb-alignment"
			},
			pauseOnDrag: {
				type: Boolean,
				attribute: "pause-on-drag"
			}
		};
	}
	#core;
	#controlsState;
	#provider;
	#timeState;
	#bufferState;
	#playbackState;
	#i18n;
	#slider;
	#disconnect;
	#releaseControlsLock;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.#disconnect = new AbortController();
		const signal = this.#disconnect.signal;
		this.#slider = createSlider({
			getElement: () => this,
			getThumbElement: () => this.querySelector("media-slider-thumb"),
			getOrientation: () => this.orientation,
			isDisabled: () => {
				const time = this.#timeState.value;
				const buffer = this.#bufferState.value;
				return this.disabled || !time || !buffer || !hasTimeRange({
					...time,
					...buffer
				});
			},
			getPercent: () => {
				const media = this.#timeState.value;
				if (!media) return 0;
				return this.#core.percentFromValue(media.currentTime);
			},
			getStepPercent: () => this.#core.getStepPercent(),
			getLargeStepPercent: () => this.#core.getLargeStepPercent(),
			onValueCommit: (percent) => {
				const media = this.#timeState.value;
				if (media) media.seek(this.#core.rawValueFromPercent(percent));
			},
			changeThrottle: this.changeThrottle,
			onPressStart: () => {
				this.#releaseControlsLock ??= this.#controlsState.value?.requestControlsLock() ?? null;
			},
			onPressEnd: () => this.#releaseControlsVisibilityLock(),
			onDragStart: () => {
				this.#core.startDrag(this.#playbackState.value);
				this.dispatchEvent(new CustomEvent("drag-start", { bubbles: true }));
			},
			onDragEnd: () => {
				this.#core.endDrag(this.#playbackState.value);
				this.dispatchEvent(new CustomEvent("drag-end", { bubbles: true }));
			},
			adjustPercent: (raw, thumbSize, trackSize) => this.#core.adjustPercentForAlignment(raw, thumbSize, trackSize),
			onResize: () => this.requestUpdate()
		});
		applyElementProps(this, this.#slider.rootProps, { signal });
		applyStyles(this, this.#slider.rootStyle);
		this.#slider.input.subscribe(() => this.requestUpdate(), { signal });
	}
	disconnectedCallback() {
		this.#releaseControlsVisibilityLock();
		this.#resumeIfDragPaused();
		super.disconnectedCallback();
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	destroyCallback() {
		this.#releaseControlsVisibilityLock();
		this.#resumeIfDragPaused();
		this.#slider?.destroy();
		super.destroyCallback();
	}
	#resumeIfDragPaused() {
		this.#core.endDrag(this.#playbackState.value);
	}
	#releaseControlsVisibilityLock() {
		this.#releaseControlsLock?.();
		this.#releaseControlsLock = null;
	}
	willUpdate(_changed) {
		super.willUpdate(_changed);
		this.#core.setProps({
			label: this.label,
			changeThrottle: this.changeThrottle,
			step: this.step,
			largeStep: this.largeStep,
			orientation: this.orientation,
			disabled: this.disabled,
			thumbAlignment: this.thumbAlignment,
			pauseOnDrag: this.pauseOnDrag
		});
		this.#core.setFormatLocale(this.#i18n.locale);
	}
	update(_changed) {
		super.update(_changed);
		if (!this.#slider) return;
		const time = this.#timeState.value;
		const buffer = this.#bufferState.value;
		if (!time) return;
		this.#core.setInput(this.#slider.input.current);
		const media = {
			...time,
			...buffer ?? {
				buffered: [],
				seekable: []
			}
		};
		this.#core.setMedia(media);
		const state = this.#core.getState();
		const cssVars = getTimeSliderCSSVars(this.#slider.adjustForAlignment(state));
		const thumbAttrs = this.#core.getAttrs(state);
		applyStyles(this, cssVars);
		applyStateDataAttrs(this, state, TimeSliderDataAttrs);
		this.#provider.setValue({
			state,
			stateAttrMap: TimeSliderDataAttrs,
			pointerValue: this.#core.rawValueFromPercent(state.pointerPercent),
			thumbAttrs: {
				...thumbAttrs,
				"aria-label": translateText(thumbAttrs["aria-label"], this.#i18n.value),
				"aria-valuetext": translateText(thumbAttrs["aria-valuetext"], this.#i18n.value, this.#core.getValueTextParams(state))
			},
			thumbProps: this.#slider.thumbProps,
			formatValue: (value) => formatTime(value, state.duration, { locale: this.#i18n.locale })
		});
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/time-slider.js
safeDefine(TimeSliderElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/time-slider/chapters.js
var TimeSliderChaptersElement = class extends UIElement {
	static {
		this.tagName = "media-time-slider-chapters";
	}
	#segments = new SliderSegmentsCore();
	#core = new TimeSliderChaptersCore();
	#slider = new s$1(this, {
		context: sliderContext,
		subscribe: true
	});
	#textTrack = new PlayerController(this, playerContext, selectTextTrack);
	#buffer = new PlayerController(this, playerContext, selectBuffer);
	#time = new PlayerController(this, playerContext, selectTime);
	#rendered = new Map();
	#templateRoot = null;
	#templateChecked = false;
	connectedCallback() {
		super.connectedCallback();
		this.setAttribute("aria-hidden", "true");
	}
	update(_changed) {
		super.update(_changed);
		const slider = this.#slider.value;
		const duration = this.#time.value?.duration ?? 0;
		const templateRoot = this.#getTemplateRoot();
		if (!slider) return;
		applyStateDataAttrs(this, slider.state, slider.stateAttrMap);
		if (!templateRoot) return;
		const { chapters, ranges, max } = this.#core.getRanges(this.#textTrack.value?.chaptersCues ?? [], 0, duration);
		const geometry = this.#segments.getGeometry({
			ranges,
			min: 0,
			max,
			orientation: slider.state.orientation
		});
		const buffered = this.#buffer.value?.buffered ?? [];
		const bufferedEnd = buffered.length ? buffered[buffered.length - 1][1] : 0;
		const next = new Map();
		for (const segment of geometry) {
			const state = this.#core.getState(this.#segments.getState(segment, slider.state, slider.pointerValue), chapters, bufferedEnd);
			let root = this.#rendered.get(state.key);
			if (!root) root = cloneTemplateRoot(templateRoot, this.ownerDocument);
			this.#setStyle(root, "pointer-events", state.cue ? void 0 : "none");
			this.#setStyle(root, TimeSliderChapterCSSVars.start, state.startPercent);
			this.#setStyle(root, TimeSliderChapterCSSVars.end, state.endPercent);
			this.#setStyle(root, TimeSliderChapterCSSVars.width, state.width ?? state.height);
			this.#setStyle(root, TimeSliderChapterCSSVars.fill, `${state.fillPercent}%`);
			this.#setStyle(root, TimeSliderChapterCSSVars.buffer, `${state.bufferPercent}%`);
			applyStateDataAttrs(root, slider.state, slider.stateAttrMap);
			applyStateDataAttrs(root, state, TimeSliderChapterDataAttrs);
			next.set(state.key, root);
		}
		for (const [key, root] of this.#rendered) if (!next.has(key)) root.remove();
		let before = null;
		for (const root of [...next.values()].reverse()) {
			if (root.parentNode !== this || root.nextSibling !== before) this.insertBefore(root, before);
			before = root;
		}
		this.#rendered.clear();
		for (const [key, rendered] of next) this.#rendered.set(key, rendered);
	}
	#getTemplateRoot() {
		if (this.#templateChecked) return this.#templateRoot;
		const template = getTemplateElement(this);
		if (!template) {
			for (const node of [...this.childNodes]) node.remove();
			return null;
		}
		this.#templateChecked = true;
		const root = getTemplateRoot(template);
		for (const node of [...this.childNodes]) if (node !== template) node.remove();
		if (root?.namespaceURI !== "http://www.w3.org/1999/xhtml") return null;
		this.#templateRoot = root;
		return this.#templateRoot;
	}
	#setStyle(element, name, value) {
		if (value === void 0) element.style.removeProperty(name);
		else element.style.setProperty(name, value);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/time-slider-chapters.js
safeDefine(TimeSliderChaptersElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/slider/buffer.js
var SliderBufferElement = class extends ContextPartElement {
	constructor(..._args) {
		super(..._args);
		this.consumer = new s$1(this, {
			context: sliderContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-slider-buffer";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/slider-buffer.js
safeDefine(SliderBufferElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/slider/preview.js
var SliderPreviewElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.overflow = "clamp";
		this.#ctx = new s$1(this, {
			context: sliderContext,
			subscribe: true
		});
		this.#stopObservingResize = null;
		this.#width = 0;
	}
	static {
		this.tagName = "media-slider-preview";
	}
	static {
		this.properties = { overflow: { type: String } };
	}
	#ctx;
	#stopObservingResize;
	#width;
	connectedCallback() {
		super.connectedCallback();
		this.#stopObservingResize = observeResize(this, ([entry]) => {
			this.#width = entry.contentRect.width;
			this.#applyPosition();
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#stopObservingResize?.();
		this.#stopObservingResize = null;
	}
	#applyPosition() {
		applyStyles(this, getSliderPreviewStyle(this.#width, this.overflow));
	}
	update(_changed) {
		super.update(_changed);
		const ctx = this.#ctx.value;
		if (ctx) applyStateDataAttrs(this, ctx.state, ctx.stateAttrMap);
		this.#applyPosition();
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/slider-preview.js
safeDefine(SliderPreviewElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/thumbnail/element.js
var SHADOW_CSS = `\
:host {
  display: inline-block;
  overflow: hidden;
}
img,
::slotted(img) {
  display: block;
}`;
function createFallbackImage() {
	const img = document.createElement("img");
	img.alt = "";
	img.setAttribute("part", "image");
	img.setAttribute("aria-hidden", "true");
	img.setAttribute("decoding", "async");
	return img;
}
var ThumbnailElement = class extends UIElement {
	static {
		this.tagName = "media-thumbnail";
	}
	static {
		this.properties = {
			time: { type: Number },
			crossOrigin: {
				type: String,
				attribute: "crossorigin"
			},
			loading: { type: String },
			fetchPriority: {
				type: String,
				attribute: "fetchpriority"
			}
		};
	}
	#core;
	#shadow;
	#fallback;
	#children;
	#imageAttributes;
	#textTracks;
	#slots;
	#img;
	#thumbnails;
	#externalThumbnails;
	#lastTextTrack;
	#api;
	constructor() {
		super();
		this.time = 0;
		this.#core = new ThumbnailCore();
		this.#shadow = this.attachShadow({ mode: "open" });
		this.#fallback = createFallbackImage();
		this.#children = new MutationObserver(() => this.requestUpdate());
		this.#imageAttributes = new MutationObserver(() => this.requestUpdate());
		this.#textTracks = new PlayerController(this, playerContext, selectTextTrack);
		this.#slots = null;
		this.#img = null;
		this.#thumbnails = [];
		this.#api = null;
		const style = document.createElement("style");
		style.textContent = SHADOW_CSS;
		this.#shadow.append(style, document.createElement("slot"), this.#fallback);
	}
	get thumbnails() {
		return this.#externalThumbnails;
	}
	set thumbnails(value) {
		this.#externalThumbnails = value;
		this.requestUpdate();
	}
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.#api = createThumbnail({
			getContainer: () => this,
			getImg: () => this.#img,
			onStateChange: () => this.requestUpdate()
		});
		this.#children.observe(this, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ["src", "srcset"]
		});
		this.#slots = new AbortController();
		listen(this, "slotchange", () => this.requestUpdate(), { signal: this.#slots.signal });
		this.requestUpdate();
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#adopt(null);
		this.#children.disconnect();
		this.#slots?.abort();
		this.#slots = null;
		this.#api?.destroy();
		this.#api = null;
	}
	destroyCallback() {
		this.#api?.destroy();
		super.destroyCallback();
	}
	update(changed) {
		super.update(changed);
		const textTrack = this.#textTracks.value;
		if (this.#externalThumbnails) this.#thumbnails = this.#externalThumbnails;
		else if (textTrack !== this.#lastTextTrack) {
			this.#lastTextTrack = textTrack;
			this.#thumbnails = textTrack && textTrack.thumbnailCues.length > 0 ? mapCuesToThumbnails(textTrack.thumbnailCues, textTrack.thumbnailTrackSrc ?? void 0) : [];
		}
		const thumbnail = this.#core.findActiveThumbnail(this.#thumbnails, this.time);
		const img = findComposedElement(this, isHTMLImageElement) ?? this.#fallback;
		this.#adopt(img);
		applyElementProps(img, {
			crossorigin: this.#core.resolveCrossOrigin(this.crossOrigin, this.#inheritedCrossOrigin(textTrack)),
			loading: this.loading,
			fetchpriority: this.fetchPriority
		});
		this.#api?.updateSrc(thumbnail?.url);
		this.#applySource(thumbnail?.url);
		this.#api?.connect();
		if (!thumbnail) {
			this.#resetStyles();
			const state = this.#core.getState(false, false, void 0);
			applyElementProps(this, this.#core.getAttrs(state));
			applyStateDataAttrs(this, state, ThumbnailDataAttrs);
			return;
		}
		const api = this.#api;
		const state = this.#core.getState(api?.loading ?? false, api?.error ?? false, thumbnail);
		applyElementProps(this, this.#core.getAttrs(state));
		applyStateDataAttrs(this, state, ThumbnailDataAttrs);
		if (api?.naturalWidth && api.naturalHeight) {
			const constraints = api.readConstraints();
			const result = this.#core.resize(thumbnail, api.naturalWidth, api.naturalHeight, constraints);
			if (result) this.#applyResize(result);
		}
	}
	#inheritedCrossOrigin(textTrack) {
		return this.#externalThumbnails ? void 0 : textTrack?.thumbnailTrackCrossOrigin;
	}
	#applyResize(result) {
		this.style.width = `${result.containerWidth}px`;
		this.style.height = `${result.containerHeight}px`;
		const imgStyle = this.#img?.style;
		if (!imgStyle) return;
		imgStyle.width = `${result.imageWidth}px`;
		imgStyle.height = `${result.imageHeight}px`;
		imgStyle.maxWidth = "none";
		imgStyle.transform = result.offsetX || result.offsetY ? `translate(-${result.offsetX}px, -${result.offsetY}px)` : "";
	}
	#resetStyles() {
		this.style.width = "";
		this.style.height = "";
		const imgStyle = this.#img?.style;
		if (!imgStyle) return;
		imgStyle.width = "";
		imgStyle.height = "";
		imgStyle.maxWidth = "";
		imgStyle.transform = "";
	}
	#adopt(next) {
		if (next === this.#img) return;
		const previous = this.#img;
		if (previous) {
			this.#api?.disconnectImg(previous);
			this.#resetStyles();
			previous.removeAttribute("src");
			previous.removeAttribute("srcset");
		}
		this.#img = next;
		this.#imageAttributes.disconnect();
		if (next && next !== this.#fallback) this.#imageAttributes.observe(next, {
			attributes: true,
			attributeFilter: ["src", "srcset"]
		});
		if (next === this.#fallback) this.#shadow.append(this.#fallback);
		else if (next) this.#fallback.remove();
		this.#api?.updateSrc(void 0);
	}
	#applySource(src) {
		const img = this.#img;
		if (!img) return;
		img.removeAttribute("srcset");
		if (!src) img.removeAttribute("src");
		else if (img.getAttribute("src") !== src) img.setAttribute("src", src);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/slider/thumbnail.js
var SliderThumbnailElement = class extends ThumbnailElement {
	static {
		this.tagName = "media-slider-thumbnail";
	}
	#ctx = new s$1(this, {
		context: sliderContext,
		subscribe: true
	});
	update(changed) {
		const ctx = this.#ctx.value;
		if (ctx) this.time = ctx.pointerValue;
		super.update(changed);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/slider-thumbnail.js
safeDefine(SliderThumbnailElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/time-slider/chapter-title.js
var TimeSliderChapterTitleElement = class extends UIElement {
	static {
		this.tagName = "media-time-slider-chapter-title";
	}
	#core = new TimeSliderChaptersCore();
	#slider = new s$1(this, {
		context: sliderContext,
		subscribe: true
	});
	#textTrack = new PlayerController(this, playerContext, selectTextTrack);
	#time = new PlayerController(this, playerContext, selectTime);
	update(_changed) {
		super.update(_changed);
		const slider = this.#slider.value;
		if (!slider) return;
		const duration = this.#time.value?.duration ?? 0;
		const { chapters } = this.#core.getRanges(this.#textTrack.value?.chaptersCues ?? [], 0, duration);
		const keyboard = slider.state.interactive && !slider.state.pointing && !slider.state.dragging;
		const value = slider.state.pointing || slider.state.dragging ? slider.pointerValue : slider.state.value;
		const chapter = this.#core.findChapter(chapters, value);
		this.textContent = chapter?.cue?.text ?? "";
		if (keyboard) {
			this.removeAttribute("aria-hidden");
			this.setAttribute("aria-live", "polite");
		} else {
			this.setAttribute("aria-hidden", "true");
			this.removeAttribute("aria-live");
		}
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/time-slider-chapter-title.js
safeDefine(TimeSliderChapterTitleElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/slider/value.js
var SliderValueElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.type = "current";
		this.#ctx = new s$1(this, {
			context: sliderContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-slider-value";
	}
	static {
		this.properties = { type: { type: String } };
	}
	#ctx;
	connectedCallback() {
		super.connectedCallback();
		this.setAttribute("aria-live", "off");
	}
	update(_changed) {
		super.update(_changed);
		const ctx = this.#ctx.value;
		if (!ctx) return;
		const value = this.type === "pointer" ? ctx.pointerValue : ctx.state.value;
		this.textContent = ctx.formatValue ? ctx.formatValue(value, this.type) : String(Math.round(value));
		applyStateDataAttrs(this, ctx.state, ctx.stateAttrMap);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/slider-value.js
safeDefine(SliderValueElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/command-for.js
function toggleCommandTarget(host, commandfor) {
	const root = host.getRootNode();
	const target = ("getElementById" in root ? root.getElementById(commandfor) : null) ?? root.querySelector(`#${CSS.escape(commandfor)}`);
	if (!target || !("open" in target)) return;
	const popup = target;
	popup.open = !popup.open;
}
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/captions-button/element.js
function getCaptionTrackCount(state) {
	return state.textTrackList.filter(isCaptionOrSubtitleTrack).length;
}
var CaptionsButtonElement = class extends MediaButtonElement {
	constructor(..._args) {
		super(..._args);
		this.commandfor = void 0;
		this.menuFor = void 0;
		this.#defaultCommandfor = void 0;
		this.core = new CaptionsButtonCore();
		this.stateAttrMap = CaptionsButtonDataAttrs;
		this.mediaState = new PlayerController(this, playerContext, selectTextTrack);
		this.hotkeyAction = "toggleSubtitles";
	}
	static {
		this.tagName = "media-captions-button";
	}
	static {
		this.properties = {
			label: { type: String },
			disabled: { type: Boolean },
			commandfor: { type: String },
			menuFor: {
				type: String,
				attribute: "menu-for"
			}
		};
	}
	#defaultCommandfor;
	connectedCallback() {
		super.connectedCallback();
		if (this.commandfor && this.commandfor !== this.menuFor) this.#defaultCommandfor = this.commandfor;
	}
	activate(state, event) {
		if (this.menuFor && getCaptionTrackCount(state) > 1) {
			if (event instanceof KeyboardEvent) toggleCommandTarget(this, this.menuFor);
			return;
		}
		this.core.toggle(state);
	}
	getIsButtonDisabled() {
		const media = this.mediaState.value;
		if (super.getIsButtonDisabled()) return true;
		if (media && getCaptionTrackCount(media) === 0) return true;
		return false;
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		if (changed.has("commandfor") && this.commandfor !== this.menuFor) this.#defaultCommandfor = this.commandfor;
		if (changed.has("commandfor") || changed.has("menuFor")) this.#syncCommandFor();
	}
	update(changed) {
		super.update(changed);
		const media = this.mediaState.value;
		if (!media) return;
		this.#syncCommandFor(media);
		if (this.menuFor && getCaptionTrackCount(media) > 1) applyElementProps(this, { "aria-disabled": this.getIsButtonDisabled() ? "true" : void 0 });
	}
	#syncCommandFor(media) {
		const state = media ?? this.mediaState.value;
		const target = state && this.menuFor && getCaptionTrackCount(state) > 1 ? this.menuFor : this.#defaultCommandfor;
		if (target) this.setAttribute("commandfor", target);
		else this.removeAttribute("commandfor");
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/captions-button.js
safeDefine(CaptionsButtonElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/radio-group/context.js
var radioGroupContext = n(Symbol("@videojs/radio-group"));
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/menu/context.js
var MENU_CONTEXT_KEY = Symbol("@videojs/menu");
var MENU_GROUP_CONTEXT_KEY = Symbol("@videojs/menu-group");
var menuContext = n(MENU_CONTEXT_KEY);
var menuGroupContext = n(MENU_GROUP_CONTEXT_KEY);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/menu/element.js
var MenuElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.open = MenuCore.defaultProps.open;
		this.defaultOpen = MenuCore.defaultProps.defaultOpen;
		this.side = MenuCore.defaultProps.side;
		this.align = MenuCore.defaultProps.align;
		this.closeOnEscape = MenuCore.defaultProps.closeOnEscape;
		this.closeOnOutsideClick = MenuCore.defaultProps.closeOnOutsideClick;
		this.boundary = "container";
		this.#core = new MenuCore();
		this.#provider = new i(this, { context: menuContext });
		this.#position = new PositionController(this);
		this.#controlsState = new PlayerController(this, playerContext, selectControls);
		this.#containerCtx = new s$1(this, {
			context: containerContext,
			subscribe: true
		});
		this.#popupGroupCtx = new s$1(this, { context: popupGroupContext });
		this.#menu = null;
		this.#popup = null;
		this.#snapshot = null;
		this.#disconnect = null;
		this.#triggerAbort = null;
		this.#currentTrigger = null;
		this.#triggerWasDisabled = false;
		this.#triggerWasHidden = false;
		this.#releaseControlsLock = null;
		this.#optionStates = new Map();
		this.#optionState = null;
		this.#handleFocusOut = (event) => {
			this.#menu?.contentProps.onFocusOut(event);
		};
		this.#setOptionState = (source, optionState) => {
			const previous = this.#optionStates.get(source);
			if (optionState && isSameOptionState$1(previous, optionState)) return;
			if (!optionState && !previous) return;
			if (optionState) this.#optionStates.set(source, optionState);
			else this.#optionStates.delete(source);
			this.#optionState = resolveMenuOptionState(this.#optionStates.values());
			if ((this.#optionState?.disabled || this.#optionState?.hidden) && this.open) this.close("imperative-action");
			this.#syncOptionState(this.#currentTrigger);
		};
	}
	static {
		this.tagName = "media-menu";
	}
	static {
		this.properties = {
			open: { type: Boolean },
			defaultOpen: {
				type: Boolean,
				attribute: "default-open"
			},
			side: { type: String },
			align: { type: String },
			closeOnEscape: {
				type: Boolean,
				attribute: "close-on-escape"
			},
			closeOnOutsideClick: {
				type: Boolean,
				attribute: "close-on-outside-click"
			},
			boundary: { type: String }
		};
	}
	#core;
	#provider;
	#position;
	#controlsState;
	#containerCtx;
	#popupGroupCtx;
	#menu;
	#popup;
	#snapshot;
	#disconnect;
	#triggerAbort;
	#currentTrigger;
	#triggerWasDisabled;
	#triggerWasHidden;
	#releaseControlsLock;
	#optionStates;
	#optionState;
	get menu() {
		return this.#menu;
	}
	get popup() {
		return this.#popup;
	}
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.setAttribute(POPUP_HOST_ATTR, "");
		this.#disconnect = new AbortController();
		this.#popup = createMenuPopup();
		this.#popup.setElement(this);
		this.#menu = createMenu({
			transition: createTransition(),
			onOpenChange: (nextOpen, details) => {
				if (this.dispatchEvent(new CustomEvent("open-change", {
					bubbles: true,
					cancelable: true,
					composed: true,
					detail: {
						open: nextOpen,
						...details
					}
				}))) this.open = nextOpen;
			},
			closeOnEscape: () => this.closeOnEscape,
			closeOnOutsideClick: () => this.closeOnOutsideClick,
			group: () => this.#popupGroupCtx.value
		});
		this.#menu.setPopupElement(this);
		applyElementProps(this, { onFocusOut: this.#handleFocusOut }, { signal: this.#disconnect.signal });
		if (this.#snapshot) this.#snapshot.track(this.#menu.input);
		else this.#snapshot = new SnapshotController(this, this.#menu.input);
	}
	disconnectedCallback() {
		this.#releaseControlsVisibilityLock();
		super.disconnectedCallback();
		this.#position.cleanup();
		this.#cleanupTrigger();
		this.#popup?.destroy();
		this.#popup = null;
		this.#menu?.destroy();
		this.#menu = null;
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	close(reason = "imperative-action") {
		this.#menu?.close(reason);
	}
	openMenu(reason = "imperative-action") {
		this.#menu?.open(reason);
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		if (!this.hasUpdated && this.defaultOpen && !this.open) this.open = true;
		this.#core.setProps({
			open: this.open,
			defaultOpen: this.defaultOpen,
			side: this.side,
			align: this.align,
			closeOnEscape: this.closeOnEscape,
			closeOnOutsideClick: this.closeOnOutsideClick
		});
		if (this.#menu && changed.has("open")) this.#menu.syncOpen(this.open);
	}
	update(changed) {
		super.update(changed);
		if (!this.#menu || !this.#popup) return;
		const input = this.#menu.input.current;
		this.#core.setInput({
			...input,
			isSubmenu: false
		});
		const state = this.#core.getState();
		if (state.open) this.#releaseControlsLock ??= this.#controlsState.value?.requestControlsLock() ?? null;
		else this.#releaseControlsVisibilityLock();
		const triggerElement = this.#position.findTrigger();
		this.#syncTrigger(triggerElement);
		applyElementProps(this, this.#core.getPopupAttrs());
		applyStateDataAttrs(this, state, MenuPopupDataAttrs);
		if (state.open) tryShowPopover(this);
		else tryHidePopover(this);
		if (this.#currentTrigger) {
			applyElementProps(this.#currentTrigger, this.#core.getTriggerAttrs(state, this.#menu.contentElement?.id));
			this.#syncOptionState(this.#currentTrigger);
		}
		if (!state.open) this.#position.cleanup();
		else {
			this.#popup.sync();
			const positionOptions = getRootPositionOptions(state.side, state.align);
			if (positionOptions && this.#currentTrigger) this.#position.sync({
				anchorName: this.id,
				position: positionOptions,
				trigger: this.#currentTrigger,
				boundary: this.boundary,
				container: this.#containerCtx.value?.container ?? null,
				cssVars: MenuPositioningCSSVars,
				trackResize: false,
				onSideChange: (side) => this.setAttribute(MenuPopupDataAttrs.side, side)
			});
		}
		this.#provider.setValue({
			core: this.#core,
			menu: this.#menu,
			popup: this.#popup,
			state,
			setOptionState: this.#setOptionState
		});
	}
	#releaseControlsVisibilityLock() {
		this.#releaseControlsLock?.();
		this.#releaseControlsLock = null;
	}
	#handleFocusOut;
	#syncTrigger(triggerElement) {
		if (triggerElement === this.#currentTrigger) return;
		this.#position.cleanup();
		this.#cleanupTrigger();
		this.#currentTrigger = triggerElement;
		this.#triggerWasDisabled = triggerElement ? isTriggerExplicitlyDisabled$1(triggerElement) : false;
		this.#triggerWasHidden = triggerElement?.hidden === true;
		this.#menu?.setTriggerElement(triggerElement);
		if (triggerElement && this.#menu) {
			this.#triggerAbort = new AbortController();
			applyElementProps(triggerElement, this.#menu.triggerProps, { signal: this.#triggerAbort.signal });
			this.#syncOptionState(triggerElement);
		}
	}
	#setOptionState;
	#syncOptionState(trigger) {
		if (!trigger) return;
		applyElementProps(trigger, {
			disabled: this.#triggerWasDisabled || this.#optionState?.disabled || void 0,
			"aria-disabled": this.#triggerWasDisabled || this.#optionState?.disabled ? "true" : void 0,
			"data-availability": this.#optionState?.availability,
			hidden: this.#triggerWasHidden || this.#optionState?.hidden || void 0
		});
		const value = trigger.querySelector("[data-part~=\"value\"], [data-part~=\"hint\"]");
		if (value && value.textContent !== this.#optionState?.value) value.textContent = this.#optionState?.value ?? "";
	}
	#cleanupTrigger() {
		if (this.#currentTrigger) {
			applyElementProps(this.#currentTrigger, {
				"aria-expanded": void 0,
				"aria-haspopup": void 0,
				"aria-controls": void 0,
				disabled: this.#triggerWasDisabled || void 0,
				"aria-disabled": this.#triggerWasDisabled ? "true" : void 0,
				"data-availability": void 0,
				hidden: this.#triggerWasHidden || void 0
			});
			const value = this.#currentTrigger.querySelector("[data-part~=\"value\"], [data-part~=\"hint\"]");
			if (value?.textContent) value.textContent = "";
		}
		this.#triggerAbort?.abort();
		this.#triggerAbort = null;
		this.#currentTrigger = null;
		this.#triggerWasDisabled = false;
		this.#triggerWasHidden = false;
	}
};
function isSameOptionState$1(a, b) {
	return a?.value === b.value && a.disabled === b.disabled && a.hidden === b.hidden && a.availability === b.availability;
}
function isTriggerExplicitlyDisabled$1(trigger) {
	return trigger.hasAttribute("disabled") || "disabled" in trigger && trigger.disabled === true;
}
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/menu.js
safeDefine(MenuElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/menu/content.js
var idCounter = 0;
var MenuContentElement = class MenuContentElement extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.open = false;
		this.defaultOpen = false;
		this.#root = new s$1(this, {
			context: menuContext,
			subscribe: true
		});
		this.#provider = new i(this, { context: menuContext });
		this.#core = new MenuCore();
		this.#generatedId = `vjs-menu-content-${idCounter++}`;
		this.#context = null;
		this.#menu = null;
		this.#parentMenu = null;
		this.#rootMenu = null;
		this.#ownsMenu = false;
		this.#disconnect = null;
		this.#cleanupRegistration = null;
		this.#cleanupParentRegistration = null;
		this.#optionStates = new Map();
		this.#optionSource = Symbol("menu");
		this.#optionState = null;
		this.#optionParent = null;
		this.#stateTrigger = null;
		this.#triggerWasDisabled = false;
		this.#triggerWasHidden = false;
		this.#wasActive = false;
		this.#normalizing = false;
		this.#handleKeyDown = (event) => {
			const isNavigationKey = isMenuNavigationKey(event);
			const defaultPrevented = event.defaultPrevented;
			this.#menu?.contentProps.onKeyDown(event);
			if (this.#parentMenu && (event.key === "ArrowLeft" || event.key === "Escape") && !defaultPrevented) {
				event.preventDefault();
				this.#menu?.close("escape");
			}
			if (event.key !== "Escape" && isNavigationKey) event.stopPropagation();
		};
		this.#handleFocusOut = (event) => {
			this.#menu?.contentProps.onFocusOut(event);
		};
		this.#setOptionState = (source, optionState) => {
			const previous = this.#optionStates.get(source);
			if (optionState && isSameOptionState(previous, optionState)) return;
			if (!optionState && !previous) return;
			if (optionState) this.#optionStates.set(source, optionState);
			else this.#optionStates.delete(source);
			this.#optionState = resolveMenuOptionState(this.#optionStates.values());
			if ((this.#optionState?.disabled || this.#optionState?.hidden) && this.open && this.#parentMenu) this.close("imperative-action");
			this.#syncOptionState(this.#findTrigger());
			this.#optionParent?.setOptionState(this.#optionSource, this.#optionState);
		};
	}
	static {
		this.tagName = "media-menu-content";
	}
	static {
		this.properties = {
			open: { type: Boolean },
			defaultOpen: {
				type: Boolean,
				attribute: "default-open"
			}
		};
	}
	#root;
	#provider;
	#core;
	#generatedId;
	#context;
	#menu;
	#parentMenu;
	#rootMenu;
	#ownsMenu;
	#disconnect;
	#cleanupRegistration;
	#cleanupParentRegistration;
	#optionStates;
	#optionSource;
	#optionState;
	#optionParent;
	#stateTrigger;
	#triggerWasDisabled;
	#triggerWasHidden;
	#wasActive;
	#normalizing;
	get context() {
		return this.#context;
	}
	connectedCallback() {
		super.connectedCallback();
		if (this.#normalizing) return;
		this.#disconnect = new AbortController();
		applyElementProps(this, {
			onKeyDown: this.#handleKeyDown,
			onFocusOut: this.#handleFocusOut
		}, { signal: this.#disconnect.signal });
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		if (this.#normalizing) return;
		this.#cleanupMenu();
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	openMenu(reason = "imperative-action") {
		this.#menu?.open(reason);
	}
	close(reason = "imperative-action") {
		this.#menu?.close(reason);
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		if (!this.hasUpdated && this.defaultOpen && !this.open) this.open = true;
		if (this.#ownsMenu && this.#menu && changed.has("open")) this.#menu.syncOpen(this.open);
	}
	update(changed) {
		super.update(changed);
		const root = this.#root.value ?? null;
		if (!root) return;
		if (!this.id) this.id = this.#generatedId;
		const trigger = this.#findTrigger();
		const parentContent = trigger?.closest(MenuContentElement.tagName) ?? null;
		if (parentContent && !parentContent.context) {
			this.hidden = true;
			requestAnimationFrame(() => this.requestUpdate());
			return;
		}
		const parentMenu = parentContent?.context?.menu ?? null;
		const isSubmenu = parentMenu !== null;
		if (root.menu !== this.#rootMenu || parentMenu !== this.#parentMenu) {
			this.#cleanupMenu();
			this.#rootMenu = root.menu;
			this.#parentMenu = parentMenu;
			this.#setupMenu(root, parentMenu);
		}
		this.#setOptionParent(parentContent?.context ?? root);
		const menu = this.#menu;
		if (!menu) return;
		const input = menu.input.current;
		this.#core.setInput({
			...input,
			isSubmenu
		});
		const state = this.#core.getState();
		const active = !isSubmenu || state.open || state.status === "ending";
		applyElementProps(this, {
			...this.#core.getContentAttrs(),
			hidden: !active
		});
		applyStateDataAttrs(this, state, MenuContentDataAttrs);
		if (trigger) {
			menu.setTriggerElement(trigger);
			applyElementProps(trigger, this.#core.getTriggerAttrs(state, active ? this.id : void 0));
			this.#syncOptionState(trigger);
		}
		if (isSubmenu && active && !this.#wasActive) menu.highlightFirstItem({ preventScroll: true });
		this.#wasActive = active;
		this.#context = {
			core: this.#core,
			menu,
			popup: root.popup,
			state,
			setOptionState: this.#setOptionState
		};
		this.#provider.setValue(this.#context);
		root.popup.sync();
		this.#normalize();
	}
	#setupMenu(root, parentMenu) {
		if (parentMenu !== null) {
			this.#ownsMenu = true;
			this.#menu = createMenu({
				transition: createTransition(),
				onOpenChange: (nextOpen, details) => {
					if (this.dispatchEvent(new CustomEvent("open-change", {
						bubbles: true,
						cancelable: true,
						composed: true,
						detail: {
							open: nextOpen,
							...details
						}
					}))) this.open = nextOpen;
				},
				closeOnEscape: () => true,
				closeOnOutsideClick: () => false
			});
			this.#menu.setPopupElement(this);
			this.#cleanupParentRegistration = parentMenu.registerSubmenu(this.#menu);
			const signal = this.#disconnect?.signal;
			if (signal) this.#menu.input.subscribe(() => this.requestUpdate(), { signal });
			this.#menu.syncOpen(this.open);
		} else {
			this.#ownsMenu = false;
			this.#menu = root.menu;
		}
		this.#cleanupRegistration = root.popup.registerContent({
			menu: this.#menu,
			parent: parentMenu,
			element: this
		});
	}
	#cleanupMenu() {
		this.#cleanupRegistration?.();
		this.#cleanupRegistration = null;
		this.#cleanupParentRegistration?.();
		this.#cleanupParentRegistration = null;
		this.#setOptionParent(null);
		this.#clearOptionState();
		this.#optionStates.clear();
		this.#optionState = null;
		if (this.#ownsMenu) this.#menu?.destroy();
		this.#menu = null;
		this.#context = null;
		this.#rootMenu = null;
		this.#parentMenu = null;
		this.#ownsMenu = false;
		this.#wasActive = false;
	}
	#findTrigger() {
		if (!this.id) return null;
		return [...this.getRootNode().querySelectorAll("[commandfor], media-menu-item")].find((element) => element.getAttribute("commandfor") === this.id || element.commandfor === this.id) ?? null;
	}
	#normalize() {
		const popup = this.closest("media-menu");
		if (!popup || this.parentElement === popup) return;
		this.#normalizing = true;
		popup.append(this);
		this.#normalizing = false;
	}
	#handleKeyDown;
	#handleFocusOut;
	#setOptionState;
	#setOptionParent(parent) {
		if (parent?.menu === this.#optionParent?.menu) {
			this.#optionParent = parent;
			return;
		}
		this.#optionParent?.setOptionState(this.#optionSource, null);
		this.#optionParent = parent;
		this.#optionParent?.setOptionState(this.#optionSource, this.#optionState);
	}
	#syncOptionState(trigger) {
		if (trigger !== this.#stateTrigger) {
			this.#clearOptionState();
			this.#stateTrigger = trigger;
			this.#triggerWasDisabled = trigger ? isTriggerExplicitlyDisabled(trigger) : false;
			this.#triggerWasHidden = trigger?.hidden === true;
		}
		if (!trigger) return;
		const disabled = this.#optionState?.disabled || this.#triggerWasDisabled;
		applyElementProps(trigger, {
			disabled: disabled || void 0,
			"aria-disabled": disabled ? "true" : void 0,
			"data-availability": this.#optionState?.availability,
			hidden: this.#triggerWasHidden || this.#optionState?.hidden || void 0
		});
		const value = trigger.querySelector("[data-part~=\"value\"], [data-part~=\"hint\"]");
		if (value && value.textContent !== this.#optionState?.value) value.textContent = this.#optionState?.value ?? "";
	}
	#clearOptionState() {
		const trigger = this.#stateTrigger;
		if (!trigger) return;
		applyElementProps(trigger, {
			disabled: this.#triggerWasDisabled || void 0,
			"aria-disabled": this.#triggerWasDisabled ? "true" : void 0,
			"data-availability": void 0,
			hidden: this.#triggerWasHidden || void 0
		});
		const value = trigger.querySelector("[data-part~=\"value\"], [data-part~=\"hint\"]");
		if (value?.textContent) value.textContent = "";
		this.#stateTrigger = null;
		this.#triggerWasDisabled = false;
		this.#triggerWasHidden = false;
	}
};
function isSameOptionState(a, b) {
	return a?.value === b.value && a.disabled === b.disabled && a.hidden === b.hidden && a.availability === b.availability;
}
function isTriggerExplicitlyDisabled(trigger) {
	return trigger.hasAttribute("disabled") || "disabled" in trigger && trigger.disabled === true;
}
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/menu-content.js
safeDefine(MenuContentElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/menu/item.js
var MenuItemElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.disabled = false;
		this.commandfor = void 0;
		this.#ctx = new s$1(this, {
			context: menuContext,
			subscribe: true
		});
		this.#disconnect = null;
		this.#registeredMenu = null;
		this.#cleanupRegistration = null;
	}
	static {
		this.tagName = "media-menu-item";
	}
	static {
		this.properties = {
			disabled: { type: Boolean },
			commandfor: { type: String }
		};
	}
	#ctx;
	#disconnect;
	#registeredMenu;
	#cleanupRegistration;
	connectedCallback() {
		super.connectedCallback();
		this.#disconnect = new AbortController();
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#cleanupRegistration?.();
		this.#cleanupRegistration = null;
		this.#registeredMenu = null;
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	update(_changed) {
		super.update(_changed);
		const ctx = this.#ctx.value;
		if (!ctx || !this.#disconnect) return;
		if (this.#registeredMenu !== ctx.menu) {
			this.#cleanupRegistration?.();
			this.#registeredMenu = ctx.menu;
			this.#cleanupRegistration = ctx.menu.registerItem(this);
			applyElementProps(this, {
				onClick: (event) => {
					const currentCtx = this.#ctx.value;
					if (!currentCtx || this.#isDisabled()) return;
					const target = this.commandfor;
					if (target) this.#openSubmenu(target);
					else {
						const select = new CustomEvent("select", {
							bubbles: true,
							cancelable: true
						});
						if (!this.dispatchEvent(select)) {
							event.preventDefault();
							return;
						}
						completeMenuItemSelection(currentCtx.menu);
					}
					event.preventDefault();
				},
				onKeyDown: (event) => {
					if (!this.#ctx.value || this.#isDisabled() || event.key !== "ArrowRight") return;
					const target = this.commandfor;
					if (!target) return;
					this.#openSubmenu(target);
					event.preventDefault();
				},
				onPointerenter: () => {
					const currentCtx = this.#ctx.value;
					if (!this.#isDisabled()) currentCtx?.menu.highlight(this, {
						focus: false,
						pointer: true
					});
				}
			}, { signal: this.#disconnect.signal });
		}
		const hasSubmenu = Boolean(this.commandfor);
		applyElementProps(this, {
			role: "menuitem",
			"aria-disabled": this.#isDisabled() ? "true" : void 0,
			...hasSubmenu && {
				"aria-haspopup": "menu",
				"aria-expanded": "false",
				"data-has-submenu": ""
			}
		});
	}
	#openSubmenu(id) {
		this.getRootNode().querySelector(`#${CSS.escape(id)}`)?.openMenu?.("click");
	}
	#isDisabled() {
		return this.disabled || this.getAttribute("aria-disabled") === "true";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/menu-item.js
safeDefine(MenuItemElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/menu/separator.js
var MenuSeparatorElement = class extends UIElement {
	static {
		this.tagName = "media-menu-separator";
	}
	update(_changed) {
		super.update(_changed);
		applyElementProps(this, { role: "separator" });
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/menu-separator.js
safeDefine(MenuSeparatorElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/radio-group/element.js
var RadioGroupElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.value = "";
		this.#provider = new i(this, { context: radioGroupContext });
	}
	static {
		this.properties = { value: { type: String } };
	}
	#provider;
	update(changed) {
		super.update(changed);
		this.#provider.setValue({
			value: this.value,
			onValueChange: (next) => {
				this.value = next;
				this.dispatchEvent(new CustomEvent("value-change", {
					detail: { value: next },
					bubbles: true
				}));
			}
		});
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/menu/group-controller.js
var MenuGroupController = class {
	#host;
	#provider;
	#contextValue = { registerLabel: (id) => this.#registerLabel(id) };
	#labelId;
	#appliedLabelId;
	constructor(host) {
		this.#host = host;
		this.#provider = new i(host, {
			context: menuGroupContext,
			initialValue: this.#contextValue
		});
	}
	applyProps() {
		const currentLabelledBy = this.#host.getAttribute("aria-labelledby") ?? void 0;
		const hasExplicitLabelledBy = currentLabelledBy !== void 0 && currentLabelledBy !== this.#appliedLabelId;
		if (this.#host.hasAttribute("aria-label") || hasExplicitLabelledBy) {
			if (this.#appliedLabelId && currentLabelledBy === this.#appliedLabelId) this.#host.removeAttribute("aria-labelledby");
			this.#appliedLabelId = void 0;
			applyElementProps(this.#host, { role: "group" });
			return;
		}
		this.#appliedLabelId = this.#labelId;
		applyElementProps(this.#host, {
			role: "group",
			"aria-labelledby": this.#labelId
		});
	}
	#registerLabel(id) {
		this.#labelId = id;
		this.#provider.setValue(this.#contextValue);
		this.#host.requestUpdate();
		return () => {
			if (this.#labelId !== id) return;
			this.#labelId = void 0;
			this.#host.requestUpdate();
		};
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/menu/radio-item.js
var MenuRadioItemElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.value = "";
		this.disabled = false;
		this.#menuCtx = new s$1(this, {
			context: menuContext,
			subscribe: true
		});
		this.#groupCtx = new s$1(this, {
			context: radioGroupContext,
			subscribe: true
		});
		this.#disconnect = null;
		this.#registered = false;
		this.#cleanupRegistration = null;
	}
	static {
		this.tagName = "media-menu-radio-item";
	}
	static {
		this.properties = {
			value: { type: String },
			disabled: { type: Boolean }
		};
	}
	#menuCtx;
	#groupCtx;
	#disconnect;
	#registered;
	#cleanupRegistration;
	connectedCallback() {
		super.connectedCallback();
		this.#disconnect = new AbortController();
		this.#registered = false;
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#cleanupRegistration?.();
		this.#cleanupRegistration = null;
		this.#disconnect?.abort();
		this.#disconnect = null;
		this.#registered = false;
	}
	update(_changed) {
		super.update(_changed);
		const menuCtx = this.#menuCtx.value;
		const groupCtx = this.#groupCtx.value;
		if (!menuCtx || !groupCtx || !this.#disconnect) return;
		if (!this.#registered) {
			this.#registered = true;
			this.#cleanupRegistration = menuCtx.menu.registerItem(this);
			applyElementProps(this, {
				onClick: () => {
					const currentMenuCtx = this.#menuCtx.value;
					const currentGroupCtx = this.#groupCtx.value;
					if (!currentMenuCtx || !currentGroupCtx || this.disabled) return;
					currentGroupCtx.onValueChange(this.value);
					completeMenuItemSelection(currentMenuCtx.menu);
				},
				onPointerenter: () => {
					const currentMenuCtx = this.#menuCtx.value;
					if (!this.disabled) currentMenuCtx?.menu.highlight(this, {
						focus: false,
						pointer: true
					});
				}
			}, { signal: this.#disconnect.signal });
		}
		const checked = groupCtx.value === this.value;
		applyElementProps(this, {
			role: "menuitemradio",
			"aria-checked": String(checked),
			"aria-disabled": this.disabled ? "true" : void 0
		});
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/menu/radio-group.js
var MenuRadioGroupElement = class extends RadioGroupElement {
	static {
		this.tagName = "media-menu-radio-group";
	}
	#group = new MenuGroupController(this);
	#menu = new s$1(this, {
		context: menuContext,
		subscribe: true
	});
	#optionSource = Symbol("menu-option");
	#ariaLabel = null;
	#optionMenu = null;
	#setOptionState = null;
	disconnectedCallback() {
		this.#clearMenuOptionState();
		super.disconnectedCallback();
	}
	update(changed) {
		super.update(changed);
		this.#group.applyProps();
	}
	setItemLabel(item, label) {
		const labelPart = item.querySelector("[data-part~=\"label\"]");
		if (labelPart) labelPart.textContent = label;
		else item.textContent = label;
	}
	applyDefaultAriaLabel(label) {
		if (this.hasAttribute("aria-labelledby")) return;
		const current = this.getAttribute("aria-label");
		if (current !== null && current !== this.#ariaLabel) return;
		this.#ariaLabel = label;
		this.setAttribute("aria-label", label);
	}
	publishMenuOptionState(disabled, hidden, availability) {
		const context = this.#menu.value ?? null;
		if (context?.menu !== this.#optionMenu) {
			this.#clearMenuOptionState();
			this.#optionMenu = context?.menu ?? null;
			this.#setOptionState = context?.setOptionState ?? null;
		}
		if (!this.#setOptionState) return;
		const selectedItem = findElementChild(this, (item) => item instanceof MenuRadioItemElement && item.value === this.value);
		const value = selectedItem?.querySelector("[data-part~=\"label\"]")?.textContent ?? selectedItem?.textContent?.trim() ?? "";
		this.#setOptionState(this.#optionSource, {
			value,
			disabled,
			hidden,
			availability
		});
	}
	#clearMenuOptionState() {
		this.#setOptionState?.(this.#optionSource, null);
		this.#optionMenu = null;
		this.#setOptionState = null;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/i18n/cache-key.js
function cacheKey(text, params) {
	return JSON.stringify([text, params]);
}
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/menu/item-indicator.js
var MenuItemIndicatorElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.checked = false;
		this.forceMount = false;
	}
	static {
		this.tagName = "media-menu-item-indicator";
	}
	static {
		this.properties = {
			checked: { type: Boolean },
			forceMount: {
				type: Boolean,
				attribute: "force-mount"
			}
		};
	}
	update(_changed) {
		super.update(_changed);
		const hidden = !this.checked && !this.forceMount;
		applyElementProps(this, {
			"aria-hidden": "true",
			hidden
		});
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/radio-options/controller.js
var RadioOptionsController = class {
	#host;
	#config;
	#contentKey = "";
	#translator = null;
	#disconnect = null;
	constructor(host, config) {
		this.#host = host;
		this.#config = config;
		host.addController(this);
	}
	hostConnected() {
		this.#disconnect = new AbortController();
		this.#host.addEventListener("value-change", this.#handleValueChange, { signal: this.#disconnect.signal });
	}
	hostDisconnected() {
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	hostDestroyed() {
		this.hostDisconnected();
	}
	sync(state, translator, locale) {
		this.#host.value = state.value;
		applyElementProps(this.#host, {
			"aria-disabled": state.disabled ? "true" : void 0,
			hidden: state.hidden ? "" : void 0
		});
		const template = getTemplateElement(this.#host);
		const templateRoot = template ? getTemplateRoot(template) : null;
		const itemRoot = templateRoot?.localName === MenuRadioItemElement.tagName ? templateRoot : null;
		const contentKey = `${state.options.map((option) => `${option.value}:${cacheKey(option.label, option.labelParams)}:${this.#config.getOptionCacheKey?.(option) ?? ""}`).join("|")}::${locale}::${template?.innerHTML ?? ""}`;
		if (contentKey !== this.#contentKey || translator !== this.#translator) {
			this.#contentKey = contentKey;
			this.#translator = translator;
			for (const child of [...this.#host.children]) {
				if (child === template) continue;
				child.remove();
			}
			const items = state.options.map((option) => {
				const item = itemRoot ? cloneTemplateRoot(itemRoot, this.#host.ownerDocument) : this.#host.ownerDocument.createElement(MenuRadioItemElement.tagName);
				item.value = option.value;
				this.#config.setItemAttributes?.(item, option);
				const label = translateText(option.label, translator, option.labelParams);
				if (this.#config.renderItem) this.#config.renderItem(item, label, option);
				else this.#setItemLabel(item, label);
				return item;
			});
			this.#host.append(...items);
		}
		const optionsByValue = new Map(state.options.map((option) => [option.value, option]));
		for (const item of this.#host.querySelectorAll(MenuRadioItemElement.tagName)) {
			const checked = item.value === state.value;
			const option = optionsByValue.get(item.value);
			item.disabled = state.disabled || option?.disabled === true;
			for (const indicator of item.querySelectorAll(MenuItemIndicatorElement.tagName)) indicator.checked = checked;
		}
	}
	#handleValueChange = (event) => {
		if (event.target !== this.#host) return;
		const { value } = event.detail;
		this.#config.onValueChange(value);
	};
	#setItemLabel(item, label) {
		const labelPart = item.querySelector("[data-part~=\"label\"]");
		if (labelPart) labelPart.textContent = label;
		else item.textContent = label;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/quality-radio-group/element.js
var QualityRadioGroupElement = class extends MenuRadioGroupElement {
	constructor(..._args) {
		super(..._args);
		this.disabled = false;
		this.label = "";
		this.formatRendition = QualityRadioGroupCore.defaultProps.formatRendition;
		this.#core = new QualityRadioGroupCore();
		this.#i18n = new I18nController(this, i18nContext);
		this.#mediaState = new PlayerController(this, playerContext, selectQuality);
		this.#options = new RadioOptionsController(this, {
			renderItem: (item, label, option) => this.#setContent(item, label, option.tier, option.badge),
			setItemAttributes: (item, option) => item.setAttribute("data-rendition", option.value),
			getOptionCacheKey: (option) => `${option.tier ?? ""}:${option.badge ?? ""}`,
			onValueChange: (value) => {
				const media = this.#mediaState.value;
				if (media) this.#core.selectValue(media, value);
			}
		});
	}
	static {
		this.tagName = "media-quality-radio-group";
	}
	static {
		this.properties = {
			...MenuRadioGroupElement.properties,
			disabled: { type: Boolean },
			label: { type: String }
		};
	}
	#core;
	#i18n;
	#mediaState;
	#options;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
	}
	update(changed) {
		const media = this.#mediaState.value;
		let state = null;
		if (media) {
			this.#core.setProps({
				formatRendition: this.formatRendition,
				disabled: this.disabled,
				label: this.label
			});
			this.#core.setMedia(media);
			state = this.#core.getState();
			this.applyDefaultAriaLabel(translateText(this.#core.getLabel(state), this.#i18n.value));
			this.#options.sync(state, this.#i18n.value, this.#i18n.locale);
			this.publishMenuOptionState(state.disabled, state.hidden, state.availability);
		} else this.publishMenuOptionState(true, true, "unsupported");
		super.update(changed);
		if (state) applyStateDataAttrs(this, state, QualityRadioGroupDataAttrs);
	}
	#setContent(item, label, tier, badge) {
		const labelPart = item.querySelector("[data-part~=\"label\"]");
		const tierPart = item.querySelector("[data-part~=\"tier\"]");
		const badgePart = item.querySelector("[data-part~=\"badge\"]");
		if (labelPart) labelPart.textContent = label;
		if (tierPart) {
			tierPart.textContent = tier ?? "";
			tierPart.hidden = !tier;
		}
		if (badgePart) {
			badgePart.textContent = badge ?? "";
			badgePart.hidden = !badge;
		}
		if (!labelPart && !tierPart && !badgePart) item.textContent = [
			label,
			tier,
			badge
		].filter(Boolean).join(" ");
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/quality-radio-group.js
safeDefine(QualityRadioGroupElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/menu-radio-item.js
safeDefine(MenuRadioItemElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/menu-item-indicator.js
safeDefine(MenuItemIndicatorElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/audio-track-radio-group/element.js
var AudioTrackRadioGroupElement = class extends MenuRadioGroupElement {
	constructor(..._args) {
		super(..._args);
		this.disabled = false;
		this.label = "";
		this.formatTrack = AudioTrackRadioGroupCore.defaultProps.formatTrack;
		this.#core = new AudioTrackRadioGroupCore();
		this.#i18n = new I18nController(this, i18nContext);
		this.#mediaState = new PlayerController(this, playerContext, selectAudioTrack);
		this.#options = new RadioOptionsController(this, {
			setItemAttributes: (item, option) => item.setAttribute("data-track", option.value),
			onValueChange: (value) => {
				const media = this.#mediaState.value;
				if (media) this.#core.selectValue(media, value);
			}
		});
	}
	static {
		this.tagName = "media-audio-track-radio-group";
	}
	static {
		this.properties = {
			...MenuRadioGroupElement.properties,
			disabled: { type: Boolean },
			label: { type: String }
		};
	}
	#core;
	#i18n;
	#mediaState;
	#options;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
	}
	update(changed) {
		const media = this.#mediaState.value;
		let state = null;
		if (media) {
			this.#core.setProps({
				formatTrack: this.formatTrack,
				disabled: this.disabled,
				label: this.label
			});
			this.#core.setMedia(media);
			state = this.#core.getState();
			this.applyDefaultAriaLabel(translateText(this.#core.getLabel(state), this.#i18n.value));
			this.#options.sync(state, this.#i18n.value, this.#i18n.locale);
			this.publishMenuOptionState(state.disabled, state.hidden, state.availability);
		} else this.publishMenuOptionState(true, true, "unsupported");
		super.update(changed);
		if (state) applyStateDataAttrs(this, state, AudioTrackRadioGroupDataAttrs);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/audio-track-radio-group.js
safeDefine(AudioTrackRadioGroupElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/playback-rate-radio-group/element.js
var PlaybackRateRadioGroupElement = class extends MenuRadioGroupElement {
	constructor(..._args) {
		super(..._args);
		this.disabled = false;
		this.formatRate = PlaybackRateRadioGroupCore.defaultProps.formatRate;
		this.#core = new PlaybackRateRadioGroupCore();
		this.#i18n = new I18nController(this, i18nContext);
		this.#mediaState = new PlayerController(this, playerContext, selectPlaybackRate);
		this.#options = new RadioOptionsController(this, {
			setItemAttributes: (item, option) => item.setAttribute("data-rate", option.value),
			onValueChange: (value) => {
				const media = this.#mediaState.value;
				if (media) this.#core.selectValue(media, value);
			}
		});
	}
	static {
		this.tagName = "media-playback-rate-radio-group";
	}
	static {
		this.properties = {
			...MenuRadioGroupElement.properties,
			disabled: { type: Boolean }
		};
	}
	#core;
	#i18n;
	#mediaState;
	#options;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
	}
	update(changed) {
		const media = this.#mediaState.value;
		let state = null;
		if (media) {
			this.#core.setProps({
				formatRate: this.formatRate,
				disabled: this.disabled
			});
			this.#core.setMedia(media);
			state = this.#core.getState();
			this.applyDefaultAriaLabel(translateText(this.#core.getLabel(state), this.#i18n.value, this.#core.getLabelParams(state)));
			this.#options.sync(state, this.#i18n.value, this.#i18n.locale);
			this.publishMenuOptionState(state.disabled, state.hidden, state.availability);
		} else this.publishMenuOptionState(true, true, "unsupported");
		super.update(changed);
		if (state) applyStateDataAttrs(this, state, PlaybackRateRadioGroupDataAttrs);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/playback-rate-radio-group.js
safeDefine(PlaybackRateRadioGroupElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/captions-radio-group/element.js
var CaptionsRadioGroupElement = class extends MenuRadioGroupElement {
	constructor(..._args) {
		super(..._args);
		this.disabled = false;
		this.label = "";
		this.formatTrack = CaptionsRadioGroupCore.defaultProps.formatTrack;
		this.#core = new CaptionsRadioGroupCore();
		this.#i18n = new I18nController(this, i18nContext);
		this.#mediaState = new PlayerController(this, playerContext, selectTextTrack);
		this.#options = new RadioOptionsController(this, {
			setItemAttributes: (item, option) => item.setAttribute("data-track", option.value),
			onValueChange: (value) => {
				const media = this.#mediaState.value;
				if (media) this.#core.selectValue(media, value);
			}
		});
	}
	static {
		this.tagName = "media-captions-radio-group";
	}
	static {
		this.properties = {
			...MenuRadioGroupElement.properties,
			disabled: { type: Boolean },
			label: { type: String }
		};
	}
	#core;
	#i18n;
	#mediaState;
	#options;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
	}
	update(changed) {
		const media = this.#mediaState.value;
		let state = null;
		if (media) {
			this.#core.setProps({
				formatTrack: this.formatTrack,
				disabled: this.disabled,
				label: this.label
			});
			this.#core.setMedia(media);
			state = this.#core.getState();
			this.applyDefaultAriaLabel(translateText(this.#core.getLabel(state), this.#i18n.value));
			this.#options.sync(state, this.#i18n.value, this.#i18n.locale);
			this.publishMenuOptionState(state.disabled, state.hidden, state.availability);
		} else this.publishMenuOptionState(true, true, "unsupported");
		super.update(changed);
		if (state) applyStateDataAttrs(this, state, CaptionsRadioGroupDataAttrs);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/captions-radio-group.js
safeDefine(CaptionsRadioGroupElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/cast-button/element.js
var CastButtonElement = class extends MediaButtonElement {
	constructor(..._args) {
		super(..._args);
		this.core = new CastButtonCore();
		this.stateAttrMap = CastButtonDataAttrs;
		this.mediaState = new PlayerController(this, playerContext, selectRemotePlayback);
	}
	static {
		this.tagName = "media-cast-button";
	}
	activate(state) {
		return this.core.toggle(state);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/cast-button.js
safeDefine(CastButtonElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/airplay-button/element.js
var AirPlayButtonElement = class extends MediaButtonElement {
	constructor(..._args) {
		super(..._args);
		this.core = new AirPlayButtonCore();
		this.stateAttrMap = AirPlayButtonDataAttrs;
		this.mediaState = new PlayerController(this, playerContext, selectRemotePlayback);
	}
	static {
		this.tagName = "media-airplay-button";
	}
	activate(state) {
		this.core.toggle(state);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/airplay-button.js
safeDefine(AirPlayButtonElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/pip-button/element.js
var PiPButtonElement = class extends MediaButtonElement {
	constructor(..._args) {
		super(..._args);
		this.core = new PiPButtonCore();
		this.stateAttrMap = PiPButtonDataAttrs;
		this.mediaState = new PlayerController(this, playerContext, selectPiP);
		this.hotkeyAction = "togglePictureInPicture";
	}
	static {
		this.tagName = "media-pip-button";
	}
	activate(state) {
		return this.core.toggle(state);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/pip-button.js
safeDefine(PiPButtonElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/fullscreen-button/element.js
var FullscreenButtonElement = class extends MediaButtonElement {
	constructor(..._args) {
		super(..._args);
		this.core = new FullscreenButtonCore();
		this.stateAttrMap = FullscreenButtonDataAttrs;
		this.mediaState = new PlayerController(this, playerContext, selectFullscreen);
		this.hotkeyAction = "toggleFullscreen";
		this.#container = new s$1(this, {
			context: containerContext,
			subscribe: true
		});
	}
	static {
		this.tagName = "media-fullscreen-button";
	}
	#container;
	activate(state, _event, source) {
		if (source === "pointer") this.#container.value?.container?.focus({ preventScroll: true });
		return this.core.toggle(state);
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/fullscreen-button.js
safeDefine(FullscreenButtonElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/hotkey/element.js
var HotkeyElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.keys = "";
		this.action = "";
		this.value = void 0;
		this.disabled = false;
		this.target = "player";
		this.#player = new PlayerController(this, playerContext);
		this.#container = new s$1(this, {
			context: containerContext,
			callback: () => this.requestUpdate(),
			subscribe: true
		});
		this.#cleanup = null;
	}
	static {
		this.tagName = "media-hotkey";
	}
	static {
		this.properties = {
			keys: { type: String },
			action: { type: String },
			value: { type: Number },
			disabled: { type: Boolean },
			target: { type: String }
		};
	}
	#player;
	#container;
	#cleanup;
	connectedCallback() {
		super.connectedCallback();
		this.style.display = "none";
		this.#register();
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#unregister();
	}
	update(changed) {
		super.update(changed);
		if (this.isConnected) {
			this.#unregister();
			this.#register();
		}
	}
	#register() {
		const store = this.#player.value;
		const container = this.#container.value?.container;
		if (!this.keys || !this.action || !store || !container) return;
		const resolver = resolveHotkeyAction(this.action);
		if (!resolver) return;
		const { value, action } = this;
		this.#cleanup = createHotkey(container, {
			keys: this.keys,
			action,
			value,
			target: this.target,
			disabled: this.disabled,
			repeatable: !isHotkeyToggleAction(action),
			onActivate: (_event, key) => {
				resolver({
					store,
					key,
					value
				});
			}
		});
	}
	#unregister() {
		this.#cleanup?.();
		this.#cleanup = null;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/hotkey.js
safeDefine(HotkeyElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/gesture/element.js
var GestureElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.type = "";
		this.action = "";
		this.value = void 0;
		this.pointer = void 0;
		this.region = void 0;
		this.disabled = false;
		this.#player = new PlayerController(this, playerContext);
		this.#container = new s$1(this, {
			context: containerContext,
			callback: () => this.requestUpdate(),
			subscribe: true
		});
		this.#cleanup = null;
	}
	static {
		this.tagName = "media-gesture";
	}
	static {
		this.properties = {
			type: { type: String },
			action: { type: String },
			value: { type: Number },
			pointer: { type: String },
			region: { type: String },
			disabled: { type: Boolean }
		};
	}
	#player;
	#container;
	#cleanup;
	connectedCallback() {
		super.connectedCallback();
		this.style.display = "none";
		this.#register();
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#unregister();
	}
	update(changed) {
		super.update(changed);
		if (this.isConnected) {
			this.#unregister();
			this.#register();
		}
	}
	#register() {
		const store = this.#player.value;
		const container = this.#container.value?.container;
		if (!this.type || !this.action || !store || !container) return;
		const resolver = resolveGestureAction(this.action);
		if (!resolver) return;
		const { value, region } = this;
		const actionValue = getGestureActionValue(this.action, region, value);
		const onActivate = (event) => {
			resolver({
				store,
				value: actionValue,
				event
			});
		};
		const options = {
			pointer: this.pointer,
			region,
			disabled: this.disabled,
			action: this.action,
			value: actionValue
		};
		if (this.type === "doubletap") this.#cleanup = createDoubleTapGesture(container, onActivate, options);
		else if (this.type === "tap") this.#cleanup = createTapGesture(container, onActivate, options);
	}
	#unregister() {
		this.#cleanup?.();
		this.#cleanup = null;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/gesture.js
safeDefine(GestureElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/status-announcer/element.js
var StatusAnnouncerElement = class extends UIElement {
	static {
		this.tagName = "media-status-announcer";
	}
	static {
		this.properties = { closeDelay: {
			type: Number,
			attribute: "close-delay"
		} };
	}
	#i18n = new I18nController(this, i18nContext);
	#core = new StatusAnnouncerCore();
	#storeUnsubscribe = null;
	#player = new s$1(this, {
		context: playerContext,
		callback: (store) => this.#reconnect(store),
		subscribe: true
	});
	#container = new s$1(this, {
		context: containerContext,
		subscribe: true
	});
	#disconnect = null;
	#liveText = null;
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.setAttribute("role", "status");
		this.#ensureLiveText();
		this.#disconnect = new AbortController();
		this.#core.state.subscribe(() => this.requestUpdate(), { signal: this.#disconnect.signal });
		this.#reconnect();
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#storeUnsubscribe?.();
		this.#storeUnsubscribe = null;
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	destroyCallback() {
		this.#storeUnsubscribe?.();
		this.#core.destroy();
		super.destroyCallback();
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		this.#core.setProps({
			closeDelay: this.closeDelay,
			labels: createStatusAnnouncerLabels(this.#i18n.value, this.#i18n.locale),
			shouldAnnounce: () => shouldAnnounceStatusChange(this.#container.value?.container)
		});
	}
	update(changed) {
		super.update(changed);
		const label = this.#core.state.current.label;
		const liveText = this.#ensureLiveText();
		if (label === null) liveText.replaceChildren();
		else liveText.replaceChildren(document.createTextNode(label));
	}
	#reconnect(store = this.#player.value) {
		this.#storeUnsubscribe?.();
		this.#storeUnsubscribe = null;
		if (!store) {
			this.#core.resetSnapshot();
			return;
		}
		this.#storeUnsubscribe = subscribeToStatusAnnouncer(store, this.#core);
	}
	#ensureLiveText() {
		if (this.#liveText?.isConnected) return this.#liveText;
		const existing = this.querySelector("[data-status-announcer-content]");
		this.#liveText = existing ?? document.createElement("span");
		this.#liveText.setAttribute("data-status-announcer-content", "");
		if (!existing) this.append(this.#liveText);
		return this.#liveText;
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/status-announcer.js
safeDefine(StatusAnnouncerElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/input-indicator/element.js
var InputIndicatorElement = class extends UIElement {
	constructor(..._args) {
		super(..._args);
		this.player = new PlayerController(this, playerContext);
		this.container = new s$1(this, {
			context: containerContext,
			callback: () => this.#reconnect(),
			subscribe: true
		});
		this.#disconnect = null;
		this.#inputActionUnsubscribe = null;
		this.#visibilityUnsubscribe = null;
		this.#visibilityHandle = null;
		this.#lastGeneration = 0;
		this.#snapshot = null;
	}
	get options() {
		return {};
	}
	#disconnect;
	#inputActionUnsubscribe;
	#visibilityUnsubscribe;
	#visibilityHandle;
	#lastGeneration;
	#snapshot;
	#getVisibilityHandle() {
		return this.#visibilityHandle ??= { close: () => this.core.close() };
	}
	#payloadSnapshot() {
		return this.#snapshot ?? this.core.state.current;
	}
	connectedCallback() {
		super.connectedCallback();
		if (this.destroyed) return;
		this.#snapshot = this.core.state.current;
		this.#disconnect = new AbortController();
		this.core.state.subscribe(() => this.requestUpdate(), { signal: this.#disconnect.signal });
		this.transition.state.subscribe(() => this.requestUpdate(), { signal: this.#disconnect.signal });
		this.hidden = true;
		this.#reconnect();
	}
	disconnectedCallback() {
		super.disconnectedCallback();
		this.#inputActionUnsubscribe?.();
		this.#visibilityUnsubscribe?.();
		this.#inputActionUnsubscribe = null;
		this.#visibilityUnsubscribe = null;
		this.#disconnect?.abort();
		this.#disconnect = null;
	}
	destroyCallback() {
		this.#inputActionUnsubscribe?.();
		this.#visibilityUnsubscribe?.();
		this.core.destroy();
		this.transition.destroy();
		this.liveIndicator.remove();
		super.destroyCallback();
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		this.syncCoreProps();
	}
	update(changed) {
		super.update(changed);
		this.#syncTransition();
		const currentState = this.core.state.current;
		const transitionState = this.transition.state.current;
		if (!isIndicatorPresent(currentState, transitionState)) {
			this.liveIndicator.remove();
			return;
		}
		const state = getRenderedIndicatorState(currentState, this.#payloadSnapshot(), transitionState);
		this.liveIndicator.render(state);
	}
	#syncTransition() {
		const currentState = this.core.state.current;
		if (currentState.open) {
			this.#snapshot = currentState;
			if (this.#lastGeneration !== currentState.generation) {
				this.#lastGeneration = currentState.generation;
				const transitionState = this.transition.state.current;
				if (!transitionState.active || this.options.replayOnUpdate !== false) this.transition.open(this.liveIndicator.element);
				else if (transitionState.status === "ending") this.transition.cancel();
			}
			return;
		}
		const { active, status } = this.transition.state.current;
		if (active && status !== "ending") this.transition.close(this.liveIndicator.element);
	}
	#reconnect() {
		if (!this.container) return;
		this.#inputActionUnsubscribe?.();
		this.#visibilityUnsubscribe?.();
		this.#inputActionUnsubscribe = null;
		this.#visibilityUnsubscribe = null;
		const container = this.container.value?.container;
		if (!container) return;
		const visibility = getIndicatorVisibilityCoordinator(container);
		const visibilityHandle = this.#getVisibilityHandle();
		this.#visibilityUnsubscribe = visibility.register(visibilityHandle);
		this.#inputActionUnsubscribe = subscribeToInputActions(container, (event) => {
			if (this.core.processEvent(event, getMediaSnapshot(this.player.value))) visibility.show(visibilityHandle);
		});
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/input-indicator/live-indicator.js
var LiveIndicator = class {
	#host;
	#dataAttrs;
	#render;
	constructor(options) {
		this.#host = options.host;
		this.#dataAttrs = options.dataAttrs;
		this.#render = options.render;
	}
	get element() {
		return this.#host;
	}
	render(state) {
		this.#host.hidden = false;
		applyStateDataAttrs(this.#host, state, this.#dataAttrs);
		this.#render(this.#host, state);
		return this.#host;
	}
	remove() {
		this.#host.hidden = true;
		for (const key in this.#dataAttrs) {
			const name = this.#dataAttrs[key];
			if (name) this.#host.removeAttribute(name);
		}
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/volume-indicator/element.js
var VolumeIndicatorElement = class extends InputIndicatorElement {
	static {
		this.tagName = "media-volume-indicator";
	}
	static {
		this.properties = { closeDelay: {
			type: Number,
			attribute: "close-delay"
		} };
	}
	#i18n = new I18nController(this, i18nContext);
	#core = new VolumeIndicatorCore();
	#transition = createTransition();
	#liveIndicator = new LiveIndicator({
		host: this,
		dataAttrs: VolumeIndicatorDataAttrs,
		render: renderVolumeIndicator
	});
	#options = { replayOnUpdate: false };
	get core() {
		return this.#core;
	}
	get transition() {
		return this.#transition;
	}
	get liveIndicator() {
		return this.#liveIndicator;
	}
	get options() {
		return this.#options;
	}
	syncCoreProps() {
		this.#core.setProps({
			closeDelay: this.closeDelay,
			labels: createInputIndicatorLabels(this.#i18n.value)
		});
	}
};
function renderVolumeIndicator(element, state) {
	const fill = element.querySelector("media-volume-indicator-fill");
	const value = element.querySelector("media-volume-indicator-value");
	if (state.fill) fill?.style.setProperty(VolumeIndicatorCSSVars.fill, state.fill);
	else fill?.style.removeProperty(VolumeIndicatorCSSVars.fill);
	if (value) value.textContent = getVolumeIndicatorDisplayValue(state);
}
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/volume-indicator.js
safeDefine(VolumeIndicatorElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/volume-indicator/fill.js
var VolumeIndicatorFillElement = class extends UIElement {
	static {
		this.tagName = "media-volume-indicator-fill";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/volume-indicator-fill.js
safeDefine(VolumeIndicatorFillElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/volume-indicator/value.js
var VolumeIndicatorValueElement = class extends UIElement {
	static {
		this.tagName = "media-volume-indicator-value";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/volume-indicator-value.js
safeDefine(VolumeIndicatorValueElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/status-indicator/element.js
var StatusIndicatorElement = class extends InputIndicatorElement {
	static {
		this.tagName = "media-status-indicator";
	}
	static {
		this.properties = {
			actions: { type: String },
			closeDelay: {
				type: Number,
				attribute: "close-delay"
			}
		};
	}
	#i18n = new I18nController(this, i18nContext);
	#core = new StatusIndicatorCore();
	#transition = createTransition();
	#liveIndicator = new LiveIndicator({
		host: this,
		dataAttrs: StatusIndicatorDataAttrs,
		render: renderStatusIndicator
	});
	#options = { replayOnUpdate: false };
	get core() {
		return this.#core;
	}
	get transition() {
		return this.#transition;
	}
	get liveIndicator() {
		return this.#liveIndicator;
	}
	get options() {
		return this.#options;
	}
	syncCoreProps() {
		this.#core.setProps({
			actions: parseActions(this.actions),
			closeDelay: this.closeDelay,
			labels: createInputIndicatorLabels(this.#i18n.value)
		});
	}
};
function parseActions(actions) {
	return actions?.split(/[\s,]+/).filter(Boolean);
}
function renderStatusIndicator(element, state) {
	const value = element.querySelector("media-status-indicator-value");
	if (!value) return;
	value.textContent = getStatusIndicatorDisplayValue(state);
}
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/status-indicator.js
safeDefine(StatusIndicatorElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/status-indicator/value.js
var StatusIndicatorValueElement = class extends UIElement {
	static {
		this.tagName = "media-status-indicator-value";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/status-indicator-value.js
safeDefine(StatusIndicatorValueElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/seek-indicator/element.js
var SeekIndicatorElement = class extends InputIndicatorElement {
	static {
		this.tagName = "media-seek-indicator";
	}
	static {
		this.properties = { closeDelay: {
			type: Number,
			attribute: "close-delay"
		} };
	}
	#core = new SeekIndicatorCore();
	#transition = createTransition();
	#liveIndicator = new LiveIndicator({
		host: this,
		dataAttrs: SeekIndicatorDataAttrs,
		render: renderSeekIndicator
	});
	get core() {
		return this.#core;
	}
	get transition() {
		return this.#transition;
	}
	get liveIndicator() {
		return this.#liveIndicator;
	}
	syncCoreProps() {
		this.#core.setProps({ closeDelay: this.closeDelay });
	}
};
function renderSeekIndicator(element, state) {
	const value = element.querySelector("media-seek-indicator-value");
	if (!value) return;
	value.textContent = getSeekIndicatorDisplayValue(state);
}
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/seek-indicator.js
safeDefine(SeekIndicatorElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/ui/seek-indicator/value.js
var SeekIndicatorValueElement = class extends UIElement {
	static {
		this.tagName = "media-seek-indicator-value";
	}
};
//#endregion
//#region node_modules/@videojs/html/dist/default/define/ui/seek-indicator-value.js
safeDefine(SeekIndicatorValueElement);
//#endregion
//#region node_modules/@videojs/html/dist/default/internal/skins/default-video/register.js
registerIcons("default", {
	"airplay-enter": airPlayEnterIcon,
	"airplay-exit": airPlayExitIcon,
	"captions-off": captionsOffIcon,
	"captions-on": captionsOnIcon,
	"cast-enter": castEnterIcon,
	"cast-exit": castExitIcon,
	check: checkIcon,
	chevron: chevronIcon,
	"fullscreen-enter": fullscreenEnterIcon,
	"fullscreen-exit": fullscreenExitIcon,
	gear: gearIcon,
	pause: pauseIcon,
	"pip-enter": pipEnterIcon,
	"pip-exit": pipExitIcon,
	play: playIcon,
	restart: restartIcon,
	speech: speechIcon,
	speed: speedIcon,
	spinner: spinnerIcon,
	switches: switchesIcon,
	"volume-high": volumeHighIcon,
	"volume-low": volumeLowIcon,
	"volume-off": volumeOffIcon
});
//#endregion
//#region node_modules/@videojs/html/dist/default/define/video/skin.js
safeDefine(VideoSkinElement);
//#endregion
