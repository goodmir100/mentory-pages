import {mount} from '../mount';
type CourseDTO={course_id:string;course_title:string;seats_available:number};
type CourseModel={id:string;title:string;seats:number;available:boolean};
function isDTO(value:unknown):value is CourseDTO{
  return typeof value==='object'&&value!==null&&'course_id'in value&&typeof value.course_id==='string'&&'course_title'in value&&typeof value.course_title==='string'&&'seats_available'in value&&typeof value.seats_available==='number'&&Number.isInteger(value.seats_available)&&value.seats_available>=0;
}
export function toModel(dto:CourseDTO):CourseModel{
  return {id:dto.course_id,title:dto.course_title,seats:dto.seats_available,available:dto.seats_available>0};
}
const inputs:unknown[]=[{course_id:'typescript',course_title:'Типизация данных',seats_available:0},{course_id:'next',course_title:'Server rendering',seats_available:8}];
const models=inputs.filter(isDTO).map(toModel);
const unchanged=inputs.filter(isDTO).every(dto=>JSON.stringify(toModel(dto))===JSON.stringify(toModel(dto)))&&JSON.stringify(inputs)==='[{"course_id":"typescript","course_title":"Типизация данных","seats_available":0},{"course_id":"next","course_title":"Server rendering","seats_available":8}]';
mount('07. DTO в модель интерфейса',<><pre>{JSON.stringify(models,null,2)}</pre><p>Повторное преобразование эквивалентно, DTO не изменены: {String(unchanged)}</p><p>Внешние имена полей остаются на границе данных: UI зависит только от внутренней модели и не меняется при смене DTO.</p></>);
