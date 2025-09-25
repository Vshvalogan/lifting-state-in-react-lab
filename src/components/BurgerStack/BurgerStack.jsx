
const BurgerStack = ({ burgerStack, removeFromBurger }) => {
  return (
    <ul>
      {burgerStack.map((ingredient) => (
        <li style={{ backgroundColor: ingredient.color }}>
          {ingredient.name}
          <button type="button" onClick={() => removeFromBurger(ingredient)}>
            X
          </button>
        </li>
      ))}
    </ul>
  );
};

export default BurgerStack;
