import {useState} from 'react';
import type {Course} from '../types';
import type {FormEvent} from 'react';
type Draft={title:string;seats:string};
type Errors=Partial<Record<keyof Draft,string>>;
type Edit=Pick<Course,'title'|'seats'>;
const fromCourse=(course:Course):Draft=>({title:course.title,seats:String(course.seats)});
export function EditForm({course,onSave}:{course:Course;onSave:(edit:Edit)=>void}){
  const [draft,setDraft]=useState(()=>fromCourse(course));
  const [errors,setErrors]=useState<Errors>({});
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const title=draft.title.trim(), seats=Number(draft.seats);
    const next:Errors={};
    if(title.length<1||title.length>80)next.title='Название должно содержать 1–80 символов';
    if(!draft.seats.trim()||!Number.isInteger(seats)||seats<0)next.seats='Введите целое число от 0';
    setErrors(next);
    if(Object.keys(next).length===0){onSave({title,seats});setDraft({title,seats:String(seats)});}
  }
  function cancel(){setDraft(fromCourse(course));setErrors({});}
  return <form onSubmit={submit} noValidate><label>Название <input value={draft.title} onChange={e=>{const title=e.currentTarget.value;setDraft(d=>({...d,title}));}}/></label>{errors.title&&<p role="alert">{errors.title}</p>}<label>Места <input inputMode="decimal" value={draft.seats} onChange={e=>{const seats=e.currentTarget.value;setDraft(d=>({...d,seats}));}}/></label>{errors.seats&&<p role="alert">{errors.seats}</p>}<button>Сохранить</button><button type="button" onClick={cancel}>Отмена</button></form>;
}

