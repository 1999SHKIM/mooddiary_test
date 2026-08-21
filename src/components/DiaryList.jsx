import Button from './Button'
import DiaryItem from './DiaryItem';
import {useState} from "react";
import { useNavigate } from 'react-router';

const sortOptionList = [
    {value: "latest", name : "최신순"},
    {value: "oldest", name : "오래된 순"},
];

function DiaryList({data}) {
  const [sortType, setSortType] = useState("latest");
  // const [sortedData, setSortedData] = useState([]);

  const nav = useNavigate();

  const onChangeSortType = (e) => {
    setSortType(e.target.value);
  }

  const onClickNew = () => {
      nav("/new");
  }

  const getSortedData = () => {
    return [...data].sort((a, b) => {
      const dateDifference = Number(a.date) - Number(b.date);
      const idDifference = Number(a.id) - Number(b.id);

      if(sortType === "latest") {
        return dateDifference === 0 ? -idDifference : -dateDifference;
      }

      return dateDifference === 0 ? idDifference : dateDifference;
    });
  }
  
  const sortedData = getSortedData();

  return (
      <div className="pt-6">
         <div className="mb-6 flex items-center gap-3 rounded-2xl border border-white bg-white/70 p-2 shadow-[0_10px_35px_rgba(15,23,42,0.06)] backdrop-blur">
            <div className="relative shrink-0">
                <select className="h-12 cursor-pointer appearance-none rounded-xl border-0 bg-slate-100 py-0 pr-10 pl-4 text-sm font-bold text-slate-700 outline-none transition focus:ring-2 focus:ring-violet-400 sm:text-base" value={sortType} onChange={onChangeSortType}>    
                    {sortOptionList.map((item, idx) => 
                        <option key={idx} value={item.value}>{item.name}</option>)}
                </select>
                <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm text-slate-400">⌄</span>
            </div>
            <div className="grow [&>button]:w-full">
                <Button type="NEW" text={"새 일기 쓰기"} onClick={onClickNew}/>
            </div>
         </div>
         <div className="space-y-4">
              {sortedData.map((item) => (
                <DiaryItem key={item.id} {...item} />
              ))}
              {sortedData.length === 0 && (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 px-6 py-16 text-center">
                  <div className="mb-3 text-4xl">✍️</div>
                  <p className="font-bold text-slate-700">아직 작성된 일기가 없어요</p>
                  <p className="mt-1 text-sm text-slate-400">오늘의 기분을 첫 번째 기록으로 남겨보세요.</p>
                </div>
              )}
         </div>
      </div>
  )
}

export default DiaryList;
