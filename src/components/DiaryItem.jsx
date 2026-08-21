import { useNavigate } from 'react-router'
import { getEmotionImgById } from '../util/getEmotionImgById'
import Button from "./Button";
import {memo, useContext} from "react"
import { DiaryDispatchContext } from '../App';


function DiaryItem({id, emotionId, content, date}) {
  const nav = useNavigate();
  const cont = useContext(DiaryDispatchContext);
  const {onDelete} = cont;
  const emotionBackground = {
    1: "bg-gradient-to-br from-emerald-100 to-emerald-200 ring-emerald-200/70",
    2: "bg-gradient-to-br from-lime-100 to-green-200 ring-lime-200/70",
    3: "bg-gradient-to-br from-amber-100 to-yellow-200 ring-amber-200/70",
    4: "bg-gradient-to-br from-orange-100 to-orange-200 ring-orange-200/70",
    5: "bg-gradient-to-br from-rose-100 to-pink-200 ring-rose-200/70",
  }[emotionId];
  
  const goDtail = () => {
    nav(`/diary/${id}`);
  }

   const onClickDelete = () => {
    const result = window.confirm("일기를 정말 삭제할까요?");
    
    if(result) {
      onDelete(id);
      nav("/", {replace:true});
    }
  };  

  return (
      <article className="group grid grid-cols-[84px_minmax(0,1fr)] items-center gap-4 rounded-3xl border border-white bg-white/90 p-4 shadow-[0_10px_35px_rgba(15,23,42,0.07)] ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(79,70,229,0.13)] sm:grid-cols-[104px_minmax(0,1fr)_auto] sm:p-5">
          {/* 이모지 */}
          <button className={`flex h-[84px] w-[84px] cursor-pointer items-center justify-center rounded-2xl border-0 ring-1 transition duration-300 group-hover:scale-[1.03] sm:h-[92px] sm:w-[104px] ${emotionBackground}`} onClick={goDtail}>
            <img className="h-14 w-14 object-contain sm:h-16 sm:w-16" alt={`emotion${emotionId}`} src={getEmotionImgById(emotionId)}/> 
          </button>
          {/* 날짜, 콘텐츠 */}
          <button className="flex min-h-20 min-w-0 cursor-pointer flex-col justify-center border-0 bg-transparent text-left" onClick={goDtail}>
              <div className="text-base font-extrabold tracking-[-0.02em] text-slate-800 sm:text-xl">
                  {new Date(parseInt(date)).toLocaleDateString()}
              </div>
              <div className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500 sm:text-base">
                  {content}
              </div>
          </button>
          {/* 수정하기 버튼 */}
          <div className="col-span-2 flex items-center justify-end gap-2 border-t border-slate-100 pt-3 sm:col-span-1 sm:flex-col sm:border-0 sm:pt-0 [&>button]:flex-1 sm:[&>button]:w-full">
              <Button text="수정하기" onClick={()=>nav(`/edit/${id}`)}/>
              <Button text={"삭제하기"}
                      type="NEGATIVE"
                      onClick={onClickDelete} />
          </div>
      </article>
  )
}

export default memo(DiaryItem); //변동되지 않는 이상 못건드리게
