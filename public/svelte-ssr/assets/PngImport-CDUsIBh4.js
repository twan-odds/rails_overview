import { a as attr, o as escape_html } from "./server-B66HaswT.js";
//#region app/javascript/javascript/svelte_on_rails_showcase/england.png
var england_default = "/assets/england-DG4yJfnA.png";
//#endregion
//#region app/javascript/javascript/svelte_on_rails_showcase/PngImport.svelte
var $$css = {
	hash: "svelte-12sd5z0",
	code: "p.svelte-12sd5z0 {background-color:red;color:white;padding:3px;}"
};
function PngImport($$renderer, $$props) {
	$$renderer.global.css.add($$css);
	let { title } = $$props;
	$$renderer.push(`<p class="svelte-12sd5z0">${escape_html(title)}</p> <img alt="Png not loaded!"${attr("src", england_default)}/>`);
}
//#endregion
export { PngImport as default };
