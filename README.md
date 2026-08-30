# Todo List App

A feature-rich to-do list application built with React, Next.js, and TypeScript. All data is stored locally using browser's localStorage for persistence.

## Features

✨ **Core Features**
- Create, update, and delete tasks
- Mark tasks as complete/incomplete
- Categorize tasks (Work, Personal, Shopping, Health, etc.)
- Set priority levels (Low, Medium, High)
- Add due dates to tasks
- Tag-based organization
- Real-time search functionality
- Task filtering by status, priority, and category
- Sort tasks by creation date, due date, or priority
- Detailed statistics dashboard
- Automatic data persistence with localStorage

🎨 **Design**
- Dark theme optimized for productivity
- Responsive layout (mobile, tablet, desktop)
- Smooth animations and transitions
- Color-coded priorities and categories
- Status indicators (overdue, completed)

📊 **Statistics**
- Total tasks count
- Completed tasks tracker
- Active tasks counter
- Overdue tasks warning
- Priority breakdown
- Overall progress percentage

💾 **Data Persistence**
- Automatic localStorage integration
- All changes persist between sessions
- No backend required
- Unlimited local storage capacity

## Tech Stack

- **Frontend**: React 18, Next.js 14, TypeScript
- **State Management**: Zustand with localStorage persistence
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **UI Feedback**: React Hot Toast

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/profirex1-del/todo-list-app.git
cd todo-list-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Adding a Task
1. Click "Add New Todo" button
2. Fill in task title (required)
3. Add optional description
4. Select category and priority
5. Set due date if needed
6. Add tags (press Enter after each tag)
7. Click "Add Todo"

### Managing Tasks
- **Complete**: Click the circle icon to mark as complete
- **Edit**: Click edit icon (hover to reveal)
- **Delete**: Click trash icon (hover to reveal)
- **Search**: Use search box to find tasks by title, description, or tags

### Filtering Tasks
- **Status**: Show all, active, or completed tasks
- **Priority**: Filter by Low, Medium, High, or all
- **Category**: Filter by specific category or all
- **Sort**: Order by newest, due date, or priority

### Clearing Completed
- Click "Clear" button to remove all completed tasks
- Confirmation dialog prevents accidental deletion

## Project Structure

```
src/
├── components/          # React components
│   ├── AddTodoForm.tsx # New task form
│   ├── TodoItem.tsx    # Individual task display
│   └── StatsCard.tsx   # Statistics dashboard
├── pages/
│   ├── index.tsx       # Main page
│   └── _app.tsx        # App wrapper
├── store/
│   └── todoStore.ts    # Zustand store with localStorage
├── types/
│   └── index.ts        # TypeScript interfaces
├── styles/
│   └── globals.css     # Global styles
└── [config files]
```

## Local Storage Schema

The app stores data in localStorage under the key `todo-store`:

```json
{
  "todos": [
    {
      "id": "timestamp",
      "title": "Task title",
      "description": "Task description",
      "category": "category-id",
      "priority": "low|medium|high",
      "status": "active|completed",
      "createdAt": 1234567890,
      "completedAt": 1234567900,
      "dueDate": 1234567910,
      "tags": ["tag1", "tag2"]
    }
  ],
  "categories": [...],
  "filter": {...}
}
```

## Keyboard Shortcuts

- **Enter** (in tag input): Add tag
- **Enter** (in form): Submit form

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Any modern browser with ES2020+ support

## Tips for Best Experience

1. **Organize by Categories**: Use categories to group similar tasks
2. **Set Priorities**: High priority tasks appear at the top
3. **Use Tags**: Add multiple tags for better searchability
4. **Set Due Dates**: Get visual indicators for overdue tasks
5. **Regular Cleanup**: Clear completed tasks to keep focused

## Features Coming Soon

- Task recurrence (daily, weekly, monthly)
- Custom categories management
- Export/Import functionality
- Task templates
- Undo/Redo functionality
- Notifications for due tasks
- Dark/Light theme toggle

## Known Limitations

- Data is stored locally only (not synced across devices)
- Limited by browser's localStorage capacity (~5-10MB)
- No offline-first sync capability
- No cloud backup

## Troubleshooting

### Tasks disappearing?
- Check browser's localStorage settings
- Ensure cookies/storage is not blocked
- Clear browser cache and reload

### Filter not working?
- Try refreshing the page
- Check browser console for errors
- Verify filter settings are correct

### Performance issues with many tasks?
- Delete old completed tasks
- Reduce the number of open filters
- Clear browser cache

## License

MIT License - Free to use and modify

## Support

For issues and feature requests, open an issue on GitHub.

---

**Todo List App** - Stay organized, get things done! 📋✓
