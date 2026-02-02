import { Check, Pencil, Trash2 } from 'lucide-react';
import { Todo } from '../lib/supabase';

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string, completed: boolean) => void;
}

export function TodoItem({ todo, onEdit, onDelete, onToggle }: TodoItemProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return '期日なし';
    const date = new Date(dateString);
    return date.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const isOverdue = (dateString: string | null) => {
    if (!dateString || todo.completed) return false;
    const dueDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate < today;
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border-2 p-4 transition-all hover:shadow-md ${
      todo.completed ? 'border-green-200 bg-green-50' : 'border-gray-200'
    } ${isOverdue(todo.due_date) ? 'border-red-300 bg-red-50' : ''}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(todo.id, !todo.completed)}
          className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            todo.completed
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 hover:border-green-400'
          }`}
        >
          {todo.completed && <Check className="w-4 h-4 text-white" />}
        </button>

        <div className="flex-grow">
          <h3 className={`text-lg font-semibold mb-1 ${
            todo.completed ? 'line-through text-gray-500' : 'text-gray-800'
          }`}>
            {todo.title}
          </h3>

          {todo.content && (
            <p className={`text-sm mb-2 ${
              todo.completed ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {todo.content}
            </p>
          )}

          <div className="flex items-center gap-2">
            <span className={`text-xs px-2 py-1 rounded ${
              isOverdue(todo.due_date)
                ? 'bg-red-100 text-red-700 font-semibold'
                : todo.completed
                ? 'bg-gray-100 text-gray-500'
                : 'bg-blue-100 text-blue-700'
            }`}>
              {formatDate(todo.due_date)}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(todo)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="編集"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="削除"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
