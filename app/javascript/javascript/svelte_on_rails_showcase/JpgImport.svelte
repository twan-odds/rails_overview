<script>
    let {title} = $props();
    import jpg from './switzerland.jpg'
</script>

<p>{title}</p>
<img alt="Jpg not loaded!" src="{jpg}" />

<style>
    p {
        background-color: blue;
        color: white;
        padding: 3px;
    }
</style>