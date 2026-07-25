import React from "react";
import "./App.css";

export const books = [
  { id: 101, bname: "Master React", price: 670 },
  { id: 102, bname: "Deep Dive into Angular 11", price: 800 },
  { id: 103, bname: "Mongo Essentials", price: 450 }
];

function App() {

  const coursedet = (
    <div>
      <h2>Angular</h2>
      <h5>4/5/2021</h5>

      <h2>React</h2>
      <h5>6/3/2021</h5>
    </div>
  );

  const bookdet = (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {books.map((book) => (
        <div key={book.id}>
          <h3>{book.bname}</h3>
          <h4>{book.price}</h4>
        </div>
      ))}
    </ul>
  );

  const content = (
    <div>
      <h2>React Learning</h2>
      <h5>Stephen Biz</h5>
      <p>Welcome to learning React!</p>

      <h2>Installation</h2>
      <h5>Schwzdenier</h5>
      <p>You can install React from npm.</p>
    </div>
  );

  return (
    <div className="container">

      <div className="column">
        <h1>Course Details</h1>
        {coursedet}
      </div>

      <div className="column">
        <h1>Book Details</h1>
        {bookdet}
      </div>

      <div className="column">
        <h1>Blog Details</h1>
        {content}
      </div>

    </div>
  );
}

export default App;