import { o as escape_html } from "./server-B66HaswT.js";
import { t as nestedJavascriptFunction } from "./nestedJavascript-DVWrI90W.js";
//#region app/javascript/javascript/svelte_on_rails_showcase/JavascriptImport.svelte
function JavascriptImport($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { title } = $$props;
		$$renderer.push(`<p>${escape_html(title)}</p> <p>${escape_html(nestedJavascriptFunction())}</p>`);
	});
}
//#endregion
export { JavascriptImport as default };
