// src/App.jsx
import { useState } from "react";
import IngredientList from './components/IngredientList/IngredientList';
import BurgerStack from './components/BurgerStack/BurgerStack';
import './App.css';

const App = () => {
  const [burgerStack , setBurgerStack] = useState([]);
  const availableIngredients = [
    { name: 'Kaiser Bun', color: 'saddlebrown' },
    { name: 'Sesame Bun', color: 'sandybrown' },
    { name: 'Gluten Free Bun', color: 'peru' },
    { name: 'Lettuce Wrap', color: 'olivedrab' },
    { name: 'Beef Patty', color: '#3F250B' },
    { name: 'Soy Patty', color: '#3F250B' },
    { name: 'Black Bean Patty', color: '#3F250B' },
    { name: 'Chicken Patty', color: 'burlywood' },
    { name: 'Lettuce', color: 'lawngreen' },
    { name: 'Tomato', color: 'tomato' },
    { name: 'Bacon', color: 'maroon' },
    { name: 'Onion', color: 'lightyellow' },
    { name: 'Cheddar Cheese', color: '#FDE18B' },
    { name: 'Swiss Cheese', color: '#F1E1A8' },
  ];
  const addToBurger = (ingredient) => {
    console.log("Add")
    const newStack = [...burgerStack];
    newStack.push(ingredient);
    setBurgerStack(newStack);
    console.log(newStack);
  }

  const removeFromBurger = (ingredient) => {
  const newStack = [];
  for (let i = 0; i < burgerStack.length; i++) {
    const stackItem = burgerStack[i];
    if (stackItem !== ingredient) {
      newStack.push(stackItem);
    }
  }
  setBurgerStack(newStack);
  };


  return (
    <main>
      <h1>Burger Stacker</h1>
      <section>
      <IngredientList 
      availableIngredients={availableIngredients}
      addToBurger={addToBurger}
       />
      <BurgerStack
      burgerStack={burgerStack}
      removeFromBurger={removeFromBurger}
      />
      </section>
    </main>
  );
};

export default App;
