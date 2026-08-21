function Button({text, type, onClick}) {
    const typeClass = {
        POSITIVE: "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_8px_20px_rgba(79,70,229,0.22)] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(79,70,229,0.3)]",
        NEW: "bg-[rgb(181,214,146)] text-slate-800 shadow-[0_8px_20px_rgba(181,214,146,0.35)] hover:-translate-y-0.5 hover:bg-[rgb(169,204,133)] hover:shadow-[0_12px_26px_rgba(181,214,146,0.45)]",
        NEGATIVE: "bg-rose-50 text-rose-600 ring-1 ring-rose-100 hover:bg-rose-100",
    }[type] ?? "bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md";

    return(
        <button
            className={`cursor-pointer whitespace-nowrap rounded-xl border-0 px-4 py-3 text-sm font-bold transition-all duration-200 outline-none active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 sm:px-5 sm:text-base ${typeClass}`}
            onClick={onClick}
        >
            {text}
        </button>
    )
}

export default Button;
