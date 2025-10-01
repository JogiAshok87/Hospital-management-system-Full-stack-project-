import React, { useState, useEffect } from 'react';
import { getPatients, updatePatient } from '../utils/api';
import { getReports } from '../utils/api';

const DoctorDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [treatment, setTreatment] = useState('');
  const [labReports, setLabReports] = useState([]);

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

  const handleSelectPatient = async (patient) => {
    setSelectedPatient(patient);
    setTreatment(patient.treatment || '');
    try {
      const res = await getReports(patient._id);
      setLabReports(res.data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleUpdateTreatment = async () => {
    try {
      await updatePatient(selectedPatient._id, { ...selectedPatient, treatment });
      fetchPatients();
      alert('Treatment updated');
    } catch (error) {
      console.error('Error updating treatment:', error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Doctor Dashboard</h1>
      <div className="flex">
        <div className="w-1/2 pr-4">
          <h2 className="text-2xl font-semibold mb-4">Patient List</h2>
          <ul className="space-y-2">
            {patients.map((patient) => (
              <li
                key={patient._id}
                className="border border-gray-300 p-4 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSelectPatient(patient)}
              >
                {patient.name} - {patient.age} years old
              </li>
            ))}
          </ul>
        </div>
        <div className="w-1/2 pl-4">
          {selectedPatient && (
            <div>
              <h2 className="text-2xl font-semibold mb-4">Patient Details</h2>
              <p><strong>Name:</strong> {selectedPatient.name}</p>
              <p><strong>Age:</strong> {selectedPatient.age}</p>
              <p><strong>Gender:</strong> {selectedPatient.gender}</p>
              <p><strong>Contact:</strong> {selectedPatient.contact}</p>
              <div className="mt-4">
                <label className="block mb-2 font-semibold">Treatment Notes</label>
                <textarea
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  rows="4"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                />
                <button
                  onClick={handleUpdateTreatment}
                  className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Update Treatment
                </button>
              </div>
              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-2">Lab Reports</h3>
                {labReports.length > 0 ? (
                  <ul className="space-y-2">
                    {labReports.map((report) => (
                      <li key={report._id} className="border border-gray-300 p-2">
                        <p><strong>Test:</strong> {report.testName}</p>
                        <p><strong>Result:</strong> {report.result}</p>
                        <p><strong>Date:</strong> {new Date(report.date).toLocaleDateString()}</p>
                        {report.fileUrl && (
                          <a href={report.fileUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                            View Report
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No lab reports available.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
