export const CategorySelector = ({ categories, value,  onChange }) => (
  <select
    value={value}
    onChange={(e)=> onChange(e.target.value)}
    className="bg-orange-500 border-none text-white font-semibold outline-none"
   >
    <option value="">เลือกหมวดหมู่</option>
    {
        categories.map((cat) => (
            <option key={cat} value={cat}>
                {cat}
            </option>
        ))
    }
  </select>
)