import { useParams } from 'react-router';

function Edit() {
  const param = useParams();
  console.log(param);

  // const {id} =useParams();
  

  return (
      <div className='Edit'>
            <h1>Edit page</h1>
            <h2>{param.id}번 내용 출력</h2>
      </div>
  )
}

export default Edit;
