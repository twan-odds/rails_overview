class TodosController < ApplicationController
  def index
    @todos = filtered_todos
    @todo = Todo.new
    @filter = params[:filter] || "all"
  end

  def create
    @todo = Todo.new(todo_params)
    @todo.save
    @todos = filtered_todos
    respond_to do |format|
      format.turbo_stream
      format.html { redirect_to root_path }
    end
  end

  def edit
    @todo = Todo.find(params[:id])
  end

  def update
    @todo = Todo.find(params[:id])
    @todo.update(todo_params)
    respond_to do |format|
      format.turbo_stream
      format.html { redirect_to root_path }
    end
  end

  def destroy
    @todo = Todo.find(params[:id])
    @todo.destroy
    respond_to do |format|
      format.turbo_stream { render turbo_stream: turbo_stream.remove("todo_#{@todo.id}") }
      format.html { redirect_to root_path }
    end
  end

  private

  def filtered_todos
    case params[:filter]
    when "pending"   then Todo.pending.order(created_at: :desc)
    when "completed" then Todo.completed.order(created_at: :desc)
    else                  Todo.order(created_at: :desc)
    end
  end

  def todo_params
    params.require(:todo).permit(:title, :completed)
  end
end
