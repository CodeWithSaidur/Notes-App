import { Route, Routes } from 'react-router'
import { Home } from './pages/Home.jsx'
import { Create } from './pages/Create.jsx'
import { Note } from './pages/Note.jsx'

export const App = () => {
  return (
    <div data-theme="dark">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/note/:id" element={<Note />} />
      </Routes>
    </div>
  )
}
