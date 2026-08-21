import {memo} from "react"

function EmotionItem({id, img, name, onClick, isSelected}) {
  const selectedClass = {
    1: "bg-emerald-500 shadow-emerald-200",
    2: "bg-lime-500 shadow-lime-200",
    3: "bg-amber-400 shadow-amber-200",
    4: "bg-orange-500 shadow-orange-200",
    5: "bg-rose-500 shadow-rose-200",
  }[id];
  
  const handleOnClick = () => {
      onClick(id);
  }
  
  return (
      <button type="button" className={`flex min-w-0 cursor-pointer flex-col items-center justify-center rounded-2xl border-0 px-1 py-3 text-center transition-all duration-200 sm:p-4 ${isSelected ? `${selectedClass} -translate-y-1 text-white shadow-lg ring-2 ring-white ring-offset-2` : "bg-slate-100 text-slate-500 hover:-translate-y-0.5 hover:bg-slate-200"}`} onClick={handleOnClick}>
        <img className="mb-2 h-9 w-9 object-contain sm:h-12 sm:w-12" alt={`emotion${id}`} src={img} />
        <span className="truncate text-[11px] font-bold sm:text-sm">{name}</span>
        
      </button>
  )
}

export default memo(EmotionItem);
