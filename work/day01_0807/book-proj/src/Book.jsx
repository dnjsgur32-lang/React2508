function Book(props) {
 return (
    <div>
    <h1>이 책의 이름은 {props.name}</h1>
    <h2>이 책은 {props.total}p로 이루어져있다.</h2>    
</div>
 )
}
export default Book;