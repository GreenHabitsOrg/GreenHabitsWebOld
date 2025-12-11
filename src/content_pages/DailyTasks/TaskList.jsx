// src/components/tasks/TaskList.jsx
import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  showDoneButton = false,
  showDoneLabel = false,
  onAskProof,
}) {
  return (
    <ul className="space-y-5">
      {tasks.map((task, idx) => (
        <TaskItem
          key={idx}
          task={task}
          index={idx}
          showDoneButton={showDoneButton}
          showDoneLabel={showDoneLabel}
          onAskProof={onAskProof}
        />
      ))}
    </ul>
  );
}
