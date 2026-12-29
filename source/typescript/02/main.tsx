import {useState} from 'react';
import type {ChangeEvent,FormEvent} from 'react';
import {mount} from '../mount';
import type {Course} from '../types';
const initial:Course={id:'react',title:'React-интерфейсы',category:'frontend',seats:12,version:1};
function App(){
  const [course,setCourse]=useState(initial);
  const [title,setTitle]=useState(course.title);
  const [seats,setSeats]=useState(String(course.seats));
  const [error,setError]=useState('');
  function changeTitle(e:ChangeEvent<HTMLInputElement>){setTitle(e.currentTarget.value)}
  function changeSeats(e:ChangeEvent<HTMLInputElement>){setSeats(e.currentTarget.value)}
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const n=Number(seats);
    if(!title.trim()||!seats.trim()||!Number.isInteger(n)||n<0){setError('Введите название и целое число мест от 0.');return;}
    setCourse({...course,title:title.trim(),seats:n});setError('');
  }
  return <><article>Сохранено: {course.title} — {course.seats} мест</article><form onSubmit={submit} noValidate><label>Название <input value={title} onChange={changeTitle}/></label><label>Места <input inputMode="decimal" value={seats} onChange={changeSeats}/></label><button>Сохранить</button>{error&&<p role="alert">{error}</p>}</form></>;
}
mount('02. События и значения формы',<App/>);
