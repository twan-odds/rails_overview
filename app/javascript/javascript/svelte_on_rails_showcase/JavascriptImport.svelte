<script>
    let {title} = $props();
    import {nestedJavascriptFunction} from "./nestedJavascript.js";
</script>

<p>{title}</p>
<p>{nestedJavascriptFunction()}</p>