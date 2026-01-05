import FeedbackForm from "@/components/apps/FeedbackForm"
import Slideshow from "@/components/apps/Slideshow"
import TodoApp from "@/components/apps/TodoApp"

export default function Playground() {
  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <h1 className="text-2xl font-bold mb-6">shadcn/ui playground</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <FeedbackForm />
        <Slideshow />
        <TodoApp />
      </div>
    </div>
  )
}
