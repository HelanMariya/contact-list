import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'


const API = 'http://localhost:5000/contacts'


export default function ContactList() {
const [contacts, setContacts] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


useEffect(() => {
fetchContacts()
}, [])


async function fetchContacts() {
try {
setLoading(true)
const res = await fetch(API)
if (!res.ok) throw new Error('Failed to fetch contacts')
const data = await res.json()
setContacts(data)
setError(null)
} catch (err) {
setError(err.message)
} finally {
setLoading(false)
}
}


async function handleDelete(id) {
const ok = window.confirm('Are you sure you want to delete this contact?')
if (!ok) return
try {
const res = await fetch(`${API}/${id}`, { method: 'DELETE' })
if (!res.ok) throw new Error('Delete failed')
setContacts(prev => prev.filter(c => c.id !== id))
} catch (err) {
alert('Could not delete: ' + err.message)
}
}


return (
<div>
{loading ? (
<p>Loading contacts...</p>
) : error ? (
<p className="text-danger">Error: {error}</p>
) : contacts.length === 0 ? (
<p>No contacts found. Click "Add Contact" to create one.</p>
) : (
<div className="row g-3">
{contacts.map(c => (
<div className="col-md-4" key={c.id}>
<div className="card h-100 shadow-sm">
<div className="card-body">
<h5 className="card-title">{c.name}</h5>
<p className="card-text"><strong>Email:</strong> {c.email}</p>
<p className="card-text"><strong>Phone:</strong> {c.phone}</p>
</div>
<div className="card-footer d-flex justify-content-between">
<Link to={`/edit/${c.id}`} className="btn btn-sm btn-outline-primary">Edit</Link>
<button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c.id)}>Delete</button>
</div>
</div>
</div>
))}
</div>
)}
</div>
)
}