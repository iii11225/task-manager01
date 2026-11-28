const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const SUPABASE_URL = "https://hecrjeuuhjzioftkuusc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_G9maCNaZbuiMks1xdIVRog_mfJS6qwY";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

app.get('/api/tasks', async (req, res) => {
  const { priority } = req.query;
  let query = supabase.from('tasks').select('*').order('created_at', { ascending: false });
  if (priority && priority !== '全部') {
    query = query.eq('priority', priority);
  }
  const { data, error } = await query;
  if (error) return res.status(500).json(error);
  res.json(data);
});

app.post('/api/tasks', async (req, res) => {
  const { title, priority } = req.body;
  const { data, error } = await supabase.from('tasks').insert([{ title, priority }]).select();
  if (error) return res.status(500).json(error);
  res.json(data[0]);
});

app.patch('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  const { data, error } = await supabase.from('tasks').update({ completed }).eq('id', id).select();
  if (error) return res.status(500).json(error);
  res.json(data[0]);
});

app.delete('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from('tasks').delete().eq('id', id);
  if (error) return res.status(500).json(error);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`后端服务运行端口 ${PORT}`);
});
