import { createConsumer } from "@rails/actioncable"
import { dispatchSvelteStreamEvent, streamDebugLog } from '@csedl/svelte-on-rails'

window.addEventListener('load', () => {
    setTimeout(() => {
        const consumer = createConsumer()

        consumer.subscriptions.create("SvelteOnRailsChannel", {
            connected() {
                streamDebugLog("Connected to SvelteOnRailsChannel")
            },
            disconnected() {
                streamDebugLog("Disconnected from SvelteOnRailsChannel")
            },
            received(data) {
                streamDebugLog("Received:", data)
                dispatchSvelteStreamEvent(data)
            }})
    }, 100)  // or 300-500 if 100 not enough
})