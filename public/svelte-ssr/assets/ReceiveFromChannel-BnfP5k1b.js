import { i as lifecycle_function_unavailable, n as ensure_array_like, r as html, t as attr_class } from "./server-B66HaswT.js";
import { Application, Controller } from "@hotwired/stimulus";
//#region node_modules/svelte/src/index-server.js
function mount() {
	lifecycle_function_unavailable("mount");
}
function hydrate() {
	lifecycle_function_unavailable("hydrate");
}
function unmount() {
	lifecycle_function_unavailable("unmount");
}
//#endregion
//#region node_modules/@csedl/svelte-on-rails/src/utils.js
function componentRenderError(component, error, ssr = false) {
	return `
    <div class="client-side-svelte-render-error"
    style="
      padding: 1.5rem;
      margin: 1rem 0;
      border: 2px solid #ef4444;
      background: #fef2f2;
      color: #991b1b;
      border-radius: 0.5rem;
      font-family: system-ui, sans-serif;
    ">
      <strong style="font-size: 1.2em;">Component failed to render${ssr ? " server-side" : ""}</strong>
    
      <p class="error-message"
        style="margin: 0.4rem 0 0.4rem;"
      >
        ${error.message || "Unknown rendering error"}
      </p>
       <div style="display: block;">
        <code style="margin: 0.75rem 0 0;">${component}</code><br>
      </div>
      <small style="color: #7f1d1d; opacity: 0.8; margin-top: 1rem; display: block;">
        ${ssr ? "This is Server Side rendered. When Hydrated, you will see a more detailed error message." : "Check browser console for full details."}
      </small>
    </div>
  `;
}
function validateOptions(givenOptions, validations) {
	const validKeys = Object.keys(validations);
	for (const option of Object.keys(givenOptions)) {
		if (!validKeys.includes(option)) throw new Error(`Invalid option: "${option}". Available options are:\n • ${validKeys.map((k) => `"${k}"`).join("\n • ")}`);
		const expectedType = validations[option];
		const actualType = typeof givenOptions[option];
		if (actualType !== expectedType) throw new Error(`Option «${option}»: expected type «${expectedType}», but received «${actualType}» (value: ${JSON.stringify(givenOptions[option])})`);
	}
}
//#endregion
//#region node_modules/@csedl/svelte-on-rails/src/hydrate-build/initializeSvelteComponent.js
async function initializeSvelteComponent(element) {
	const action = element.innerHTML.trim() ? "hydrate" : "mount";
	const componentKey = element.getAttribute("data-component")?.trim();
	if (!componentKey) {
		console.warn("[SOR] Missing data-component attribute");
		return;
	}
	debugLog(`start ${action} for ${componentKey}`);
	const Component = await SvelteOnRails.loadComponent(componentKey);
	let props = {};
	const propsString = element.getAttribute("data-props");
	if (propsString) try {
		props = JSON.parse(propsString);
	} catch (e) {
		console.error(`[SOR] Error parsing data-props for ${componentKey}:`, e);
	}
	try {
		let instance;
		if (action === "mount") {
			element.innerHTML = "";
			instance = mount(Component, {
				target: element,
				props
			});
		} else instance = hydrate(Component, {
			target: element,
			props
		});
		element.setAttribute("data-svelte-status", "initialized");
		element.classList.add("hydrated");
		debugLog(`Success: ${action} ${componentKey}`, instance);
		return {
			instance,
			status: "SUCCESS",
			componentName: componentKey
		};
	} catch (e) {
		console.error(`[SOR] Failed to ${action} ${componentKey}:`, e);
		element.setAttribute("data-svelte-status", "error");
		element.innerHTML = componentRenderError(componentKey, e);
	}
}
//#endregion
//#region node_modules/@csedl/svelte-on-rails/src/hydrate-build/svelte-on-rails-controller.js
var svelte_on_rails_controller_default = class extends Controller {
	svelteInstance = {};
	connect() {
		if (this.element.getAttribute("data-svelte-status") === "do-not-hydrate-me") {
			debugLog(`Skipping hydration of component ${this.element.getAttribute("data-component")}`);
			return;
		}
		initializeSvelteComponent(this.element, false).then((r) => {
			this.svelteInstance = r;
			debugLog("HYDRATED", r);
		});
	}
	disconnect() {
		const name = this.svelteInstance.componentName.split("/").pop();
		const r = unmount(this.svelteInstance.instance);
		debugLog(`disconnected ${name} ${typeof this.svelteInstance.instance}`, r);
	}
};
//#endregion
//#region node_modules/@csedl/svelte-on-rails/src/streams/turbo-stream-controller.js
var turbo_stream_controller_default = class extends Controller {
	connect() {
		const argsBase64 = this.element.getAttribute("data-args");
		streamDebugLog("turbo-stream received with base-64 encoded string:", argsBase64);
		const decodedString = this.decodeBase64(argsBase64);
		dispatchSvelteStreamEvent(JSON.parse(decodedString));
		this.element.remove();
	}
	decodeBase64(base64String) {
		const binaryString = atob(base64String.trim());
		const bytes = new Uint8Array([...binaryString].map((char) => char.charCodeAt(0)));
		return new TextDecoder("utf-8").decode(bytes);
	}
};
//#endregion
//#region node_modules/@csedl/svelte-on-rails/src/config.js
var _debug = false;
var _lazyComponents = {};
var _defaultComponents = /* @__PURE__ */ Object.assign({
	"/app/javascript/javascript/svelte_on_rails_showcase/JavascriptImport.svelte": () => import("./JavascriptImport-DWn6cBG5.js").then((m) => m["default"]),
	"/app/javascript/javascript/svelte_on_rails_showcase/JpgImport.svelte": () => import("./JpgImport-Cjfu9DBf.js").then((m) => m["default"]),
	"/app/javascript/javascript/svelte_on_rails_showcase/ParentWithChild.svelte": () => import("./ParentWithChild-QC35rSBf.js").then((m) => m["default"]),
	"/app/javascript/javascript/svelte_on_rails_showcase/PngImport.svelte": () => import("./PngImport-CDUsIBh4.js").then((m) => m["default"]),
	"/app/javascript/javascript/svelte_on_rails_showcase/ReceiveFromChannel.svelte": () => import("./ReceiveFromChannel-BnfP5k1b.js").then((m) => m["default"]),
	"/app/javascript/javascript/svelte_on_rails_showcase/SvelteOnRailsHelloWorld.svelte": () => import("./SvelteOnRailsHelloWorld-B3jlpnrr.js").then((m) => m["default"]),
	"/app/javascript/javascript/svelte_on_rails_showcase/SvgRawImport.svelte": () => import("./SvgRawImport-_z3G76qo.js").then((m) => m["default"]),
	"/app/javascript/javascript/svelte_on_rails_showcase/sub/NestedComponent.svelte": () => import("./NestedComponent-Ckq31lJK.js").then((m) => m["default"])
});
var SvelteOnRails = {
	async loadComponent(componentKey) {
		let components;
		if (Object.keys(_lazyComponents).length === 0) {
			debugLog("lazyComponents not set: falling back to default «import.meta.glob(['/**/*.svelte'], {eager: false, import: 'default'})»");
			components = _defaultComponents;
		} else {
			debugLog("using given lazyComponents");
			components = _lazyComponents;
		}
		const loader = components[componentKey];
		if (!loader) {
			console.error(`[SOR] components =>`, components);
			throw new Error(`[SOR] Component not found: «${componentKey}»\nAvailable imported Components are:\n\n+++\n • ${Object.keys(components).join("\n • ")}\n+++\n`);
		} else debugLog(`Component found: ${componentKey}`);
		let comp;
		if (loader.prototype) {
			console.warn(`[SOR] Components should be lazy loaded. Did you use vite.meta.glob(..., {eager: true})?`);
			comp = loader;
		} else {
			comp = await loader();
			if (typeof comp !== "function") throw new Error(`[SOR] Component is not a function: ${componentKey}\nYou may need to use vite.meta.glob(..., {...import: "default"})`);
		}
		debugLog("Component loaded:", comp);
		return comp;
	},
	get debug() {
		return _debug;
	},
	set debug(value) {
		_debug = !!value;
		debugLog(`Debug mode: ${_debug ? "enabled" : "disabled"}`);
	},
	get lazyComponents() {
		return _lazyComponents;
	},
	set lazyComponents(value) {
		debugLog("lazyComponents set:", value);
		_lazyComponents = value;
	},
	start(options = {}) {
		validateOptions(options, {
			debug: "boolean",
			lazyComponents: "object"
		});
		if (Object.prototype.hasOwnProperty.call(options, "debug")) this.debug = options.debug;
		if (Object.prototype.hasOwnProperty.call(options, "lazyComponents")) this.lazyComponents = options.lazyComponents;
		if (!window.Stimulus) window.Stimulus = Application.start();
		window.Stimulus.register("svelte-on-rails", svelte_on_rails_controller_default);
		window.Stimulus.register("svelte-on-rails-turbo-stream", turbo_stream_controller_default);
		return this;
	}
};
window.SvelteOnRails = SvelteOnRails;
//#endregion
//#region node_modules/@csedl/svelte-on-rails/src/logger.js
function debugLog(message, object, object2) {
	log(null, message, object, object2);
}
function streamDebugLog(message, object, object2) {
	log("stream", message, object, object2);
}
function log(namespace, message, object, object2) {
	if (SvelteOnRails.debug) {
		const nmsp = namespace ? ` ${namespace}:` : "";
		if (object2) console.log(`[SOR]${nmsp} ${message}`, object, object2);
		else if (object) console.log(`[SOR]${nmsp} ${message}`, object);
		else console.log(`[SOR]${nmsp} ${message}`);
	}
}
//#endregion
//#region node_modules/@csedl/svelte-on-rails/src/streams/dispatch-event.js
function dispatchSvelteStreamEvent(args) {
	const allowedKeys = [
		"eventDetail",
		"component",
		"selector",
		"event"
	];
	const invalidKeys = Object.keys(args).filter((key) => !allowedKeys.includes(key));
	if (invalidKeys.length > 0) throw new Error(`[SOR] Invalid keys found: ${invalidKeys.join(", ")}. Allowed keys are: ${allowedKeys.join(", ")}.`);
	streamDebugLog(`parsed arguments:`, args);
	const eventName = args.event || "stream-action";
	const customEvent = new CustomEvent(eventName, { detail: args["eventDetail"] });
	if (args.component === ":false:") dispatchBySelector(args, customEvent);
	else dispatchByComponent(args, customEvent);
}
function dispatchByComponent(args, event) {
	let components;
	if (args.component) {
		const componentsSelector = `[data-component="${args.component}"]`;
		components = document.querySelectorAll(componentsSelector);
		streamDebugLog(`found ${components.length} components by selector «${componentsSelector}»`, components);
	} else {
		components = Array.from(document.getElementsByClassName("svelte-component"));
		streamDebugLog(`found ${components.length} components by class-name «svelte-component» (no components selector given)`, components);
	}
	components.forEach((component) => {
		if (args.selector) {
			const elements = component.querySelectorAll(args.selector);
			if (elements.length === 0) streamDebugLog(`no elements found by selector «${args.selector}», within:`, component);
			elements.forEach((element) => {
				streamDebugLog(`dispatch event «${event.type}» on element:`, element);
				element.dispatchEvent(event);
			});
		} else {
			streamDebugLog(`dispatch event «${event.type}» on components wrapper:`, component);
			component.dispatchEvent(event);
		}
	});
}
function dispatchBySelector(args, event) {
	const elements = document.querySelectorAll(args.selector);
	if (elements.length === 0) streamDebugLog(`no elements found by selector «${args.selector}»`);
	elements.forEach((element) => {
		streamDebugLog(`dispatch event «${event.type}» on element:`, element);
		element.dispatchEvent(event);
	});
}
//#endregion
//#region app/javascript/javascript/svelte_on_rails_showcase/ReceiveFromChannel.svelte
function ReceiveFromChannel($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let results = [];
		$$renderer.push(`<h1>Dispatch Actions from Server</h1> <p>Please click a button → this triggers server action → server pushes update independently to Svelte (via Turbo/ActionCable).</p> <p>You should see the random Emojis.</p> <p>This Server-push could also come from timers/other server events, not tied to request-response.</p> <h3>ActionCable</h3> <p>Easier Technic, more basic</p> <button class="action-cable-to-component">to component</button> <button class="action-cable-to-element">to element</button> <button class="action-cable-to-element">to selector</button> <h3>TurboStream</h3> <p>Securer Channels, for example if sending confidential data from the server to privileged user groups</p> <button class="turbo-stream-to-all-components">to all components</button> <button class="turbo-stream-to-element">to element</button> <button class="turbo-stream-to-element">to selector</button> <span class="my-custom-class"></span> <span class="receive-by-selector"></span> <h3>Results:</h3> <div class="results-box"><ul class="results"><!--[-->`);
		const each_array = ensure_array_like(results);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let result = each_array[$$index];
			$$renderer.push(`<li${attr_class(result.class)}>${html(result.text)}</li>`);
		}
		$$renderer.push(`<!--]--></ul></div>`);
	});
}
//#endregion
export { ReceiveFromChannel as default };
