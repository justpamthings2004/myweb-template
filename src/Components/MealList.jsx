import { MealCard } from './MealCard'

export const MealList = ({ meals, onMealClick, onAddToPlan }) => {
    if(!meals.length) return null;
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {
            meals.map(m => (
                <MealCard key={m.idMeal} meal={m} onClick={() => onMealClick(m.idMeal)} onAddToPlan={onAddToPlan}/>
            ))
        }
    </div>
  )
}
