import { o as escape_html } from "./server-B66HaswT.js";
import NestedComponent from "./NestedComponent-Ckq31lJK.js";
//#region app/javascript/javascript/svelte_on_rails_showcase/ParentWithChild.svelte
function ParentWithChild($$renderer, $$props) {
	let { title } = $$props;
	$$renderer.push(`<p>${escape_html(title)}</p> `);
	NestedComponent($$renderer, {});
	$$renderer.push(`<!---->`);
}
//#endregion
export { ParentWithChild as default };
