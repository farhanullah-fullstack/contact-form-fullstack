import { useEffect, useState } from "react";

export default function App() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);
  const [address, setAddress] = useState('');

  const [records, setRecords] = useState([]);
  const [editId, setEditId] = useState(null);


  useEffect(() => {
    fetch('https://contact-form-backend-w897.onrender.com/record')
      .then(resp => resp.json())
      .then(data => setRecords(data))
  }, []);


  const handleEdit = async (r) => {
    setEditId(r._id);
    setName(r.name);
    setEmail(r.email);
    setAge(r.age);
    setAddress(r.address)

  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    // check if fields are empty
    if (!name || !email || !age || !address) {
      alert("Please fill in all fields!");
      return; // stop here
    }

    // check if name and email already exists
    const duplicate = records.find(
      (r) => r.name === name && r.email === email
    );
    if (duplicate) {
      alert('The name and email is already exist');
      return; // stop
    }

    const url = editId
      ? `https://contact-form-backend-w897.onrender.com/record/${editId}`
      : `https://contact-form-backend-w897.onrender.com/record`;
    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, address, email}),
    });


    setEditId(null);
    setName('');
    setEmail('');
    setAge('');
    setAddress('');


    fetch('https://contact-form-backend-w897.onrender.com/record',)
      .then(resp => resp.json())
      .then(data => setRecords(data))
  };



  const handleDelete = async (id) => {

     const confirm = window.confirm("Are you sure you want to delete?");
     if(!confirm)
      return;  // stop if user clicks Cancel
     
    await fetch(`https://contact-form-backend-w897.onrender.com/record/${id}`, {
      method: "DELETE",
    });
    setRecords(records.filter((r) => r._id !== id));
  }

  return (
    <div>
      <h2>Contact Form</h2>
      <label>Name</label><br></br>

      <input type="text" placeholder="Enter name"
        value={name} required
        onChange={(e) => setName(e.target.value)} />
      <br></br>

      <label>Age</label><br></br>

      <input type="text" placeholder="Enter age"
        value={age} required
        onChange={(e) => setAge(e.target.value)} />
      <br></br>

      <label>Address</label><br></br>

      <input type="text" placeholder="Enter address"
        value={address} required
        onChange={(e) => setAddress(e.target.value)} />
      <br></br>

      <label>Email</label><br></br>
      <input type="text"
        placeholder="Enter email"
        value={email} required
        onChange={(e) => setEmail(e.target.value)} />

      <div className="button">
        <br></br>
        <button onClick={handleSubmit}>Submit</button>
      </div>


      {records.map((r) => (
        <div key={r._id} className="record-item">
          <div className="record-text">
            <p><strong>Name:</strong> <span>{r.name}</span></p>
            <p><strong>Age:</strong> <span>{r.age}</span></p>
            <p><strong>Address:</strong> <span>{r.address}</span></p>
            <p><strong>Email:</strong> <span>{r.email}</span></p>

          </div>
          <div className="buttons-container">
            <button className="record-button" onClick={() => handleEdit(r)}>Edit</button>
            <button className="record-button" onClick={() => handleDelete(r._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>

  )
}