import { useEffect, useState } from 'react';
import './App.css';

const TASK_LIST = ['Make my bed', 'Wash the dishes', 'Study FullStack'];

const TaskCounter = ({ taskList }) => {
  return (
    <span>
      {taskList.length === 0 ? 'Well done! No task left' : `${taskList.length} Task Left`}
    </span>
  );
};

const AddTask = ({ taskList, setTaskList }) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && inputValue !== '') {
      setTaskList([...taskList, inputValue]);
      setInputValue('');
    }
  };
  return (
    <input
      type="text"
      onKeyDown={handleKeyDown}
      onChange={(e) => setInputValue(e.target.value)}
      value={inputValue}
      placeholder="ENTER your task here"
    />
  );
};

const HandleTask = ({ task, index, taskList, setTaskList }) => {
  const [isHovered, setIsHovered] = useState(false);

  const removeTask = (indexToRemove) => {
    const taskListUpdated = taskList.filter(
      (task, index) => index !== indexToRemove
    );
    setTaskList(taskListUpdated);
  };

  return (
    <li
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ position: 'relative' }}
    >
      {task}

      {isHovered && (
        <button
          onClick={() => removeTask(index)}
          style={{ padding: '1px 8px', marginLeft: '7px', background: 'green' }}
        >
          ✔
        </button>
      )}
    </li>
  );
};

const ShowTask_List = ({ taskList, setTaskList }) => {
  return (
    <ul>
      {taskList.map((task, index) => (
        <HandleTask
          key={index}
          task={task}
          index={index}
          taskList={taskList}
          setTaskList={setTaskList}
        />
      ))}
    </ul>
  );
};

function App() {
  const [taskList, setTaskList] = useState(TASK_LIST);

  return (
    <>
      <div>
        <h1>To Do List</h1>

        <AddTask taskList={taskList} setTaskList={setTaskList} />
        <ShowTask_List taskList={taskList} setTaskList={setTaskList} />
        <TaskCounter taskList={taskList} />
      </div>
    </>
  );
}

export default App;
