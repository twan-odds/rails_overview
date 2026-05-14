<script>
    let {title} = $props();
    import png from './england.png'
</script>

<p>{title}</p>
<img alt="Png not loaded!" src="{png}" />


<style>
    p {
        background-color: red;
        color: white;
        padding: 3px;
    }
</style>