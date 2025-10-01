import React, { useState, useEffect } from 'react';
import { getPatients, uploadReport } from '../utils/api';

const LabDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [testName, setTestName] = useState('');
  const [result, setResult] = useState('');
  const [file, setFile] = useState(null);

  const fetchPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedPatient || !testName || !result) return;

    const formData = new FormData();
    formData.append('patientId', selectedPatient);
    formData.append('testName', testName);
    formData.append('result', result);
    if (file) formData.append('file', file);

    try {
      await uploadReport(formData);
      alert('Report uploaded successfully');
      setSelectedPatient('');
      setTestName('');
      setResult('');
      setFile(null);
    } catch (error) {
      console.error('Error uploading report:', error);
      alert('Failed to upload report');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Lab Dashboard</h1>
      <div className="max-w-md">
        <h2 className="text-2xl font-semibold mb-4">Upload Lab Report</h2>
        <form onSubmit={handleUpload} className="space-y-4">
          <select
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            required
          >
            <option value="">Select Patient</option>
            {patients.map((patient) => (
              <option key={patient._id} value={patient._id}>
                {patient.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Test Name"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={testName}
            onChange={(e) => setTestName(e.target.value)}
            required
          />
          <textarea
            placeholder="Result"
            className="w-full border border-gray-300 rounded px-3 py-2"
            rows="3"
            value={result}
            onChange={(e) => setResult(e.target.value)}
            required
          />
          <input
            type="file"
            className="w-full border border-gray-300 rounded px-3 py-2"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
          >
            Upload Report
          </button>
        </form>
      </div>
    </div>
  );
};

export default LabDashboard;
