const Course=({course})=>{
    let sum=course.parts.reduce((acc, part) => acc + part.exercises, 0)
    return(
      <div>
        <h1>{course.name}</h1>
        <ul>
          {course.parts.map(part=>(<li key={part.id}>{part.name} {part.exercises}</li>))}
          <li><b>Total of {sum} exercises</b></li>
        </ul>
      </div>
    )
}
  export default Course