/**
 * React 19 useOptimistic Hook 範例
 * 用於樂觀更新 UI，提供更好的用戶體驗
 */

'use client';

import { useOptimistic, useState, useTransition } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

// 模擬 API 呼叫
async function saveTodo(text: string): Promise<Todo> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: Date.now(),
        text,
        completed: false
      });
    }, 1000);
  });
}

async function toggleTodo(id: number, completed: boolean): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 500);
  });
}

function TodoList({ todos }: { todos: Todo[] }) {
  const [isPending, startTransition] = useTransition();
  
  // useOptimistic 用於樂觀更新
  // 第一個參數：實際狀態
  // 第二個參數：更新函數（接收當前狀態和樂觀值）
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (state, newTodo: Todo) => {
      // 立即添加新 todo（樂觀更新）
      return [...state, newTodo];
    }
  );
  
  const [optimisticToggle, toggleOptimistic] = useOptimistic(
    optimisticTodos,
    (state, id: number) => {
      // 立即切換狀態（樂觀更新）
      return state.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
    }
  );
  
  const handleAddTodo = async (text: string) => {
    // 創建臨時的樂觀 todo
    const optimisticTodo: Todo = {
      id: Date.now(),
      text,
      completed: false
    };
    
    // 立即更新 UI（樂觀更新）
    startTransition(() => {
      addOptimisticTodo(optimisticTodo);
    });
    
    try {
      // 實際保存到伺服器
      await saveTodo(text);
      // 伺服器返回後，useOptimistic 會自動同步實際狀態
    } catch (error) {
      console.error('保存失敗:', error);
      // 可以處理錯誤，例如顯示錯誤訊息
    }
  };
  
  const handleToggle = async (id: number) => {
    const todo = optimisticToggle.find(t => t.id === id);
    if (!todo) return;
    
    // 立即更新 UI（樂觀更新）
    startTransition(() => {
      toggleOptimistic(id);
    });
    
    try {
      // 實際更新到伺服器
      await toggleTodo(id, !todo.completed);
    } catch (error) {
      console.error('更新失敗:', error);
    }
  };
  
  return (
    <div>
      <h3>待辦事項列表</h3>
      {isPending && <p style={{ color: 'blue' }}>處理中...</p>}
      
      <ul>
        {optimisticToggle.map(todo => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.completed ? 'line-through' : 'none',
              opacity: isPending ? 0.6 : 1,
              marginBottom: '5px'
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo.id)}
            />
            {todo.text}
          </li>
        ))}
      </ul>
      
      <AddTodoForm onAdd={handleAddTodo} />
    </div>
  );
}

function AddTodoForm({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };
  
  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '15px' }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="輸入待辦事項"
        style={{ padding: '5px', marginRight: '10px' }}
      />
      <button type="submit">新增</button>
    </form>
  );
}

function UseOptimisticExample() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: '學習 React 19', completed: false },
    { id: 2, text: '練習 useOptimistic', completed: false }
  ]);
  
  return (
    <div>
      <h2>React 19 useOptimistic Hook 範例</h2>
      
      <div style={{ padding: '10px', background: '#fff3cd', marginBottom: '20px' }}>
        <p style={{ margin: 0, fontSize: '12px' }}>
          ⚠️ 注意：useOptimistic 是 React 19 的新特性
        </p>
        <p style={{ margin: '5px 0 0 0', fontSize: '12px' }}>
          樂觀更新：UI 立即更新，無需等待伺服器響應，提供更好的用戶體驗
        </p>
      </div>
      
      <TodoList todos={todos} />
      
      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0' }}>
        <h3>useOptimistic 特點：</h3>
        <ul>
          <li><strong>樂觀更新</strong>：UI 立即更新，無需等待伺服器</li>
          <li><strong>自動同步</strong>：伺服器響應後自動同步實際狀態</li>
          <li><strong>更好的 UX</strong>：用戶感覺應用響應更快</li>
          <li><strong>錯誤處理</strong>：可以處理失敗情況</li>
        </ul>
        
        <h3>使用場景：</h3>
        <ul>
          <li>新增、刪除、更新操作</li>
          <li>表單提交</li>
          <li>即時互動功能</li>
          <li>社交媒體功能（點讚、評論等）</li>
        </ul>
        
        <h3>注意事項：</h3>
        <ul>
          <li>需要配合實際的 API 呼叫</li>
          <li>應該處理錯誤情況</li>
          <li>確保樂觀更新和實際狀態一致</li>
        </ul>
      </div>
    </div>
  );
}

export default UseOptimisticExample;

