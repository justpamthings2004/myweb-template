export const MealCard = ({ meal, onClick, onAddToPlan }) => (
  <div className="bg-[#fff] shadow hover:shadow-lg rounded overflow-auto text-center">
    <div onClick={onClick} className="cursor-pointer">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-40 object-cover"
      />
      <div className="p-2 font-semibold">{meal.strMeal}</div>
    </div>

    <div className="flex justify-center">
      <button
        onClick={() => onAddToPlan(meal)}
        className="bg-green-600 hover:bg-green-700 font-semibold text-white w-full py-2 px-5 cursor-pointer mb-5 mx-5 rounded-md"
      >
        Add to Weekly Plan
      </button>
    </div>
  </div>
);
