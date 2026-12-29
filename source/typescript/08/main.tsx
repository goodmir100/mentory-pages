import {useState} from 'react';
import valid from '../courses.json';
import invalid from '../invalid-courses.json';
import {validateCourses} from './validate';
import {mount} from '../mount';
function App(){
  const [fixture,setFixture]=useState<'valid'|'invalid'>('valid');
  const input:unknown=fixture==='valid'?valid:invalid;
  const result=validateCourses(input);
  return <><button onClick={()=>setFixture('valid')}>courses.json</button><button onClick={()=>setFixture('invalid')}>invalid-courses.json</button>{result.ok?<pre>{JSON.stringify(result.data,null,2)}</pre>:<p role="alert">{result.path}: {result.message}</p>}</>;
}
mount('08. Runtime-проверка внешних данных',<App/>);
