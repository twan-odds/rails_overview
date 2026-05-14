<script>
    import Nested from './sub/NestedComponent.svelte'
    let {title} = $props();
</script>
<p>{title}</p>
<Nested />