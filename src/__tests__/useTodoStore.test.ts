import { useTodoStore } from '../store/useTodoStore';

// Reset store state between tests
beforeEach(() => {
  useTodoStore.setState({
    todos: [{ id: 999, text: 'Initial todo', completed: false }],
    filter: 'all',
  });
});

describe('useTodoStore', () => {
  it('adds a todo', () => {
    const { addTodo, todos } = useTodoStore.getState();
    const before = todos.length;
    addTodo('New task');
    expect(useTodoStore.getState().todos.length).toBe(before + 1);
    expect(useTodoStore.getState().todos.at(-1)?.text).toBe('New task');
  });

  it('toggles a todo', () => {
    const { todos, toggleTodo } = useTodoStore.getState();
    const id = todos[0].id;
    const wasCompleted = todos[0].completed;
    toggleTodo(id);
    expect(useTodoStore.getState().todos[0].completed).toBe(!wasCompleted);
  });

  it('removes a todo', () => {
    const { todos, removeTodo } = useTodoStore.getState();
    const id = todos[0].id;
    removeTodo(id);
    expect(useTodoStore.getState().todos.find((t) => t.id === id)).toBeUndefined();
  });

  it('filters active todos', () => {
    useTodoStore.setState({
      todos: [
        { id: 1, text: 'Active', completed: false },
        { id: 2, text: 'Done', completed: true },
      ],
      filter: 'active',
    });
    const visible = useTodoStore.getState().filteredTodos();
    expect(visible.length).toBe(1);
    expect(visible[0].text).toBe('Active');
  });

  it('filters completed todos', () => {
    useTodoStore.setState({
      todos: [
        { id: 1, text: 'Active', completed: false },
        { id: 2, text: 'Done', completed: true },
      ],
      filter: 'completed',
    });
    const visible = useTodoStore.getState().filteredTodos();
    expect(visible.length).toBe(1);
    expect(visible[0].text).toBe('Done');
  });

  it('shows all todos with filter=all', () => {
    useTodoStore.setState({
      todos: [
        { id: 1, text: 'Active', completed: false },
        { id: 2, text: 'Done', completed: true },
      ],
      filter: 'all',
    });
    expect(useTodoStore.getState().filteredTodos().length).toBe(2);
  });
});
