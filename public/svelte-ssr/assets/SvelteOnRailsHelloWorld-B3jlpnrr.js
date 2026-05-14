import { a as attr, n as ensure_array_like, o as escape_html } from "./server-B66HaswT.js";
import { t as nestedJavascriptFunction } from "./nestedJavascript-DVWrI90W.js";
import { t as switzerland_default } from "./switzerland-CHGI8rAv.js";
import NestedComponent from "./NestedComponent-Ckq31lJK.js";
//#region app/javascript/javascript/svelte_on_rails_showcase/SvelteOnRailsHelloWorld.svelte
var $$css = {
	hash: "svelte-1e1341l",
	code: "button.svelte-1e1341l {background-color:darkred;color:white;padding:10px;border:none;cursor:pointer;}.svelte-component-wrapper.svelte-1e1341l {border:1px solid black;padding:10px;margin:10px;background-color:#efefef;display:inline-block;box-shadow:2px 3px 16px -1px rgba(0, 0, 0, 0.75);-webkit-box-shadow:2px 3px 16px -1px rgba(0, 0, 0, 0.75);-moz-box-shadow:2px 3px 16px -1px rgba(0, 0, 0, 0.75);}img.svelte-1e1341l {display:inline-block;width:30px;height:30px;margin:30px;}"
};
function SvelteOnRailsHelloWorld($$renderer, $$props) {
	$$renderer.global.css.add($$css);
	$$renderer.component(($$renderer) => {
		let { items } = $$props;
		$$renderer.push(`<span class="svelte-component-wrapper svelte-1e1341l"><h1>Svelte is here!!</h1> <hr/> <p>click the button and check if the component is alive</p> <button class="svelte-1e1341l">Increment: ${escape_html(0)}</button> <hr/> <ul><!--[-->`);
		const each_array = ensure_array_like(items);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let item = each_array[$$index];
			$$renderer.push(`<li>${escape_html(item)}</li>`);
		}
		$$renderer.push(`<!--]--></ul> <hr/> <img alt="png ERROR"${attr("src", switzerland_default)} class="svelte-1e1341l"/> <hr/> `);
		NestedComponent($$renderer, {});
		$$renderer.push(`<!----> <hr/> <p>${escape_html(nestedJavascriptFunction())}</p></span>`);
	});
}
//#endregion
export { SvelteOnRailsHelloWorld as default };
