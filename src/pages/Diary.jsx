import { useNavigate, useParams } from 'react-router';
import useDiary from '../hooks/useDiary';
import Header from '../components/Header';
import Button from '../components/Button';
import Viewer from "../components/Viewer";
import {getFormattedDate} from '../util/getFormattedDate';


function Diary() {
  const {id} = useParams();
  const data = useDiary(id);

  const navigate = useNavigate();
  
  
  if(!data) {
      return <div>일기를 불러오고 있습니다.</div>
  }else{
      const {date, emotionId, content} = data;
      const title = `${getFormattedDate(new Date(Number(date)))} 기록`;

      return (
      <div className='Diary'>
            <Header title={title}
                     leftChild={<Button text={"<뒤로가기"} onClick={()=>navigate(-1)}/>}
                     rightChild={<Button text={"수정하기"} onClick={()=> navigate(`/edit/${id}`)}/>} />

            <Viewer emotionId={emotionId} content={content} />
      </div>
  )
  }
  
  
}

export default Diary;
