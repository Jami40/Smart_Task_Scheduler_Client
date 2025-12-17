# 📋 Smart Task Scheduler

> An intelligent task management system powered by CPU scheduling algorithms from Operating Systems

![React](https://img.shields.io/badge/React-19-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)
![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC)

## 🎯 Overview

Smart Task Scheduler brings the power of CPU scheduling algorithms to everyday task management. Instead of manually organizing tasks, the system uses proven Operating System algorithms to optimize task execution order based on your priorities, deadlines, and durations.

### Key Features

- ✅ **5 Scheduling Algorithms** - FCFS, SJF, Priority, EDF, Round Robin
- 📊 **Visual Schedule View** - See optimized task order with detailed timings
- 📈 **Performance Analytics** - Track metrics like waiting time, turnaround time, throughput
- 🎨 **Modern UI** - Responsive design with Tailwind CSS
- 🔄 **Full CRUD Operations** - Complete task management system
- 📱 **Mobile Responsive** - Works seamlessly on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
cd d:\OS_Project
```

2. **Setup Backend**
```bash
cd smart-task-scheduler-server
npm install
```

Create a `.env` file in the server directory:
```env
DB_USER=your_mongodb_username
DB_PASS=your_mongodb_password
PORT=3000
```

3. **Setup Frontend**
```bash
cd ../smart-task-scheduler
npm install
```

### Running the Application

1. **Start Backend Server**
```bash
cd smart-task-scheduler-server
npm start
```
Server runs on `http://localhost:3000`

2. **Start Frontend Development Server**
```bash
cd smart-task-scheduler
npm run dev
```
Frontend runs on `http://localhost:5173`

3. **Open in Browser**
```
http://localhost:5173
```

## 📚 Project Structure

```
smart-task-scheduler/
├── src/
│   ├── About/              # About page component
│   ├── AlgorithmSelector/  # Algorithm selection interface
│   ├── Dashboard/          # Main task dashboard
│   ├── HomePage/           # Landing page
│   ├── MainLayout/         # Layout wrapper
│   ├── Router/             # Route configuration
│   ├── ScheduleView/       # Schedule visualization
│   ├── StatsView/          # Performance statistics
│   ├── TaskForm/           # Add/Edit task form
│   └── shared/             # Navbar, Footer components
├── public/                 # Static assets
└── package.json

smart-task-scheduler-server/
├── index.js                # Main server file
├── package.json
└── .env                    # Environment variables
```

## 🎓 Scheduling Algorithms

### 1. First Come First Serve (FCFS)
- **Strategy**: Execute tasks in arrival order
- **Use Case**: Simple queue processing
- **Pros**: Fair and simple
- **Cons**: Can cause convoy effect

### 2. Shortest Job First (SJF)
- **Strategy**: Execute shortest tasks first
- **Use Case**: Minimize average waiting time
- **Pros**: Optimal average waiting time
- **Cons**: Long tasks may starve

### 3. Priority Scheduling
- **Strategy**: Execute high-priority tasks first (1-5 scale)
- **Use Case**: When tasks have different importance
- **Pros**: Critical tasks complete quickly
- **Cons**: Low-priority tasks may starve

### 4. Earliest Deadline First (EDF)
- **Strategy**: Execute tasks with earliest deadlines
- **Use Case**: Time-critical work
- **Pros**: Minimizes deadline violations
- **Cons**: May ignore task priority

### 5. Round Robin
- **Strategy**: Time-slicing with 15-minute quantum
- **Use Case**: Fair time distribution
- **Pros**: No starvation, fair
- **Cons**: Context switching overhead

## 💡 Usage Guide

### Adding a Task
1. Navigate to Dashboard
2. Click "Add New Task"
3. Fill in:
   - Title (required)
   - Description
   - Duration in minutes (required)
   - Priority 1-5 (required)
   - Deadline (required)
   - Category
   - Status

### Generating a Schedule
1. Go to "Select Algorithm"
2. Choose one of 5 algorithms
3. Click "Generate Schedule"
4. View optimized task order

### Viewing Statistics
1. After generating schedule
2. Click "View Stats"
3. Analyze:
   - Average Waiting Time
   - Average Turnaround Time
   - CPU Utilization
   - Throughput
   - Efficiency Rating

## 📊 Performance Metrics

### Task-Level Metrics
- **Start Time**: When task execution begins
- **End Time**: When task completes
- **Waiting Time**: Time spent waiting before execution
- **Turnaround Time**: Total time from arrival to completion

### System-Level Metrics
- **Average Waiting Time**: Mean waiting time across all tasks
- **Average Turnaround Time**: Mean turnaround time
- **Total Completion Time**: Time to finish all tasks
- **Throughput**: Tasks completed per hour
- **CPU Utilization**: Percentage of CPU busy time

## 🛠️ Technology Stack

### Frontend
- **React 19** - Modern UI library
- **React Router** - Client-side routing
- **Tailwind CSS 4** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get single task |
| POST | `/tasks` | Create new task |
| PUT | `/tasks/:id` | Update task |
| DELETE | `/tasks/:id` | Delete task |
| POST | `/schedule` | Generate schedule |

### Example API Request
```javascript
// Generate schedule with SJF algorithm
const response = await fetch('http://localhost:3000/schedule', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    tasks: tasksArray,
    algorithm: 'SJF'
  })
});
```

## 🎨 Features in Detail

### Dashboard
- View all tasks in organized table
- Color-coded categories and priorities
- Edit and delete tasks
- Real-time task count
- Responsive design

### Task Form
- Input validation
- Date/time picker for deadlines
- Priority dropdown (1-5)
- 11 category options
- Status tracking

### Algorithm Selector
- Visual cards for each algorithm
- Detailed pros/cons
- Best use case recommendations
- Task count display

### Schedule View
- Detailed execution order table
- Start/end times for each task
- Waiting and turnaround times
- Quick stats preview

### Stats View
- KPI dashboard cards
- Average metrics
- Min/Max/Avg analysis
- Algorithm-specific insights
- Performance ratings

## 🧪 Testing

### Sample Data
The application comes with 50 pre-populated tasks covering:
- Multiple categories (study, planning, design, frontend, backend, etc.)
- Various priorities (1-5)
- Different durations (30-90 minutes)
- Realistic deadlines

### Testing Different Algorithms
1. Use the same task set
2. Try each algorithm
3. Compare results:
   - SJF typically has lowest avg waiting time
   - Priority favors high-priority tasks
   - EDF focuses on deadlines
   - Round Robin provides fair distribution

## 📖 Educational Value

This project demonstrates:
- CPU scheduling algorithms from Operating Systems
- Full-stack web development
- RESTful API design
- React component architecture
- Database operations with MongoDB
- Performance metric calculations
- UI/UX design principles

## 🤝 Contributing

This is an educational project for Operating Systems course. Feel free to:
- Report bugs
- Suggest features
- Improve documentation
- Enhance algorithms

## 📝 License

This project is created for educational purposes as part of an Operating Systems course.

## 👥 Target Audience

- **Students** - Managing study schedules and assignments
- **Professionals** - Organizing projects and deadlines
- **Developers** - Learning OS concepts practically
- **Anyone** - Seeking optimized task management

## 🔮 Future Enhancements

- [ ] User authentication
- [ ] Multiple workspaces
- [ ] Task dependencies
- [ ] Export to PDF/CSV
- [ ] Email notifications
- [ ] Dark mode
- [ ] Advanced filtering
- [ ] Calendar integration

## 📞 Support

For issues or questions:
1. Check the browser console for errors
2. Verify both servers are running
3. Check MongoDB connection
4. Review `.env` configuration

## 🎉 Acknowledgments

- Inspired by CPU scheduling algorithms from Operating Systems
- Built with modern web technologies
- Designed for both learning and practical use

---

**Made with ❤️ for Operating Systems Project 2025**

**Ready to optimize your schedule?** Start by running the application and exploring different algorithms! 🚀

