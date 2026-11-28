import { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('普通')
  const [filter, setFilter] = useState('全部')

  // 获取任务
  const fetchTasks = async () => {
    const res = await fetch(`/api/tasks?priority=${filter}`)
    const data = await res.json()
    setTasks(data)
  }

  useEffect(() => {
    fetchTasks()
  }, [filter])

  // 添加任务
  const addTask = async (e) => {
    e.preventDefault()
    if (!title.trim()) return
    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, priority })
    })
    setTitle('')
    fetchTasks()
  }

  // 切换完成状态
  const toggleComplete = async (id, completed) => {
    await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !completed })
    })
    fetchTasks()
  }

  // 删除任务
  const delTask = async (id) => {
    await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
    fetchTasks()
  }

  return (
    <div style={{maxWidth:'600px',margin:'30px auto',padding:'20px'}}>
      <h2>任务管理</h2>
      <form onSubmit={addTask} style={{marginBottom:'20px'}}>
        <input
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          placeholder="输入任务"
          style={{width:'60%',padding:'8px'}}
        />
        <select value={priority} onChange={(e)=>setPriority(e.target.value)} style={{padding:'8px'}}>
          <option value="高">高</option>
          <option value="普通">普通</option>
          <option value="低">低</option>
        </select>
        <button type="submit" style={{padding:'8px 12px'}}>添加</button>
      </form>
      <div style={{marginBottom:'15px'}}>
        <span>筛选：</span>
        {['全部','高','普通','低'].map(v=>(
          <button key={v} onClick={()=>setFilter(v)} style={{margin:'0 4px'}}>{v}</button>
        ))}
      </div>
      <div>
        {tasks.map(t=> (
          <div key={t.id} style={{
            padding:'10px',border:'1px solid #ccc',margin:'6px 0',
            textDecoration: t.completed ? 'line-through' : 'none'
          }}>
            <span>{t.title}</span>
            <span style={{marginLeft:'10px'}}>[{t.priority}]</span>
            <button onClick={()=>toggleComplete(t.id, t.completed)} style={{marginLeft:'8px'}}>完成</button>
            <button onClick={()=>delTask(t.id)} style={{marginLeft:'4px'}}>删除</button>
          </div>
        ))}
      </div>
    </div>
  )
}
export default App
