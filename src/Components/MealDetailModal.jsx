export const MealDetailModal = ({ meal, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-12 z-50">
      <div className="bg-[#fff] rounded-lg w-11/12 md:w-2/3 max-h-[90vh] overflow-y-auto p-4 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 px-3 py-1 bg-red-500 text-white rounded"
        >
          x
        </button>
        <h2 className="text-2xl font-bold mb-4">{meal.strMeal}</h2>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full rounded mb-4"
        />
        <p className="mb-2">
          <strong>Category:</strong> {meal.strCategory}
        </p>
        <p className="mb-2">
          <strong>Area :</strong> {meal.strArea}
        </p>
        <p className="whitespace-pre-line">{meal.strInstructions}</p>
        {meal.strYoutube && (
          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4 text-blue-600 underline"
          >
            ดูวิธีืทำ (Youtube)
          </a>
        )}
      </div>
    </div>
  );
};
