import TaskItem from "./TaskItem";

export default function TaskList({ tasks }) {
  const taskArray = Object.values(tasks);

  if (!taskArray.length) {
    return (
      <div className="p-10 text-center text-gray-400 bg-white/5 rounded-xl border border-white/10">
        🚀 Waiting for agent to start...
      </div>
    );
  }

  // ✅ Group tasks
  const groups = [];

  taskArray.forEach((task) => {
    if (task.parallel_group) {
      let group = groups.find(
        (g) => g.parallel_group === task.parallel_group
      );

      if (!group) {
        group = {
          type: "parallel",
          parallel_group: task.parallel_group,
          tasks: [],
        };
        groups.push(group);
      }

      group.tasks.push(task);
    } else {
      groups.push({
        type: "single",
        tasks: [task],
      });
    }
  });

  return (
    <div className="space-y-6">
      {groups.map((group, index) => {
        if (group.type === "parallel") {
          return (
            <div
              key={index}
              className="p-4 rounded-xl border border-white/10 bg-white/5"
            >
              <p className="text-xs text-gray-400 mb-3">
                ⚡ Running in parallel
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                {group.tasks.map((task) => (
                  <TaskItem key={task.id} task={task} />
                ))}
              </div>
            </div>
          );
        }

        return (
          <TaskItem key={group.tasks[0].id} task={group.tasks[0]} />
        );
      })}
    </div>
  );
}