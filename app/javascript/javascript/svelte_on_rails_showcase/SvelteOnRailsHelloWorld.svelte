<script>
    import jpg from './switzerland.jpg'
    import Nested from './sub/NestedComponent.svelte'
    import {nestedJavascriptFunction} from './nestedJavascript.js'
    let {items} = $props();
    let count = $state(0);

    function increment() {
        count += 1;
    }
</script>

<span class="svelte-component-wrapper">
    <h1>Svelte is here!!</h1>

    <hr/>
    <p>click the button and check if the component is alive</p>
    <button onclick={increment}>Increment: {count}</button>

    <hr/>
    <ul>
        {#each items as item}
            <li>{item}</li>
        {/each}
    </ul>

    <hr/>
    <img alt="png ERROR" src={jpg} />

    <hr/>
    <Nested />

    <hr/>
    <p>{nestedJavascriptFunction()}</p>
</span>

<style>
    button {
        background-color: darkred;
        color: white;
        padding: 10px;
        border: none;
        cursor: pointer;
    }

    .svelte-component-wrapper {
        border: 1px solid black;
        padding: 10px;
        margin: 10px;
        background-color: #efefef;
        display: inline-block;
        box-shadow: 2px 3px 16px -1px rgba(0, 0, 0, 0.75);
        -webkit-box-shadow: 2px 3px 16px -1px rgba(0, 0, 0, 0.75);
        -moz-box-shadow: 2px 3px 16px -1px rgba(0, 0, 0, 0.75);
    }
    img {
        display: inline-block;
        width: 30px;
        height: 30px;
        margin: 30px;
    }
</style>