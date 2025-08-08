import Book from './Book'

function Library() {
  return (
     <div>
        <Book name="오늘 123만나는 리액트" total={200}></Book>
        <Book name="오늘123 만나는 node" total={50}></Book>
        <Book name="오늘 123 만나는 DOS" total={1000}></Book>
      </div>
  );
}

export default Library