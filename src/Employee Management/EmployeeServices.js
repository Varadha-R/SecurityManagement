// import axios from "axios";



// const apiClient = axios.create({
//   baseURL: 'https://localhost:7089/api', // Double check protocol (http vs https) and port
//   timeout: 5000, // Optional: add a timeout to avoid hanging requests
// });

// export const employeeService = {

//     createEmployee: async (employeeData) => {
//         try {
//             // Provide the endpoint string as the 1st argument, data as the 2nd
//             const response = await apiClient.post('/employees', employeeData);
//             console.log('Employee created successfully:', response.data);
//             console.log('Full Response Object:', response);
//             console.log('Response Data:', response.message);
//             return response.data;
//         } catch (error) {
//             console.error('Full Error Object:', error);
//             if (error.response) {
//                 console.error('Server responded with:', error.response.status);
//             } else if (error.request) {
//                 console.error('No response received. Check CORS or Server status.');
//             } else {
//                 console.error('Error setting up request:', error.message);
//             }
//             throw error;
//         }
//     },

//     getEmployee: async (getEmployeeAll) => {
//         try{
//      const response = await apiClient.get('/employees', getEmployeeAll);
//      console.log('Employee data fetched successfully:', response.data);
//      return response.data;
//         } catch (error){
//             console.error('Error fetching employee data:', error);
//         }
//     }
// }
