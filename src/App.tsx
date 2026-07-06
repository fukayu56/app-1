import { type FormEvent, useState } from 'react'
import { useTodos } from './hooks/useTodos'

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()
  const [input, setInput] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    addTodo(input)
    setInput('')
  }

  const completedCount = todos.filter((todo) => todo.completed).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50 px-4 py-10">
      <div className="mx-auto w-full max-w-lg">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            My Todo
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {todos.length === 0
              ? 'タスクを追加して始めましょう'
              : `${completedCount} / ${todos.length} 件完了`}
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mb-6 flex gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
        >
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="新しいタスクを入力..."
            className="flex-1 rounded-xl px-4 py-2.5 text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            追加
          </button>
        </form>

        <ul className="space-y-2">
          {todos.length === 0 ? (
            <li className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-12 text-center text-slate-400">
              タスクはまだありません
            </li>
          ) : (
            todos.map((todo) => (
              <li
                key={todo.id}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition hover:shadow-md"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="h-5 w-5 shrink-0 cursor-pointer rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span
                  className={`flex-1 text-slate-700 transition ${
                    todo.completed
                      ? 'text-slate-400 line-through'
                      : ''
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  type="button"
                  onClick={() => deleteTodo(todo.id)}
                  className="rounded-lg px-3 py-1.5 text-sm text-slate-400 opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
                  aria-label="タスクを削除"
                >
                  削除
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}

export default App
