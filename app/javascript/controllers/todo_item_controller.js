import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  toggle(event) {
    console.log("[todo-item] toggle", { completed: event.target.checked, element: this.element.id })
    event.target.closest("form").requestSubmit()
  }

  cancelEdit(event) {
    event.preventDefault()
    console.log("[todo-item] cancelEdit", { element: this.element.id })
    const frame = this.element.querySelector("turbo-frame[id^='todo_title_']")
    if (frame && this._savedHtml) {
      frame.innerHTML = this._savedHtml
    }
  }

  saveFrame() {
    console.log("[todo-item] saveFrame — storing original title HTML", { element: this.element.id })
    const frame = this.element.querySelector("turbo-frame[id^='todo_title_']")
    if (frame) this._savedHtml = frame.innerHTML
  }

  
}
