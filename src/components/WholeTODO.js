import React, { useState, useMemo } from 'react';
import { Plus, Calendar, CheckCircle, Circle, ArrowUpDown, Filter, X, Edit3, Trash2, Search, Clock } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  date: string;
  status: 'Active' | 'Completed';
  category: string;
  createdAt: string;
}

function App() {
  const [tasks, setTasks] = useState([
    { 
      id: 1, 
      title: 'Complete project proposal', 
      description: 'Finalize the Q1 project proposal with budget estimates and timeline',
      priority: 'High', 
      date: '2024-01-15', 
      status: 'Active',
      category: 'Work',
      createdAt: '2024-01-10'
    },
    { 
      id: 2, 
      title: 'Review client feedback', 
      description: 'Go through client comments and prepare response document',
      priority: 'Medium', 
      date: '2024-01-16', 
      status: 'Active',
      category: 'Client',
      createdAt: '2024-01-11'
    },
    { 
      id: 3, 
      title: 'Update website content', 
      description: 'Refresh homepage content and update team photos',
      priority: 'Low', 
      date: '2024-01-17', 
      status: 'Completed',
      category: 'Marketing',
      createdAt: '2024-01-09'
    },
    { 
      id: 4, 
      title: 'Prepare presentation slides', 
      description: 'Create slides for quarterly review meeting',
      priority: 'High', 
      date: '2024-01-18', 
      status: 'Active',
      category: 'Work',
      createdAt: '2024-01-12'
    },
  ]);

  const [sortBy, setSortBy] = useState<'priority' | 'date' | 'title' | 'category'>('priority');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'Medium' as 'High' | 'Medium' | 'Low',
    date: '',
    category: 'Work'
  });

  const categories = ['Work', 'Personal', 'Client', 'Marketing', 'Development', 'Other'];
  const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };

  const sortedAndFilteredTasks = useMemo(() => {
    let filteredTasks = tasks;
    
    // Filter by status
    if (filterStatus !== 'all') {
      filteredTasks = tasks.filter(task => 
        filterStatus === 'active' ? task.status === 'Active' : task.status === 'Completed'
      );
    }

    // Filter by search term
    if (searchTerm) {
      filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort tasks
    return [...filteredTasks].sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'priority':
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
      }
      
      return sortOrder === 'desc' ? -comparison : comparison;
    });
  }, [tasks, sortBy, sortOrder, filterStatus, searchTerm]);

  const handleAddTask = () => {
    if (!newTask.title.trim() || !newTask.date) return;

    const task: Task = {
      id: Math.max(...tasks.map(t => t.id), 0) + 1,
      title: newTask.title.trim(),
      description: newTask.description.trim(),
      priority: newTask.priority,
      date: newTask.date,
      status: 'Active',
      category: newTask.category,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setTasks([...tasks, task]);
    setNewTask({
      title: '',
      description: '',
      priority: 'Medium',
      date: '',
      category: 'Work'
    });
    setShowAddModal(false);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setNewTask({
      title: task.title,
      description: task.description,
      priority: task.priority,
      date: task.date,
      category: task.category
    });
    setShowAddModal(true);
  };

  const handleUpdateTask = () => {
    if (!editingTask || !newTask.title.trim() || !newTask.date) return;

    setTasks(tasks.map(task => 
      task.id === editingTask.id 
        ? {
            ...task,
            title: newTask.title.trim(),
            description: newTask.description.trim(),
            priority: newTask.priority,
            date: newTask.date,
            category: newTask.category
          }
        : task
    ));

    setEditingTask(null);
    setNewTask({
      title: '',
      description: '',
      priority: 'Medium',
      date: '',
      category: 'Work'
    });
    setShowAddModal(false);
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTaskStatus = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id 
        ? { ...task, status: task.status === 'Active' ? 'Completed' : 'Active' }
        : task
    ));
  };

  const handleSort = (column: 'priority' | 'date' | 'title' | 'category') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const closeModal = () => {
    setShowAddModal(false);
    setEditingTask(null);
    setNewTask({
      title: '',
      description: '',
      priority: 'Medium',
      date: '',
      category: 'Work'
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'Active' 
      ? 'bg-blue-100 text-blue-800 border-blue-200' 
      : 'bg-gray-100 text-gray-600 border-gray-200';
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Work': 'bg-purple-100 text-purple-800 border-purple-200',
      'Personal': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'Client': 'bg-pink-100 text-pink-800 border-pink-200',
      'Marketing': 'bg-orange-100 text-orange-800 border-orange-200',
      'Development': 'bg-cyan-100 text-cyan-800 border-cyan-200',
      'Other': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[category as keyof typeof colors] || colors.Other;
  };

  const getTaskStats = () => {
    const total = tasks.length;
    const active = tasks.filter(t => t.status === 'Active').length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const highPriority = tasks.filter(t => t.priority === 'High' && t.status === 'Active').length;
    
    return { total, active, completed, highPriority };
  };

  const stats = getTaskStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Stats */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Task Manager</h1>
              <p className="text-gray-600">Stay organized and productive</p>
            </div>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              <Plus className="h-5 w-5" />
              Add Task
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
              <div className="text-sm text-blue-700">Total Tasks</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="text-2xl font-bold text-green-600">{stats.active}</div>
              <div className="text-sm text-green-700">Active Tasks</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="text-2xl font-bold text-gray-600">{stats.completed}</div>
              <div className="text-sm text-gray-700">Completed</div>
            </div>
            <div className="bg-red-50 rounded-lg p-4 border border-red-200">
              <div className="text-2xl font-bold text-red-600">{stats.highPriority}</div>
              <div className="text-sm text-red-700">High Priority</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Search className="h-5 w-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors w-64"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <select 
                  value={filterStatus} 
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                >
                  <option value="all">All Tasks</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              {sortedAndFilteredTasks.length} tasks • Sorted by {sortBy} ({sortOrder === 'desc' ? 'High to Low' : 'Low to High'})
            </div>
          </div>
        </div>

        {/* Tasks Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">ID</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">
                    <button 
                      onClick={() => handleSort('title')}
                      className="flex items-center gap-2 hover:text-blue-600 transition-colors"
                    >
                      Task Details
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">
                    <button 
                      onClick={() => handleSort('category')}
                      className="flex items-center gap-2 hover:text-blue-600 transition-colors"
                    >
                      Category
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">
                    <button 
                      onClick={() => handleSort('priority')}
                      className="flex items-center gap-2 hover:text-blue-600 transition-colors"
                    >
                      Priority
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">
                    <button 
                      onClick={() => handleSort('date')}
                      className="flex items-center gap-2 hover:text-blue-600 transition-colors"
                    >
                      Due Date
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sortedAndFilteredTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-gray-900 font-medium">#{task.id}</td>
                    <td className="py-4 px-6">
                      <div className="font-medium text-gray-900 mb-1">{task.title}</div>
                      {task.description && (
                        <div className="text-sm text-gray-600 line-clamp-2">{task.description}</div>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(task.category)}`}>
                        {task.category}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        {new Date(task.date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => toggleTaskStatus(task.id)}
                          className="text-blue-600 hover:text-blue-700 transition-colors p-1"
                          title={task.status === 'Active' ? 'Mark Complete' : 'Mark Active'}
                        >
                          {task.status === 'Active' ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            <Circle className="h-4 w-4" />
                          )}
                        </button>
                        <button 
                          onClick={() => handleEditTask(task)}
                          className="text-green-600 hover:text-green-700 transition-colors p-1"
                          title="Edit Task"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteTask(task.id)}
                          className="text-red-600 hover:text-red-700 transition-colors p-1"
                          title="Delete Task"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {sortedAndFilteredTasks.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Circle className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-500">Try adjusting your filters or add a new task to get started.</p>
          </div>
        )}

        {/* Add/Edit Task Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingTask ? 'Edit Task' : 'Add New Task'}
                  </h2>
                  <button 
                    onClick={closeModal}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Task Title *
                    </label>
                    <input
                      type="text"
                      value={newTask.title}
                      onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter task title..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={newTask.description}
                      onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                      placeholder="Enter task description..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Priority
                      </label>
                      <select
                        value={newTask.priority}
                        onChange={(e) => setNewTask({...newTask, priority: e.target.value as any})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        value={newTask.category}
                        onChange={(e) => setNewTask({...newTask, category: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      >
                        {categories.map(category => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Due Date *
                    </label>
                    <input
                      type="date"
                      value={newTask.date}
                      onChange={(e) => setNewTask({...newTask, date: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={editingTask ? handleUpdateTask : handleAddTask}
                    disabled={!newTask.title.trim() || !newTask.date}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    {editingTask ? 'Update Task' : 'Add Task'}
                  </button>
                  <button
                    onClick={closeModal}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;