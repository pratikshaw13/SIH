// import logo from './logo.svg';
import './App.css';
import './Navbar.css';
import AuthForm from './AuthForm';
import Slider from './Slider'; 
import { Navbar } from './Navbar';

function App() {
  return(
<div>
  <Slider /> 
  {/* <Navbar/> */}
  <AuthForm/>
</div>
  );
}

export default App;
