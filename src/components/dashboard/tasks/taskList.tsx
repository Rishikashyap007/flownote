// "use client";
// import { Task } from "@/types/task";
// import TaskCard from "./taskCard";

// interface TaskListProps {
//   taskList: Task[];
// }

// const TaskList = ({ taskList }: TaskListProps) => {
//   if (!taskList.length) {
//     return (
//       <div className="flex items-center justify-center rounded-lg bg-gray-50 p-10 text-sm text-gray-500">
//         No tasks found. Create your first task 🚀
//       </div>
//     );
//   }

//   return (
//     <div
//       className="
//         grid
//         grid-cols-1
//         gap-4
//         sm:grid-cols-2
//         lg:grid-cols-3
//         xl:grid-cols-4 p-4
//       "
//     >
//       {taskList.map((task) => (
//         <TaskCard key={task._id} task={task} />
//       ))}
//     </div>
//   );
// };

// export default TaskList;

"use client";

import { Task } from "@/types/task";
import TaskCard from "./taskCard";

interface TaskListProps {
  taskList: Task[];
}

const TaskList = ({ taskList }: TaskListProps) => {
  console.log(taskList,"taskkkk");
  if (taskList.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-xl bg-slate-50 p-12 text-sm text-slate-500">
        No tasks yet. Create your first one 🚀
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {taskList?.map((task) => (
        <TaskCard key={task._id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;
