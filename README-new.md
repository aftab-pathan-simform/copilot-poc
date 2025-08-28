# Task Management Dashboard - POC

A modern task management dashboard built with React, TypeScript, Material-UI, and Context API for state management.

## Features

### Dashboard Overview

- **Statistics Cards**: Display total tasks, completed tasks, in-progress tasks, and pending tasks
- **Completion Rate**: Visual representation of task completion percentage
- **Task Distribution**: Breakdown of tasks by status
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Task Management (CRUD Operations)

- **Create Tasks**: Add new tasks with title, description, status, and priority
- **Read Tasks**: View all tasks in a card-based layout
- **Update Tasks**: Edit existing tasks inline
- **Delete Tasks**: Remove tasks with confirmation
- **Status Management**: Track tasks as Pending, In Progress, or Completed
- **Priority Levels**: Set task priority as Low, Medium, or High

### Technical Features

- **Context API State Management**: Centralized state management using React Context
- **Material-UI Components**: Modern, accessible UI components
- **TypeScript**: Type-safe development
- **Responsive Layout**: Mobile-first design with sidebar navigation
- **Real-time Updates**: Dashboard stats update automatically when tasks change

## Technology Stack

- **Frontend**: React 19.1.1 with TypeScript
- **UI Library**: Material-UI (MUI) v5
- **State Management**: React Context API with useReducer
- **Build Tool**: Vite
- **Styling**: Material-UI's emotion-based styling system

## Project Structure

```
src/
├── components/
│   ├── Dashboard.tsx      # Main dashboard with statistics
│   ├── TaskList.tsx       # Task CRUD operations
│   └── Layout.tsx         # Navigation and layout wrapper
├── context/
│   └── TaskContext.tsx    # State management with Context API
├── App.tsx               # Main application component
└── main.tsx             # Application entry point
```

## State Management

The application uses React Context API with useReducer for state management:

### Task State Structure

```typescript
interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  createdAt: Date;
  updatedAt: Date;
}
```

### Available Actions

- `ADD_TASK`: Create a new task
- `UPDATE_TASK`: Modify an existing task
- `DELETE_TASK`: Remove a task
- `SET_TASKS`: Replace all tasks (for data loading)

### Context Hooks

- `useTask()`: Access task state and actions throughout the app

## Dashboard Features

### Statistics Overview

- Real-time task counting and categorization
- Completion rate calculation
- Visual status distribution

### Task Cards

- Color-coded status chips
- Priority indicators
- Edit and delete actions
- Creation and update timestamps

### CRUD Operations

- **Create**: Modal form with validation
- **Read**: Card-based task display
- **Update**: In-place editing with form pre-population
- **Delete**: Confirmation dialog for safety

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd Copilot-POC

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Key Implementation Details

### Context API Usage

The TaskContext provides a centralized store for all task-related state and operations. It uses useReducer for complex state management and automatically calculates statistics when tasks change.

### Material-UI Integration

- Custom theme configuration
- Responsive grid layouts using CSS Grid
- Consistent color schemes for status and priority indicators
- Mobile-friendly navigation with drawer component

### TypeScript Benefits

- Strong typing for task objects and state
- IntelliSense support for better development experience
- Compile-time error catching
- Better refactoring capabilities

## Future Enhancements

- **Data Persistence**: Integration with backend API or local storage
- **User Authentication**: Multi-user support
- **Task Categories**: Organize tasks by project or category
- **Due Dates**: Add deadline tracking and notifications
- **Search and Filtering**: Advanced task filtering options
- **Dark Mode**: Theme switching capability
- **Export/Import**: Data backup and restore functionality

## Design Patterns Used

1. **Context Provider Pattern**: Centralized state management
2. **Component Composition**: Reusable UI components
3. **Custom Hooks**: Encapsulated state logic
4. **Controlled Components**: Form input management
5. **Responsive Design**: Mobile-first approach

This POC demonstrates modern React development practices with TypeScript, effective state management using Context API, and a professional UI built with Material-UI.
