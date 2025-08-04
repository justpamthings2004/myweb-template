import { useEffect, useState } from "react";
import "./App.css";
import { Header } from "./Components/Header";
import { CategorySelector } from "./Components/CategorySelector";
import { MealList } from "./Components/MealList";
import { MealDetailModal } from "./Components/MealDetailModal";

function App() {
  const [categories, setCategories] = useState([]); //setCategories เก็บหมวดหมู่ของอาหารที่ดึงมาจาก api
  const [selectedCategory, setSelectedCategory] = useState(""); 
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCategory() {
      try {
        const res = await fetch(
          "https://www.themealdb.com/api/json/v1/1/list.php?c=list"
        );
        const data = await res.json();
        setCategories(data.meals.map((m) => m.strCategory));
      } catch (e) {
        setError("เกิดข้อผิดพลาด");
      }
    }
    fetchCategory();
  }, []);

  useEffect(() => {
    if (!selectedCategory) return;
    async function fetchMeals() {
      setLoading(true);
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`
        );
        const data = await res.json();
        setMeals(data.meals);
        console.log(data.meals);
      } catch (e) {
        setError("เกิดข้อผิดพลาด");
      } finally {
        setLoading(false);
      }
    }
    fetchMeals();
  }, [selectedCategory]);

  const handleSelectCategory = (cat) => { //cat คือหมวดหมู่ที่ผู้ใช้เลือกเช่น Seafood หรือ beef 
    setSelectedCategory(cat); //บันทึกค่าหมวดหมู่ที่เลือกไว้ใน selectedCategory (ซึ่งเป็น state)
    setSelectedMeal(null);
  };

  async function handleMealClick(idMeal) {
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`
      );
      const data = await res.json();
      setSelectedMeal(data.meals[0]);
    } catch (e) {
      setError("เกิดข้อผิดพลาด");
    } finally {
      setLoading(false);
    }
  }
    const [weeklyPlan, setWeeklyPlan] = useState(() => {
    const saved = localStorage.getItem("WeeklyPlan")
    return saved ? JSON.parse(saved) : {
      Monday: null,
      Tuesday: null,
      Wednesday: null,
      Thursday: null,
      Friday: null,
      Saturday: null,
      Sunday: null
    }
  });

  useEffect(() => {
    localStorage.setItem("weeklyPlan", JSON.stringify(weeklyPlan));
  }, [weeklyPlan])

  const [selectMealToPlan, setSelectMealToPlan] = useState(null);

  const handleAddToWeeklyPlan = (meal) => {
   setSelectMealToPlan(meal); 
  }

  return (
    <>
      <Header />
      <div className="p-4 max-w-5xl mx-auto">
        <CategorySelector
          categories={categories}
          value={selectedCategory}
          onChange={handleSelectCategory}
        />
        {loading && <p className="mt-4 animate-pulse">Loading...</p>}
        {error && <p className="mt-4 text-red-500">{error}</p>}

        <MealList meals={meals} onMealClick={handleMealClick} onAddToPlan={handleAddToWeeklyPlan}  />
        {selectedMeal && (
          <MealDetailModal
            meal={selectedMeal}
            onClose={() => setSelectedMeal(null)}
          />
        )}
        {
          selectMealToPlan && (
            <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
              <div className="bg-white p-4 rounded-lg w-[90%] max-w-md text-center">
                <h2 className="text-lg font-bold mb-4">
                  เพิ่ม "{selectMealToPlan.strMeal}" ลงวันไหน? 
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {
                    Object.keys(weeklyPlan).map((day) => (
                      <button
                      key={day}
                      onClick={() => {
                        setWeeklyPlan((prev) => ({
                          ...prev,
                          [day]: selectMealToPlan
                        }));
                        setSelectMealToPlan(null);
                      }}
                        className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
                      >
                        {day}
                      </button>
                    ))
                  }
                </div>
                <button
                  className="mt-4 text-red-500 underline"
                  onClick={() => setSelectMealToPlan(null)}
                  >
                  ยกเลิก
              </button>
              </div>
            </div>
          )
        }
      </div>
    </>
  );
}

export default App;
