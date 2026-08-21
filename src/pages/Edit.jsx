import { useNavigate, useParams } from 'react-router';
import useDiary from '../hooks/useDiary';
import Header from '../components/Header';
import Button from '../components/Button';
import Editor from '../components/Editor';
import { DiaryDispatchContext } from '../App';
import { useContext } from 'react';


function Edit() {
  const {onUpdate, onDelete} = useContext(DiaryDispatchContext);
  const {id} = useParams();
  const data = useDiary(id);
  const navigate = useNavigate();

  const onClickDelete = () => {
    const result = window.confirm("일기를 정말 삭제할까요?");
    
    if(result) {
      onDelete(id);
      navigate("/", {replace:true});
    }
  };

  const onSubmit = (data) => {
    if(window.confirm("일기를 수정할까요?")) {
      const {date, content, emotionId} = data;
      onUpdate(
        id,
        new Date(date).getTime(),
        emotionId,
        content);
      navigate("/", {replace:true});
    }
  };

  // const {id} =useParams();
  

  return (
      <div className='Edit'>
          <Header title={"일기 수정하기"}
                  leftChild={
                    <Button text={"< 뒤로가기"} onClick={()=>navigate(-1)}/>
                  }
                  rightChild={<Button text={"삭제하기"}
                                       type="NEGATIVE"
                                       onClick={onClickDelete} />}    
        />
        <Editor initData={data} onSubmit={onSubmit}/>
      </div>
  )
}

export default Edit;
