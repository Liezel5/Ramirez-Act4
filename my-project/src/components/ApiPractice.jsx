import { useState, useEffect } from 'react';
import axios from 'axios';

function ApiPractice() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({ title: '', body: '' });
  const [editingId, setEditingId] = useState(null);
  const [operation, setOperation] = useState({ type: null, loading: false, error: null, success: null });

  useEffect(() => {
    document.title = 'API Functionality';
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
      setPosts(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isUpdate = !!editingId;
    setOperation({ type: isUpdate ? 'update' : 'create', loading: true, error: null, success: null });
    try {
      let res;
      if (isUpdate) {
        res = await axios.put(`https://jsonplaceholder.typicode.com/posts/${editingId}`, form);
        setPosts(posts.map(p => p.id === editingId ? res.data : p));
      } else {
        res = await axios.post('https://jsonplaceholder.typicode.com/posts', form);
        setPosts([...posts, res.data]);
      }
      setOperation({ ...operation, loading: false, success: isUpdate ? 'Updated successfully!' : 'Created successfully!' });
      setForm({ title: '', body: '' });
      setEditingId(null);
    } catch (err) {
      setOperation({ ...operation, loading: false, error: err.message });
    }
  };

  const handleEdit = (post) => {
    setForm({ title: post.title, body: post.body });
    setEditingId(post.id);
    setOperation({ type: null, loading: false, error: null, success: null });
  };

  const handleDelete = async (id) => {
    setOperation({ type: 'delete', loading: true, error: null, success: null });
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
      setPosts(posts.filter(p => p.id !== id));
      setOperation({ ...operation, loading: false, success: 'Deleted successfully!' });
    } catch (err) {
      setOperation({ ...operation, loading: false, error: err.message });
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>API Practice</h1>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button onClick={() => handleEdit(post)}>Edit</button>
                <button onClick={() => handleDelete(post.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          placeholder="Title"
          required
        />
        <textarea
          value={form.body}
          onChange={e => setForm({ ...form, body: e.target.value })}
          placeholder="Body"
          required
        />
        <button type="submit" disabled={operation.loading}>
          {editingId ? 'Update' : 'Submit'}
        </button>
      </form>
      {operation.loading && <div>{operation.type === 'create' ? 'Submitting...' : operation.type === 'update' ? 'Updating...' : 'Deleting...'}</div>}
      {operation.error && <div>Error: {operation.error}</div>}
      {operation.success && <div>{operation.success}</div>}
    </div>
  );
}

export default ApiPractice;