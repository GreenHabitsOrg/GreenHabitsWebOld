// src/components/tasks/TaskItem.jsx

export default function TaskItem({
  task,
  index,
  showDoneButton,
  showDoneLabel,
  onAskProof,
}) {
  const baseClass =
    "flex items-center bg-earth border border-smallbox rounded-xl shadow-sm px-6 py-5 w-full";

  const doneClass = task.done ? "opacity-60 line-through" : "";

  return (
    <li
      className={`${baseClass} ${showDoneButton ? "transition" : ""} ${doneClass}`}
      style={{
        backgroundColor: "var(--color-earth)",
        borderColor: "var(--color-smallbox)",
        color: "var(--color-darkgreen)",
      }}
    >
      <div className="flex-1 flex flex-col sm:flex-row sm:items-center">
        <div className="flex-1 min-w-0">
          <span className="font-bold">{task.category}: </span>
          {task.text}
        </div>
        <span
          className="ml-0 sm:ml-6 mt-2 sm:mt-0 text-base font-semibold shrink-0 flex items-center justify-end whitespace-nowrap"
          style={{ minWidth: "120px" }}
        >
          Reward: {task.points}
          <span className="ml-1" role="img" aria-label="EcoPoints">
            🤑
          </span>
        </span>
      </div>

      {showDoneButton && (
        <button
          onClick={() => !task.done && onAskProof && onAskProof(index)}
          className="ml-4 px-4 py-2 rounded-lg font-semibold border border-darkgreen transition"
          style={{
            backgroundColor: !task.done
              ? "var(--color-fundal)"
              : "var(--color-smallbox)",
            borderColor: "var(--color-darkgreen)",
            color: "var(--color-darkgreen)",
          }}
          disabled={task.done}
        >
          {task.done ? "Done" : "Done?"}
        </button>
      )}

      {showDoneLabel && (
        <span
          className="font-bold ml-4 opacity-40"
          style={{ color: "var(--color-darkgreen)" }}
        >
          Not done
        </span>
      )}
    </li>
  );
}
