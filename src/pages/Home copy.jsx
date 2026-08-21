import Header from '../components/Header';
import DiaryList from '../components/DiaryList';
import Button from '../components/Button';
import Editor from '../components/Editor';

function Home() {
  

  return (
      <div className='Home'>
         
          <Header title={"Home"}
          leftChild={
            <Button type="POSITIVE" text={"<"}
             onClick={()=> {
                alert("POSITIVE Button");
             }}
             />
          }
          rightChild={
            <Button type="NEGATIVE" text={">"}
             onClick={()=> {
                alert("NEAGATIVE Button");
             }}
             />
          }
          />
          <DiaryList />
          <div>
            <Editor initData={{
               date:new Date().getTime(),
            emotionId: 1,
         content: "작성했떤 일기"}} onSubmit={() => {
               alert("작성 완료 버튼 클릭");
            }} />
          </div>


      </div>
  )
}

export default Home;
