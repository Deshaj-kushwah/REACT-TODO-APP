# React Todo App (Practice)

A comprehensive Todo application built with React to practice state management, component interaction, and standard hooks. This project demonstrates a fully functional task manager with filtering, sorting, and prioritization capabilities.

## 🚀 Features

### Task Management
- **Create Tasks**: Add new tasks with a title and specific priority level.
- **Edit & Delete**: Modify existing task details or remove tasks permanently.
- **Status Toggling**: easily switch tasks between "Active" and "Deactive" states.

### efficient Organization
- **Smart Filtering**:
  - Filter tasks by status: **Total**, **Active**, or **Deactive**.
  - Filter tasks by **Priority** (High, Medium, Low).
- **Search**: Real-time search functionality to find tasks by title.
- **Insights**: Dashboard buttons showing counts for Total, Active, and Deactive tasks.

### UI/UX
- **Responsive Design**: Built with Bootstrap 5 for a clean, mobile-friendly interface.
- **Visual Cues**: Color-coded buttons and indicators for different priorities and statuses.

## 🛠️ Tech Stack

- **[React](https://reactjs.org/)**: Frontend library for building the user interface.
- **[Bootstrap 5](https://getbootstrap.com/)**: CSS framework for styling and layout (integrated via CDN).
- **JavaScript (ES6+)**: Logic and state management.

## 📂 Project Structure

```
src/
├── components/
│   ├── AddTask.js    # Form to create new tasks and view status summary
│   ├── List.js       # Displays the table of tasks with search/filter options
│   ├── Header.js     # Application header
│   └── Data.js       # Initial dummy data
├── App.js            # Main container and state manager
├── index.js          # Entry point
└── App.css           # Custom styles
```

## 🏁 Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository** (if applicable) or download the source code.

2.  **Install Dependencies**:
    Open your terminal in the project directory and run:
    ```bash
    npm install
    ```

3.  **Run the Application**:
    Start the development server:
    ```bash
    npm start
    ```
    Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 💡 Usage Guide

1.  **Adding a Task**: Click "Create Task", enter the title, select priority, and save.
2.  **Filtering**: Use the dropdown to filter by priority or the colored buttons above to filter by status (Total, Active, Deactive).
3.  **Searching**: Type in the search bar to find specific tasks.
4.  **Editing**: Click the "Edit" button on any task row to modify its details inline.

## 📝 Learn More

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).
