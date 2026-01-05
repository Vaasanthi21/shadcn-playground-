import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

export default function TodoApp() {
  const [todos, setTodos] = useState([])
  const [task, setTask] = useState("")

  const addTodo = () => {
    const trimmed = task.trim()
    if (!trimmed) return
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text: trimmed, done: false }])
    setTask("")
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  return (
    <Card className="w-[480px] mx-auto">
      <CardContent className="p-4">
        <div className="flex gap-2 mb-4">
          <Input value={task} onChange={(e) => setTask(e.target.value)} placeholder="Enter todo..." />
          <Button onClick={addTodo}>Add</Button>
        </div>

        <ul className="space-y-2">
          {todos.map((todo) => (
            <li key={todo.id} className="flex items-center gap-2">
              <Checkbox checked={todo.done} onCheckedChange={() => toggleTodo(todo.id)} />
              <span className={todo.done ? "line-through text-gray-500" : ""}>
                {todo.text}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
