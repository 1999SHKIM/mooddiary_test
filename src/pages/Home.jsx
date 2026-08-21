import Header from '../components/Header';
import DiaryList from '../components/DiaryList';
import Button from '../components/Button';
import {useState, useContext, useEffect} from "react";
import { DiaryStateContext } from "../App";
import { getMonthRangeDate } from '../util/getMonthRangeDate';


function Home() {
   const data = useContext(DiaryStateContext);

  const [pivotDate, setPivotDate] = useState(new Date());
  const [filteredData, setFilteredData] = useState([]);

  const headerTitle = `${pivotDate.getFullYear()}년 ${pivotDate.getMonth()+1}월`;


  const onDecreaseMonth = () => {
      setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth()-1))
  }

  const onIncreaseMonth = () => {
      setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth()+1))
  }

  useEffect(() => {
      if(data.length>=1) {
         const {beginTimeStamp, endTimeStamp} = getMonthRangeDate(pivotDate);
         setFilteredData(
            data.filter((item)=> (
               beginTimeStamp <= item.date && item.date <= endTimeStamp
            ))
         );
      }else {
         setFilteredData([]);
      }

  }, [data, pivotDate])
   
  
  return (
      <div className='Home'>
         <Header title={headerTitle}
                  leftChild={<Button text={"<"} onClick={onDecreaseMonth} />}
                  rightChild={<Button text={">"} onClick={onIncreaseMonth} />}
                  />
         <DiaryList data={filteredData}/>


      </div>
  )
}

export default Home;