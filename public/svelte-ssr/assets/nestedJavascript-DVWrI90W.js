//#region app/javascript/javascript/svelte_on_rails_showcase/nestedJavascript.js
function nestedJavascriptFunction() {
	return `JS result: #${Math.floor(Math.random() * 16777216).toString(16).padStart(6, "0")}`;
}
//#endregion
export { nestedJavascriptFunction as t };
