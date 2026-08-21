import { useNavigate } from 'react-router';
import Button from '../components/Button';
import Header from '../components/Header';
import Editor from '../components/Editor';
import { DiaryDispatchContext } from '../App';
import { useContext } from 'react';

function New() {
  const {onCreate} = useContext(DiaryDispatchContext);
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const {date,  emotionId, content} = data;
    onCreate(new Date(date).getTime(), emotionId, content);
    navigate("/", {replace:true}); //뒤로 못가게
  }

  return (
      <div className='New'>
            <Header title={"새 일기 쓰기"}
                    leftChild={
                      <Button onClick={()=>navigate(-1)} text={"< 뒤로 가기"}/>
                    }
             />
             <Editor onSubmit={onSubmit} />      
      </div>
  )
}

export default New;
