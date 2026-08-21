import {useState, useEffect} from "react"
import { getFormattedDate } from "../util/getFormattedDate";
import { getEmotionList } from "../util/getEmotionList";
import Button from "./Button";
import { useNavigate } from "react-router";
import EmotionItem from "./EmotionItem";


function Editor({initData, onSubmit}) {
    const navigate = useNavigate();
    const [state, setState] = useState({
        date: getFormattedDate(new Date()),
        emotionId: 4,
        content: "",
    });

    useEffect(()=>{
        if(initData) {
            setState({
                ...initData,
                date:getFormattedDate(new Date(parseInt(initData.date)))
            })
        }
    }, [initData])

    const handleGoBack = () => {
        navigate(-1);   //navigate(-1)은 뒤로가기 이동
        // navigate(1), 앞으로가기 이동
        // navigate("/login", {replace: true}); //뒤로가기 못하게 할 때 사용
    }

    const handleSubmit = () => {
        onSubmit(state);
    }

    const handleChangeDate = (e) => {
        setState({
            ...state,
            date: e.target.value,
        });
    };

    const handleChangeContent = (e) => {
        setState({
            ...state,
            content: e.target.value,
        });
    };

    const handleChangeEmotion = (emotionId) => {
        setState({
            ...state,
            emotionId
        });
    }

    return(
        <div className="space-y-5 pt-6">
            <section className="rounded-3xl border border-white bg-white/80 p-5 shadow-[0_10px_35px_rgba(15,23,42,0.06)] sm:p-6">
                <h4 className="mb-4 text-lg font-extrabold tracking-[-0.02em] text-slate-800">오늘의 날짜</h4>
                <div>
                    <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-base font-semibold text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100" type="date" value={state.date} onChange={handleChangeDate} />
                </div>    
            </section>
            <section className="rounded-3xl border border-white bg-white/80 p-5 shadow-[0_10px_35px_rgba(15,23,42,0.06)] sm:p-6">
                <h4 className="mb-4 text-lg font-extrabold tracking-[-0.02em] text-slate-800">오늘의 감정</h4>
                <div className="grid grid-cols-5 gap-2 sm:gap-3">
                    {getEmotionList.map((item) => (
                        <EmotionItem key={item.id} {...item}
                            onClick={handleChangeEmotion}
                            isSelected={String(state.emotionId) === String(item.id)}
                                                        
                        />
                        
                    ))}    
                </div>
            </section>
            <section className="rounded-3xl border border-white bg-white/80 p-5 shadow-[0_10px_35px_rgba(15,23,42,0.06)] sm:p-6">
                <h4 className="mb-4 text-lg font-extrabold tracking-[-0.02em] text-slate-800">오늘의 일기</h4>
                <div>
                    <textarea className="min-h-[220px] w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-base leading-8 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100 box-border sm:p-5 sm:text-lg" placeholder="오늘 하루는 어땠나요? 마음을 편하게 적어보세요."
                              value={state.content}
                              onChange={handleChangeContent}/>
                </div>
            </section>
            <div className="flex items-center justify-between pt-2 [&>button]:min-w-[110px]">
                <Button text={"취소하기"} onClick={handleGoBack} />
                <Button text={"작성완료"} 
                        type={"POSITIVE"}
                        onClick={handleSubmit}/>
            </div>
        </div>
    );
}

export default Editor;
