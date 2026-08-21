import { getEmotionList } from '../util/getEmotionList';

function Viewer({emotionId, content}) {
  const emotionItem = getEmotionList.find((item) => String(item.id) === String(emotionId));
  const emotionBackground = {
    1: "from-emerald-400 to-teal-500 shadow-emerald-200/60",
    2: "from-lime-400 to-green-500 shadow-lime-200/60",
    3: "from-amber-300 to-yellow-500 shadow-amber-200/60",
    4: "from-orange-400 to-amber-500 shadow-orange-200/60",
    5: "from-rose-400 to-pink-500 shadow-rose-200/60",
  }[emotionId];

  return (
      <div className="space-y-5 pt-6">
        <section className="flex w-full flex-col items-center rounded-3xl border border-white bg-white/80 p-6 text-center shadow-[0_10px_35px_rgba(15,23,42,0.06)] sm:p-8">
        
          <h4 className="mb-5 text-lg font-extrabold tracking-[-0.02em] text-slate-800">오늘의 감정</h4>
          <div className={`flex h-[220px] w-full max-w-[280px] flex-col items-center justify-center gap-4 rounded-[32px] bg-gradient-to-br text-xl font-extrabold text-white shadow-[0_18px_45px] ${emotionBackground}`}>
            <img className="h-28 w-28 object-contain drop-shadow-md" src={emotionItem.img} alt={emotionItem.name} />
            <div>{emotionItem.name}</div>
          </div>
        </section>  
        
        <section className="flex w-full flex-col items-center rounded-3xl border border-white bg-white/80 p-6 text-center shadow-[0_10px_35px_rgba(15,23,42,0.06)] sm:p-8">
          <h4 className="mb-5 text-lg font-extrabold tracking-[-0.02em] text-slate-800">오늘의 일기</h4>
          <div className="w-full rounded-2xl bg-slate-50 ring-1 ring-slate-100 [overflow-wrap:break-word] [word-break:keep-all]">
            <p className="min-h-[180px] p-5 text-left text-base leading-8 font-normal text-slate-600 sm:p-6 sm:text-lg sm:leading-9">{content}</p>
          </div>
        </section>   
      </div>
  )
}

export default Viewer;
