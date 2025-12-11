// src/pages/DailyTasks.jsx
import React, { useState } from "react";
import {
  priorityTasks,
  taskCategories,
  genTodayYesterdayTasks,
} from "../content_pages/DailyTasks/TaskData";
import ProofModal from "../content_pages/DailyTasks/ProofModal";
import TaskList from "../content_pages/DailyTasks/TaskList";

export default function DailyTasks() {

  const initial = genTodayYesterdayTasks(priorityTasks, taskCategories);

  const [tasks, setTasks] = useState(initial.todayTasks);
  const [yesterdayTasks] = useState(initial.yesterdayTasks);
  const [proofIdx, setProofIdx] = useState(null);

  const handleSubmitProof = (proof) => {
    const updated = [...tasks];
    updated[proofIdx] = {
      ...updated[proofIdx],
      done: true,
      proof,
    };
    setTasks(updated);
    setProofIdx(null);
  };

  return (
    <main className="min-h-screen px-8 py-6 relative z-10">
      <div className="mx-auto max-w-7xl">
        <ProofModal
          open={proofIdx !== null}
          onClose={() => setProofIdx(null)}
          onSubmit={handleSubmitProof}
        />

        <div className="flex flex-col md:flex-row gap-4 w-full">
          {/* Today's tasks */}
          <section
            className="bg-bigbox rounded-2xl shadow-md p-8 border border-smallbox flex-1"
            style={{
              backgroundColor: "var(--color-bigbox)",
              borderColor: "var(--color-smallbox)",
            }}
          >
            <h2
              className="text-3xl font-extrabold mb-8"
              style={{ color: "var(--color-darkgreen)" }}
            >
              Today's Tasks <span className="text-xl"></span>
            </h2>

            <TaskList
              tasks={tasks}
              showDoneButton
              onAskProof={(idx) => !tasks[idx].done && setProofIdx(idx)}
            />
          </section>

          {/* Yesterday's tasks */}
          <section
            className="bg-bigbox rounded-2xl shadow-md p-8 border border-smallbox flex-1"
            style={{
              backgroundColor: "var(--color-bigbox)",
              borderColor: "var(--color-smallbox)",
            }}
          >
            <h2
              className="text-3xl font-extrabold mb-8 text-right"
              style={{ color: "var(--color-darkgreen)" }}
            >
              Yesterday's Tasks <span className="text-xl"></span>
            </h2>

            <TaskList tasks={yesterdayTasks} showDoneLabel />
          </section>
        </div>
      </div>
    </main>
  );
}
