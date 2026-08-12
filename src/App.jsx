import './App.css';
import { useState } from 'react';
import Items from './components/Items';
import Navbar from './components/Navbar';
// import { itemContext } from './itemContext';
import CustomContexProvider from './itemContext';

function App() {
  return (
        <div className='App'>
          <h2>Shopping Cart</h2>
          <CustomContexProvider>
              <Navbar />
              <Items />
          </CustomContexProvider>
        </div>
  );
}
export default App;
