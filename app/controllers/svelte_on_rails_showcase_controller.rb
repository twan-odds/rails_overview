class SvelteOnRailsShowcaseController < ApplicationController

  def index
  end

  def web_socket_action

    comp = 'svelte_on_rails_showcase/ReceiveFromChannel'

    emojis = '🤣🌴🌍漢字😀😎😇🥰😎🥸🧐🤪🥸😤🥳🤢😻🤓👁️🥵🥶🫵🧑‍🎤🤖😹🤡😹🤠👩‍🦰🙇‍♀️'
    emojis_rand = 5.times.map { emojis[rand(emojis.size)] }.join

    case params['stream']

    when 'action-cable-to-component'
      SvelteOnRails::ActionCable.dispatch(
        comp,
        { message: "Sent by <span class='transfer'>ActionCable</span>: #{emojis_rand}", class: 'action-cable-to-component' },
        event: 'stream-action'
      )

    when 'action-cable-to-element'
      SvelteOnRails::ActionCable.dispatch(
        comp,
        { message: "Sent by <span class='transfer'>ActionCable to .my-custom-class / my-custom-event</span>: #{emojis_rand}", class: 'action-cable-to-element' },
        selector: '.my-custom-class',
        event: 'my-custom-event'
      )

    when 'action-cable-to-selector'
      SvelteOnRails::ActionCable.dispatch_by_selector(
        '.receive-by-selector',
        { message: "Sent by <span class='transfer'>ActionCable/Selector</span>: #{emojis_rand}", class: 'action-cable-to-selector' }
      )

    when 'turbo-stream-to-all-components'
      SvelteOnRails::TurboStream.dispatch(
        nil,
        { message: "Sent by <span class='transfer'>TurboStream</span>: #{emojis_rand}", class: 'turbo-stream-to-all-components' },
        )

    when 'turbo-stream-to-element'
      SvelteOnRails::TurboStream.dispatch(
        nil,
        { message: "Sent by <span class='transfer'>TurboStream</span>: #{emojis_rand}", class: 'turbo-stream-to-element' },
        selector: '.my-custom-class',
        event: 'my-custom-event'
      )

    when 'turbo-stream-to-selector'
      SvelteOnRails::TurboStream.dispatch_by_selector(
        '.receive-by-selector',
        { message: "Sent by <span class='transfer'>TurboStream/Selector</span>: #{emojis_rand}", class: 'turbo-stream-to-selector' }
      )

    else
      raise 'Unknown stream'

    end

    render plain: "dispatched: #{params['stream']}"

  end

end