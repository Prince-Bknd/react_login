import { useDispatch } from 'react-redux';
import { signOut } from '@/slices/authSlice';

export function DashboardPage() {
  const dispatch = useDispatch();
  return (
    <div style={{ padding: 24 }}>
      <h1>Chatbot Automation Dashboard</h1>
      <p>Welcome! This is a placeholder for your chatbot automation app.</p>
      <button onClick={() => dispatch(signOut())} style={{ marginTop: 12, padding: 8, borderRadius: 6 }}>Sign out</button>
    </div>
  );
}


