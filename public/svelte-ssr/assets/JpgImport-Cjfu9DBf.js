import { a as attr, o as escape_html } from "./server-B66HaswT.js";
import { t as switzerland_default } from "./switzerland-CHGI8rAv.js";
//#region app/javascript/javascript/svelte_on_rails_showcase/JpgImport.svelte
var $$css = {
	hash: "svelte-11v6zac",
	code: "p.svelte-11v6zac {background-color:blue;color:white;padding:3px;}"
};
function JpgImport($$renderer, $$props) {
	$$renderer.global.css.add($$css);
	let { title } = $$props;
	$$renderer.push(`<p class="svelte-11v6zac">${escape_html(title)}</p> <img alt="Jpg not loaded!"${attr("src", switzerland_default)}/>`);
}
//#endregion
export { JpgImport as default };
