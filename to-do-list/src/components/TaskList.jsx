import TaskItem from "./TaskItem.jsx";


export default function TaskList({ tasks, onToggle }) {
    return (
        <ul>
            { tasks.map( task => (
                <TaskItem key={task.id} task={task} onToggle={onToggle} />
            ))}
        </ul>
    )

};
