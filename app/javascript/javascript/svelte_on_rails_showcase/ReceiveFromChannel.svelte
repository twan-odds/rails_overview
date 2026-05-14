<script lang="ts">
    import axios from "axios";
    import {addComponentStreamListener} from '@csedl/svelte-on-rails'

    let results = $state([])

    function callChannelAction(action) {
        results = []
        axios.get(`/svelte_on_rails_showcase/web_socket_action?stream=${action}`)
            .then(function (response) {
                console.log(`server action called, status: ${response.status}`)
            })
    }

    const handleCableEvent = (ev) => {
        results.push(
            {
                text: `Message received from Server: ${JSON.stringify(ev.detail.message)}`,
                class: ev.detail.class
            }
        )
    };

    function handleElementEvent(ev) {
        results.push(
            {
                text: `Element triggered from Server: ${JSON.stringify(ev.detail.message)}`,
                class: ev.detail.class
            }
        )
    };

    function handleStreamSelectorEvent(ev) {
        results.push(
            {
                text: `Element triggered from Server: ${JSON.stringify(ev.detail.message)}`,
                class: ev.detail.class
            }
        )
    }

</script>

<h1 use:addComponentStreamListener={handleCableEvent}>Dispatch Actions from Server</h1>

<p>Please click a button → this triggers server action → server pushes update independently to Svelte (via Turbo/ActionCable).</p>
<p>You should see the random Emojis.</p>
<p>This Server-push could also come from timers/other server events, not tied to request-response.</p>

<h3>ActionCable</h3>
<p>Easier Technic, more basic</p>
<button class="action-cable-to-component" onclick="{() => callChannelAction('action-cable-to-component')}">to component</button>
<button class="action-cable-to-element" onclick="{() => callChannelAction('action-cable-to-element')}">to element</button>
<button class="action-cable-to-element" onclick="{() => callChannelAction('action-cable-to-selector')}">to selector</button>

<h3>TurboStream</h3>
<p>Securer Channels, for example if sending confidential data from the server to privileged user groups</p>
<button class="turbo-stream-to-all-components" onclick="{() => callChannelAction('turbo-stream-to-all-components')}">to all components</button>
<button class="turbo-stream-to-element" onclick="{() => callChannelAction('turbo-stream-to-element')}">to element</button>
<button class="turbo-stream-to-element" onclick="{() => callChannelAction('turbo-stream-to-selector')}">to selector</button>

<span class="my-custom-class" onmy-custom-event="{handleElementEvent}"></span>
<span class="receive-by-selector" onstream-action="{handleStreamSelectorEvent}"></span>

<h3>Results:</h3>
<div class="results-box">
    <ul class="results">
        {#each results as result}
            <li class="{result.class}">{@html result.text}</li>
        {/each}
    </ul>
</div>