import { useEffect, useRef, useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const inputRef = useRef(null)
  const cancelRef = useRef(false)

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [editing])

  function startEditing() {
    setDraft(todo.title)
    setEditing(true)
  }

  function finishEditing() {
    if (cancelRef.current) {
      cancelRef.current = false
      setEditing(false)
      return
    }
    const title = draft.trim()
    if (!title || title === todo.title) {
      setEditing(false)
      return
    }
    setEditing(false)
    onEdit(todo, title)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      e.currentTarget.blur()
    } else if (e.key === 'Escape') {
      cancelRef.current = true
      e.currentTarget.blur()
    }
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
        className="size-5 accent-indigo-600"
      />
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={finishEditing}
          onKeyDown={handleKeyDown}
          className="flex-1 rounded border border-indigo-300 px-2 py-1 text-slate-800 focus:border-indigo-500 focus:outline-none"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          title="Double-click to edit"
          className={`flex-1 ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}
        >
          {todo.title}
        </span>
      )}
      <button
        onClick={() => onDelete(todo)}
        className="text-sm text-slate-400 hover:text-red-600"
        aria-label={`Delete ${todo.title}`}
      >
        Delete
      </button>
    </li>
  )
}
