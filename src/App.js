import { type } from '@testing-library/user-event/dist/type';
import './App.css';
import { addToCart } from './redux/action';
import { useDispatch } from 'react-redux';


function App() {

  const dispatch = useDispatch()
  const product ={
    name: "Shahbaz Aslam",
    id: "3520131694983",
    email: "zunnurainbuilders@gmail.com",
    phone: "00923444465865",
    password:"Shahbaz@7"
  }
  return (
    <div className="App">
      <h1>Qaisar Miraj Law & Tax Consultant</h1>
      <button onClick={() => dispatch(addToCart(product))}>Add To Cart</button>
    </div>
  );
}

export default App;
