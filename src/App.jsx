
import { Routes, Route, Link } from 'react-router-dom'
import ContactList from './components/ContactList'
import AddEditContact from './components/AddEditContact'
function App() {


  return (
    <>
      <div className="d-flex flex-column min-vh-100">
<nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
<h1 className="navbar-brand h3">Contact List</h1>
<div className="ms-auto d-flex gap-2">
<Link to="/" className="btn btn-light btn-sm">Home</Link>
<Link to="/add" className="btn btn-warning btn-sm">Add Contact</Link>
</div>
</nav>


<main className="flex-grow-1 container py-3">
<Routes>
<Route path="/" element={<ContactList />} />
<Route path="/add" element={<AddEditContact />} />
<Route path="/edit/:id" element={<AddEditContact />} />
</Routes>
</main>


<footer className="bg-light text-center py-2 small text-muted">
contact list
</footer>
</div>
    </>
  )
}

export default App
