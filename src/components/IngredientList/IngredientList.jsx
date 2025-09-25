// src/components/IngredientList/IngredientList.jsx

const IngredientList = ({availableIngredients, addToBurger}) => {
  return <ul>
    {/* I got a error stating "Each child in a list should have a unique "
        So I made ingredient name as a Key because it doesn't change
    */}
    {availableIngredients.map((ingredient) => 
    <li key ={ingredient.name}   style={{ backgroundColor: ingredient.color }}>
      {ingredient.name}
      <button type="button" onClick={()=> addToBurger(ingredient) }>+</button>
    </li>
    )}
  </ul>;
};

export default IngredientList;
