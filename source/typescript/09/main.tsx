import {useState} from 'react';
import type {Course} from '../types';
import {EditForm} from './EditForm';
import {mount} from '../mount';
const initial:Course={id:'react',title:'React-интерфейсы',category:'frontend',seats:12,version:1};
function App(){
  const [course,setCourse]=useState(initial);
  return <><article>Сохранено: {course.title} — {course.seats} мест</article><EditForm course={course} onSave={edit=>setCourse(c=>({...c,...edit}))}/></>;
}
mount('09. Типизированная форма редактирования',<App/>);
