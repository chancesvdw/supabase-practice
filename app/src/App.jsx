import { Routes, Route, Navigate } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

// One page per address:
//   /          the todo list (only when signed in)
//   /signin    sign in (only when signed out)
//   /signup    create an account (only when signed out)
export default function App() {
  const user = useUser()

  // While we are still checking whether someone is signed in, show nothing
  // for a moment instead of flashing the wrong page.
  if (user === undefined) return null

  return (
    <Routes>
      <Route path="/" element={user ? <TodosPage key={user.id} /> : <Navigate to="/signin" replace />} />
      <Route path="/signin" element={user ? <Navigate to="/" replace /> : <SignInPage />} />
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUpPage />} />
    </Routes>
  )
}
