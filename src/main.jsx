
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Login from './UseContext/Login.jsx'
import { store } from './Redux/store.js'
import { Provider } from 'react-redux'
import Methods from './Api Connection/Methods.jsx'
import UseState from './Hooks/UseState.jsx'
import UseEffect from './Hooks/UseEffect.jsx'
import Controlled from './Controlled and Uncontrolled/Controlled.jsx'
import Uncontolled from './Controlled and Uncontrolled/Uncontolled.jsx'
// import EmployeeManagement from './Employee Management/EmployeeManagement.jsx'
// import { employeeService } from './Employee Management/EmployeeServices.js'
import SecurityDashboard from './OrderTracking/SecurityDashboard.jsx'


createRoot(document.getElementById('root')).render(
  <SecurityDashboard/>
  // <EmployeeManagement/>
  // <UseState/>
//  <UseEffect/>
//<Controlled/>
//<Uncontolled/>
  // <Provider store={store}>
  //   <App/>
  //   <Login/>
  // </Provider>
)
