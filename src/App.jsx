import { useState, useEffect } from 'react';
import { Trash2, Plus } from 'lucide-react';
import './App.css';

const DAYS = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

function App() {
  const [schedule, setSchedule] = useState(() => {
    const saved = localStorage.getItem('weekly-schedule');
    if (saved) return JSON.parse(saved);
    
    return DAYS.reduce((acc, day) => ({ ...acc, [day]: [] }), {});
  });

  useEffect(() => {
    localStorage.setItem('weekly-schedule', JSON.stringify(schedule));
  }, [schedule]);

  const addTask = (day, text) => {
    if (!text.trim()) return;
    setSchedule(prev => ({
      ...prev,
      [day]: [...prev[day], { id: Date.now(), text }]
    }));
  };

  const removeTask = (day, taskId) => {
    setSchedule(prev => ({
      ...prev,
      [day]: prev[day].filter(task => task.id !== taskId)
    }));
  };

  return (
    <div className="container">
      <h1>📅 Планировщик на неделю</h1>
      <div className="week-grid">
        {DAYS.map(day => (
          <DayColumn 
            key={day} 
            day={day} 
            tasks={schedule[day]} 
            onAdd={addTask} 
            onRemove={removeTask} 
          />
        ))}
      </div>
    </div>
  );
}

function DayColumn({ day, tasks, onAdd, onRemove }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(day, inputValue);
    setInputValue('');
  };

  return (
    <div className="day-column">
      <div className="day-header">{day}</div>
      
      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className="task-item">
            <span>{task.text}</span>
            <button 
              className="delete-btn" 
              onClick={() => onRemove(day, task.id)}
              title="Удалить"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="add-form">
        <input 
          type="text" 
          placeholder="Добавить задачу..." 
          className="task-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="add-btn">
          <Plus size={20} />
        </button>
      </form>
    </div>
  );
}

export default App;