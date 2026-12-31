const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Dữ liệu mẫu
let tasks = [
  {
    id: 1,
    title: 'Học Angular',
    description: 'Tìm hiểu Service và Observable',
    priority: 'High',
    status: 'Pending',
    createdAt: '2026-12-29'
  },
  {
    id: 2,
    title: 'Học NodeJS',
    description: 'Tìm hiểu Express',
    priority: 'Medium',
    status: 'Completed',
    createdAt: '2026-12-28'
  }
];

// GET: Lấy danh sách công việc
// GET: Tìm kiếm và lấy danh sách công việc
app.get('/api/tasks', (req, res) => {
  const search = (req.query.search || '').toLowerCase();

  const result = tasks.filter(task => {
    return (
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search)
    );
  });

  res.json(result);
});

// GET: Lấy chi tiết công việc
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: 'Không tìm thấy công việc' });
  }

  res.json(task);
});

// POST: Thêm công việc
app.post('/api/tasks', (req, res) => {
  const newTask = {
    id: Date.now(),
    ...req.body,
    status: 'Pending',
    createdAt: new Date().toISOString().slice(0, 10)
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT: Cập nhật công việc
app.put('/api/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: 'Không tìm thấy công việc' });
  }

  tasks[index] = { ...tasks[index], ...req.body };
  res.json(tasks[index]);
});

// DELETE: Xóa công việc
app.delete('/api/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: 'Không tìm thấy công việc' });
  }

  tasks.splice(index, 1);
  res.json({ message: 'Xóa công việc thành công' });
});

// Khởi chạy server
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
