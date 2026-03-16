import { useState, useRef, FormEvent, ChangeEvent } from "react";
import './App.css'

interface BookRequest {
  studentName: string;
  studentID: string;
  bookTitle: string;
  author: string;
  reason: string;
}

function App() {
  //Controlled Form State
  const [studentName, setStudentName] = useState<string>("");
  const [studentID, setStudentID] = useState<string>("");
  const [bookTitle, setBooktitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [reason, setReason] = useState<string>(""); 

  const [submittedData, setSubmittedData] = useState<BookRequest | null>(null);

  //Uncontrolled Form State
  const studentNameRef = useRef<HTMLInputElement>(null);
  const studentIDRef = useRef<HTMLInputElement>(null);
  const bookTitleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLInputElement>(null);
  const reasonRef = useRef<HTMLInputElement>(null);

  //Controlled Submit
  const handleControlledsubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    if (!studentName || !studentID || !bookTitle || !author || !reason) {
      alert("Please fill out all forms.");
      return;
    }
  
    const book: BookRequest = {
      studentName,
      studentID,
      bookTitle,
      author,
      reason
    };
  
    setSubmittedData(book);
  
    setStudentName("");
    setStudentID("");
    setBooktitle("");
    setAuthor("");
    setReason("");
  };

  //Uncontrolled Submit
  const handleUncontrolledsubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    if (
      !studentNameRef.current?.value ||
      !studentIDRef.current?.value ||
      !bookTitleRef.current?.value ||
      !authorRef.current?.value ||
      !reasonRef.current?.value
    ) {
      alert("Please fill out all forms.");
      return;
    }
  
    const book: BookRequest = {
      studentName: studentNameRef.current.value,
      studentID: studentIDRef.current.value,
      bookTitle: bookTitleRef.current.value,
      author: authorRef.current.value,
      reason: reasonRef.current.value,
    };
  
    console.log("Uncontrolled Form Book:", book);
    alert("Check the console for your submitted book request!");
  };

  return (
    <div className="container py-5">

      <h1 className="text-secondary text-center">Student Book Request</h1>

      {/* Controlled Form */}

      <div className="card mb-5">
        <div className="card-header bg-info text-white">
          Controlled Form Book Request
        </div>

        <div className="card-body">

        <form onSubmit={handleControlledsubmit}>

      <div className="input-group mb-3">
        <span className="input-group-text bg-secondary-subtle">Student Name: </span>
        <input
        type="text"
        className="form-control"
        placeholder="Enter your name"
        value={studentName}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
        setStudentName(e.target.value)
      }
      />
    </div>

      <div className="input-group mb-3">
        <span className="input-group-text bg-secondary-subtle">Student ID: </span>
        <input
        type="text"
        className="form-control"
        placeholder="Enter your student ID"
        value={studentID}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
        setStudentID(e.target.value)
      }
      />
    </div>

      <div className="input-group mb-3">
        <span className="input-group-text bg-secondary-subtle">Book Title: </span>
        <input
        type="text"
        className="form-control"
        placeholder="Enter the name of the book"
        value={bookTitle}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
        setBooktitle(e.target.value)
      }
      />
    </div>

      <div className="input-group mb-3">
        <span className="input-group-text bg-secondary-subtle">Author: </span>
        <input
        type="text"
        className="form-control"
        placeholder="Enter the author's name"
        value={author}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
        setAuthor(e.target.value)
      }
      />
    </div>

      <div className="input-group mb-3">
        <span className="input-group-text bg-secondary-subtle">Reason: </span>
        <textarea
        className="form-control"
        placeholder="Reason for Request"
        value={reason}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
        setReason(e.target.value)
      }
      />
    </div>

    <button className="btn btn-primary bg-info border-info">
      Submit Controlled Form
    </button>
    </form>
  </div>
</div>

      {/* Display Controlled Data */}

      {submittedData && (
        <div className="card mb-5">
          <div className="card-header bg-success text-white">
            Submitted Book Request
          </div>

          <div className="card-body">
            <p><strong>Student Name:</strong> {submittedData.studentName}</p>
            <p><strong>Student ID:</strong> {submittedData.studentID}</p>
            <p><strong>Book Title:</strong> {submittedData.bookTitle}</p>
            <p><strong>Author:</strong> {submittedData.author}</p>
            <p><strong>Reason:</strong> {submittedData.reason}</p>
          </div>
        </div>
      )}

      {/* Uncontrolled Form */}

      <div className="card">
        <div className="card-header bg-primary text-white">
          Uncontrolled Form Book Request
        </div>

        <div className="card-body">

          <form onSubmit={handleUncontrolledsubmit}>

            <div className="mb-3">
              <label className="form-label bg-info-subtle">Student Name</label>
              <input type="text" placeholder="Enter your full name" className="form-control" ref={studentNameRef}/>
            </div>

            <div className="mb-3">
              <label className="form-label bg-info-subtle">Student ID</label>
              <input type="text" placeholder="Enter your student ID" className="form-control" ref={studentIDRef}/>
            </div>

            <div className="mb-3">
              <label className="form-label bg-info-subtle">Book Title</label>
              <input type="text" placeholder="Enter the title of the book" className="form-control" ref={bookTitleRef}/>
            </div>

            <div className="mb-3">
              <label className="form-label bg-info-subtle">Author</label>
              <input type="text" placeholder="Enter the author's name" className="form-control" ref={authorRef}/>
            </div>

            <div className="mb-3">
              <label className="form-label bg-info-subtle">Reason for Request</label>
              <textarea placeholder="Enter your reason for request" className="form-control" rows={3} ref={reasonRef}/>
            </div>

            <button className="btn btn-secondary bg-primary border-primary">
              Submit Uncontrolled Form
            </button>

          </form>
        </div>
      </div>

    </div>
  );
}

export default App;