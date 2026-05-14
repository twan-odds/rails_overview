Rails.application.routes.draw do
  get "svelte_on_rails_showcase", to: "svelte_on_rails_showcase#index"
  get "svelte_on_rails_showcase/ssr_auto_rendered"
  get "svelte_on_rails_showcase/backend_frontend_rendered"
  get "svelte_on_rails_showcase/web_socket_action"
  get "svelte_on_rails_showcase/web_socket"
  resources :todos, only: [ :index, :create, :edit, :update, :destroy ]
  root "todos#index"

  get "up" => "rails/health#show", as: :rails_health_check
end