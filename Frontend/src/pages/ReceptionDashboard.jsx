import React, { useState, useEffect } from 'react';
import { getPatients, createPatient } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const ReceptionDashboard = () => {
  const { logout } = useAuth();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    gender: '',
    contact: '',
  });

  const fetchPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleCreatePatient = async (e) => {
    e.preventDefault();
    try {
      await createPatient(newPatient);
      setNewPatient({ name: '', age: '', gender: '', contact: '' });
      fetchPatients();
    } catch (error) {
      console.error('Error creating patient:', error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Reception Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Register New Patient</h2>
        <form onSubmit={handleCreatePatient} className="space-y-4 max-w-md">
          <input
            type="text"
            placeholder="Name"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={newPatient.name}
            onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Age"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={newPatient.age}
            onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
            required
          />
          <select
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={newPatient.gender}
            onChange={(e) => setNewPatient({ ...newPatient, gender: e.target.value })}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="text"
            placeholder="Contact"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={newPatient.contact}
            onChange={(e) => setNewPatient({ ...newPatient, contact: e.target.value })}
            required
          />
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            Register Patient
          </button>
        </form>
      </div>
      <div>
        <h2 className="text-2xl font-semibold mb-4">Patient List</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2">Name</th>
                <th className="border border-gray-300 px-4 py-2">Age</th>
                <th className="border border-gray-300 px-4 py-2">Gender</th>
                <th className="border border-gray-300 px-4 py-2">Phone</th>
                <th className="border border-gray-300 px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient._id}>
                  <td className="border border-gray-300 px-4 py-2">{patient.name}</td>
                  <td className="border border-gray-300 px-4 py-2">{patient.age}</td>
                  <td className="border border-gray-300 px-4 py-2">{patient.gender}</td>
                  <td className="border border-gray-300 px-4 py-2">{patient.phone}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    <button
                      onClick={() => alert('Edit not allowed for reception role')}
                      className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ReceptionDashboard;
