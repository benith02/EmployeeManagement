import React, { useEffect, useState } from "react";
import axios from "axios";
import './Style.css';

function EmpList() {
    const [employees, setEmployees] = useState([]);
    const [form, setForm] = useState({ name: "", email: "", department: "" });

    const fetchAll = () => axios.get("http://localhost:8082/employees")
        .then(res => setEmployees(res.data))
        .catch(err => console.error(err));

    useEffect(() => { fetchAll(); }, []);

    const save = (e) => {
        e.preventDefault();
        const api = form.id 
            ? axios.put(`http://localhost:8082/employees/${form.id}`, form)
            : axios.post("http://localhost:8082/employees", form);
        
        api.then(() => {
            setForm({ name: "", email: "", department: "" });
            fetchAll();
        });
    };

    const remove = (id) => {
        if (window.confirm("Delete?")) {
            axios.delete(`http://localhost:8082/employees/${id}`).then(fetchAll);
        }
    };

    return (
        <div className="box">
            <h2>Employee Management</h2>
            <form onSubmit={save} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                <input placeholder="Department" value={form.department} onChange={e => setForm({...form, department: e.target.value})} required />
                <button type="submit">{form.id ? "Update" : "Add"}</button>
                {form.id && <button type="button" onClick={() => setForm({ name: "", email: "", department: "" })}>Cancel</button>}
            </form>

            <table className="table" border="1">
                <thead>
                    <tr><th>ID</th><th>Name</th><th>Email</th><th>Dept</th><th>Actions</th></tr>
                </thead>
                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.id}>
                            <td>{emp.id}</td>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.department}</td>
                            <td>
                                <button onClick={() => setForm(emp)}>Edit</button>
                                <button onClick={() => remove(emp.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                    {employees.length === 0 && <tr><td colSpan="5" style={{textAlign:'center'}}>No employees found.</td></tr>}
                </tbody>
            </table>
        </div>
    );
}

export default EmpList;
