export const Header = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-orange-500 to-emerald-500 text-white rounded-xl h-[400px] flex flex-col justify-center items-center gap-5">
      <div className="flex flex-col gap-5 text-center">
        <h1 className="text-5xl font-bold uppercase md:text-6xl">Meal Category</h1>
        <h2 className="text-2xl md:text-3xl">เมนูอาหารจากหมวดหมู่</h2>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-orange-50 to-transparent" />
    </div>
  )
}
