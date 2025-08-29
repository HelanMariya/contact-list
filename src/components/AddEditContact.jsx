import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'


const API = 'http://localhost:5000/contacts'
export default function AddEditContact() {
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [phone, setPhone] = useState('')
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


const navigate = useNavigate()
const { id } = useParams()
const isEdit = Boolean(id)
useEffect(() => {
if (!isEdit) return
setLoading(true)
fetch(`${API}/${id}`)
.then(res => {
if (!res.ok) throw new Error('Contact not found')
return res.json()
})
.then(data => {
setName(data.name || '')
setEmail(data.email || '')
setPhone(data.phone || '')
setError(null)
})
.catch(err => setError(err.message))
.finally(() => setLoading(false))
}, [id])
async function handleSubmit(e) {
e.preventDefault()
if (!name.trim() || !email.trim() || !phone.trim()) {
alert('Please fill all fields')
return
}
const payload = { name: name.trim(), email: email.trim(), phone: phone.trim() }
try {
setLoading(true)
const url = isEdit ? `${API}/${id}` : API
const method = isEdit ? 'PUT' : 'POST'
const res = await fetch(url, {
method,
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(payload)
})
if (!res.ok) throw new Error('Request failed')
navigate('/')
} catch (err) {
setError(err.message)
} finally {
setLoading(false)
}
}


return (
<div className="card shadow p-4 mx-auto" style={{ maxWidth: '500px' }}>
<h3 className="mb-3">{isEdit ? 'Edit Contact' : 'Add Contact'}</h3>
{loading ? (
<p>Loading...</p>
) : (
<form onSubmit={handleSubmit}>
<div className="mb-3">
<label className="form-label">Name</label>
<input className="form-control" value={name} onChange={e => setName(e.target.value)} placeholder="Full name" />
</div>


<div className="mb-3">
<label className="form-label">Email</label>
<input className="form-control" value={email} onChange={e => setEmail(e.target.value)} placeholder="email@example.com" />
</div>


<div className="mb-3">
<label className="form-label">Phone</label>
<input className="form-control" value={phone} onChange={e => setPhone(e.target.value)} placeholder="9999999999" />
</div>


<div className="d-flex gap-2">
<button className="btn btn-success" type="submit">{isEdit ? 'Save' : 'Add'}</button>
<button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancel</button>
</div>


{error && <p className="text-danger mt-2">{error}</p>}
</form>
)}
</div>
)
}
