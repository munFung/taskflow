import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import TaskService from '../services/task.service';
import { LogOut, Plus, Trash2, CheckCircle, Circle, Loader2, Edit2, X, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Create Task State
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');
    const [isCreating, setIsCreating] = useState(false);

    // Edit Task State
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editFormData, setEditFormData] = useState({ title: '', description: '' });

    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await TaskService.getAllTasks();
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching tasks", error);
            if (error.response && error.response.status === 401) {
                logout();
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        setIsCreating(true);
        try {
            const response = await TaskService.createTask({
                title: newTaskTitle,
                description: newTaskDescription,
                isCompleted: false
            });
            setTasks([response.data, ...tasks]);
            setNewTaskTitle('');
            setNewTaskDescription('');
        } catch (error) {
            console.error("Error creating task", error);
        } finally {
            setIsCreating(false);
        }
    };

    const toggleComplete = async (task) => {
        // Optimistic update
        const originalTasks = [...tasks];
        const updatedTasks = tasks.map(t =>
            t.id === task.id ? { ...t, completed: !t.completed } : t
        );
        setTasks(updatedTasks);

        try {
            await TaskService.updateTask(task.id, {
                title: task.title,
                description: task.description,
                isCompleted: !task.completed
            });
        } catch (error) {
            console.error("Error updating task", error);
            setTasks(originalTasks); // Revert on error
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;

        // Optimistic update
        const originalTasks = [...tasks];
        setTasks(tasks.filter(t => t.id !== id));

        try {
            await TaskService.deleteTask(id);
        } catch (error) {
            console.error("Error deleting task", error);
            setTasks(originalTasks);
        }
    };

    const startEditing = (task) => {
        setEditingTaskId(task.id);
        setEditFormData({ title: task.title, description: task.description || '' });
    };

    const cancelEditing = () => {
        setEditingTaskId(null);
        setEditFormData({ title: '', description: '' });
    };

    const saveEdit = async (id) => {
        try {
            const taskToUpdate = tasks.find(t => t.id === id);
            const updatedTask = { ...taskToUpdate, ...editFormData };

            // Optimistic update
            setTasks(tasks.map(t => t.id === id ? updatedTask : t));
            setEditingTaskId(null);

            await TaskService.updateTask(id, {
                title: editFormData.title,
                description: editFormData.description,
                isCompleted: taskToUpdate.completed
            });
        } catch (error) {
            console.error("Error saving task", error);
            fetchTasks(); // Revert/Refresh on error
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <CheckCircle className="text-blue-600" />
                            TaskFlow
                        </h1>
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-600 hidden sm:block">Hi, {user?.username}</span>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-gray-500 hover:text-red-600 transition rounded-full hover:bg-gray-100"
                                title="Logout"
                            >
                                <LogOut size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Add Task */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Add New Task</h2>
                    <form onSubmit={handleCreateTask} className="flex flex-col gap-4">
                        <input
                            type="text"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            placeholder="Task title..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        />
                        <textarea
                            value={newTaskDescription}
                            onChange={(e) => setNewTaskDescription(e.target.value)}
                            placeholder="Description (optional)..."
                            rows="2"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                        />
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={isCreating || !newTaskTitle.trim()}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isCreating ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
                                Create Task
                            </button>
                        </div>
                    </form>
                </div>

                {/* Task List */}
                <div className="space-y-4">
                    {tasks.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
                            <p>No tasks yet.</p>
                            <p className="text-sm">Start by adding one above!</p>
                        </div>
                    ) : (
                        tasks.map(task => (
                            <div key={task.id} className={`bg-white p-5 rounded-xl shadow-sm border border-gray-100 transition duration-200 ${task.completed ? 'bg-gray-50' : 'hover:shadow-md'}`}>
                                {editingTaskId === task.id ? (
                                    // Edit Mode
                                    <div className="space-y-3">
                                        <input
                                            type="text"
                                            value={editFormData.title}
                                            onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                            autoFocus
                                        />
                                        <textarea
                                            value={editFormData.description}
                                            onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                                            rows="2"
                                        />
                                        <div className="flex justify-end gap-2 mt-2">
                                            <button
                                                onClick={cancelEditing}
                                                className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-md text-sm font-medium transition"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={() => saveEdit(task.id)}
                                                className="px-3 py-1 bg-blue-600 text-white hover:bg-blue-700 rounded-md text-sm font-medium transition flex items-center gap-1"
                                            >
                                                <Save size={16} /> Save
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    // View Mode
                                    <div className="flex items-start gap-4">
                                        <button
                                            onClick={() => toggleComplete(task)}
                                            className={`mt-1 flex-shrink-0 transition-colors duration-200 ${task.completed ? 'text-blue-600' : 'text-gray-300 hover:text-blue-500'}`}
                                        >
                                            {task.completed ? <CheckCircle size={24} className="fill-current" /> : <Circle size={24} />}
                                        </button>

                                        <div className="flex-1 min-w-0">
                                            <h3 className={`text-lg font-medium text-gray-900 break-words ${task.completed ? 'line-through text-gray-500' : ''}`}>
                                                {task.title}
                                            </h3>
                                            {task.description && (
                                                <p className={`mt-1 text-gray-600 break-words text-sm whitespace-pre-wrap ${task.completed ? 'line-through text-gray-400' : ''}`}>
                                                    {task.description}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-1 opacity-100 transition-opacity">
                                            <button
                                                onClick={() => startEditing(task)}
                                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition"
                                                title="Edit"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(task.id)}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
