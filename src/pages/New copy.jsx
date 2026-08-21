import { useSearchParams } from 'react-router';

function New() {
    const [searchParams, setSearchParams] = useSearchParams();
    
  const name = searchParams.get("name");
  const age = searchParams.get("age");
  return (
      <div className='New'>
            <h1>New Page</h1>
            <h3>이름 : {name}</h3>
            <h3>나이 : {age}</h3>
      </div>
  )
}

export default New;
