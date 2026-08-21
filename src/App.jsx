import {Routes, Route} from "react-router"
import Home from './pages/Home'
import New from './pages/New'
import Notfound from './pages/Notfound'
import Diary from './pages/Diary'
import Edit from './pages/Edit'

import { useReducer, useRef, useState, createContext, useEffect } from 'react'


const reducer = (state, action) => {
  switch(action.type){
        
    case "INIT" :
      return action.data; //mount되는 시점에 mockdata로 초기화
    
      case "CREATE" : {
        const newState = [action.data, ...state];
        localStorage.setItem("diary", JSON.stringify(newState));
        return newState;
        
    }
      case "UPDATE" : {
      const newState = state.map((item) =>
              String(item.id) === String(action.data.id)
              ? action.data
              : item);
      localStorage.setItem("diary", JSON.stringify(newState));
      return newState;
       
    }  
    case "DELETE" : {
      const newState = state.filter((item) =>
              String(item.id) !== String(action.data.id));
      localStorage.setItem("diary", JSON.stringify(newState));
      return newState;
    }    
    default :
        return state;

  }
  
}

export const DiaryStateContext = createContext();
export const DiaryDispatchContext = createContext();

// const mockData = [{
//   id : 0,
//   date : new Date().getTime(),
//   content : "ddddd",
//   emotionId : 1,
// }]


function App() {
  const [isDataLoaded, setDataLoaded] = useState(false);

  const [data, dispatch] = useReducer(reducer, []);
  const idRef = useRef(4);

  // localStorage.setItem("test", "즐거운 시간");
  // localStorage.setItem("test", 3);
  // localStorage.setItem("test2", {name : "홍길동"});
  
  // console.log(localStorage.getItem("test"));
  // console.log(localStorage.getItem("test3"));
  // localStorage.removeItem("test");
  // localStorage.setItem("test3", JSON.stringify({name : "홍길동"}));
  // const testData = localStorage.getItem("test3");
  // const parsedData = JSON.parse(testData);
  // console.log(parsedData);




  useEffect(()=> {
    const rawData = localStorage.getItem("diary");
    if(!rawData) { //가져온 데이터 없으면 useEffect를 빠져나감
      setDataLoaded(true);
      return;
    }

    const localData = JSON.parse(rawData);
    if(localData.length === 0) {
      setDataLoaded(true);
      return;
    }

    localData.sort((a, b) => Number(b.id) - Number(a.id));
    idRef.current = localData[0].id + 1;
    

    dispatch({
      type: "INIT",
      data: localData
    });
    setDataLoaded(true);
  }, []);

  const onCreate = (date, emotionId, content) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current,
        date,
        emotionId,
        content,
      },
    });
    idRef.current += 1;
  };

  const onUpdate = (id, date, emotionId, content) => {
      dispatch({
        type: "UPDATE",
        data: {
          id,
          date,
          emotionId,
          content,
        },
      });
  }

  const onDelete = (id) => {
      dispatch({
        type: "DELETE",
        data: {
          id,
        },
      });
  }


  if(!isDataLoaded) {
    return <div>데이터를 불러오는 중입니다.</div>
  }else {
  return (
      <div className="mx-auto min-h-screen w-full max-w-[720px] border-x border-white/70 bg-white/85 px-4 pb-12 shadow-[0_24px_80px_rgba(79,70,229,0.12)] backdrop-blur-xl box-border sm:px-8">
        <DiaryStateContext.Provider value={data} >
          <DiaryDispatchContext.Provider value={{onCreate, onUpdate, onDelete}} >
            
            <Routes> {/*Page이동 관리 영역*/}
              <Route path="/" element={<Home />} />
              <Route path="/new" element={<New />} />
              <Route path="/diary/:id" element={<Diary />} />
              <Route path="/edit/:id" element={<Edit />} />
              <Route path="*" element={<Notfound />} />
            </Routes>
          
          </DiaryDispatchContext.Provider>
        </DiaryStateContext.Provider>
      </div>
  )
}
}

export default App
