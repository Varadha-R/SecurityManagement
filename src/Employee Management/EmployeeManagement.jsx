// import React from 'react'
// import { useState , useEffect} from 'react'
// import './EmployeeManagement.css' 
// import { employeeService } from './EmployeeServices.js'

// const EmployeeManagement = () => {
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [showForm, setShowForm] = useState(false);
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     department: '',
//     dateOfJoined: new Date().toISOString(),
//     isActive: true,
//   });
//    const resetForm = () => {
//     setFormData({
//       firstName: '',
//       lastName: '',
//       email: '',
//       department: '',
//       dateOfJoined: new Date().toISOString(),
//       isActive: true
//     });
    
//   };

//  useEffect(() => {
//     const fetchEmployees = async () => {
//       try {
//         const employeeData = await employeeService.getEmployee();
//         setEmployees(employeeData);
//       } catch (error) {
//         console.error('Error fetching employee data:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchEmployees();
//   }, []); 

//   const handleInputChange = async (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const newEmployee = {
//         ...formData,
//         id:crypto.randomUUID(),
//       };
//       await employeeService.createEmployee(newEmployee);
//       setShowForm(false);
//     }
//     catch (error) {
//       console.error('Error creating employee:', error);
//     }
//   }

//   return (
//     <div className="container mt-4">
//     <div className='header-container'>
//       <h1 className='page-title'>
//        <i className="bi bi-people-fill me-2"></i>
//           Employee Management
//           </h1>
//               <button 
//           className="btn btn-primary btn-lg"
//           onClick={() => {
//             resetForm();
//             setShowForm(true);
//           }}
//         >
//           <i className="bi bi-plus-circle me-2"></i>
//           Add New Employee
//         </button>

//    {/* Employee Form Modal */}
//       {showForm && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h3 className="modal-title">
//                  Add New Employee
//               </h3>
//               <button 
//                 className="close-btn"
//                 onClick={() => {
//                   setShowForm(false);
//                   resetForm();
//                 }}
//               >
//                 ×
//               </button>
//             </div>
//             <form onSubmit={handleSubmit}>
//               <div className="form-grid">
//                 <div className="form-group">
//                   <label>First Name *</label>
//                   <input
//                     type="text"
//                     name="firstName"
//                     value={formData.firstName}
//                     onChange={handleInputChange}
//                     required
//                     className="form-control"
//                     placeholder="Enter first name"
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label>Last Name *</label>
//                   <input
//                     type="text"
//                     name="lastName"
//                     value={formData.lastName}
//                     onChange={handleInputChange}
//                     required
//                     className="form-control"
//                     placeholder="Enter last name"
//                   />
//                 </div>
//                 <div className="form-group full-width">
//                   <label>Email *</label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     required
//                     className="form-control"
//                     placeholder="user@example.com"
//                   />
//                 </div>
//                 <div className="form-group full-width">
//                   <label>Department</label>
//                   <select
//                     name="department"
//                     value={formData.department}
//                     onChange={handleInputChange}
//                     className="form-control"
//                   >
//                     <option value="">Select Department</option>
//                     <option value="Engineering">Engineering</option>
//                     <option value="Marketing">Marketing</option>
//                     <option value="Sales">Sales</option>
//                     <option value="HR">Human Resources</option>
//                     <option value="Finance">Finance</option>
//                     <option value="IT">IT</option>
//                   </select>
//                 </div>
//                 <div className="form-group">
//                   <label>Date Joined</label>
//                   <input
//                     type="date"
//                     name="dateOfJoined"
//                     value={formData.dateOfJoined.split('T')[0]}
//                     onChange={handleInputChange}
//                     className="form-control"
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label>Status</label>
//                   <div className="checkbox-wrapper">
//                     <input
//                       type="checkbox"
//                       name="isActive"
//                       checked={formData.isActive}
//                       onChange={handleInputChange}
//                       className="form-check-input"
//                     />
//                     <label className="form-check-label ms-2">Active</label>
//                   </div>
//                 </div>
//               </div>
//               <div className="modal-footer">
//                 <button 
//                   type="button" 
//                   className="btn btn-secondary"
//                   onClick={() => {
//                     setShowForm(false);
//                     resetForm();
//                   }}
//                 >
//                   Cancel
//                 </button>
//                 <button 
//                   type="submit" 
//                   className="btn btn-primary"
                
//                 >
                 
//                   Create Employee
//                 </button>
//               </div>
//             </form>
//             </div>
//           </div>
//         )}              

//     </div>
      
//     </div>
//   )
// }

// export default EmployeeManagement
