import {useState} from "react";
function App(){
  const [form, setForm] = useState({
    title: "",
    author: "",
    description:"",
    isbn:"",
    publisher:"",
    year:"",
    category:"",
    binding:"",
    tags:"",
    image:"",
  });

  const [savedISBNs, SetSavedISBNs] = useState([])// to check duplicate
  const [books, setBooks] = useState([])
  const [preview, setPreview] = useState(null);
  const [drafts, setDrafts] = useState([]);

  const handleChange = (e) => {
    const {name, value, files} = e.target;

    //ISBN only numbers & max 10 digits
    if(name === "isbn"){
      if(!/^\d*$/.test(value)) return;//only digits
      if(value.length > 10) return;//max 10 digits
      
    }
    if(name === "image" && files[0]){
      setPreview(URL.createObjectURL(files[0]))
    }

    setForm({
      ...form,
      [name]: name === "image" ? files[0] : value
    });
  };

  const handleSubmit = () => {
    // ISBN validation
    if(form.isbn.length !== 10){
      alert("ISBN must be exactly 10 Digits")
      return;
    }
    if(savedISBNs.includes(form.isbn)){
      alert("ISBN already exists")
      return;
    }

    SetSavedISBNs([...savedISBNs, form.isbn])
    setBooks([...books,
      {...form,
        imagePreview: form.image ? URL.createObjectURL(form.image):null
      },
     ])
    console.log(form);
    alert("Book Saved")

    //Reset Form
    setForm({
      title: "",
    author: "",
    description:"",
    isbn:"",
    publisher:"",
    year:"",
    category:"",
    binding:"",
    tags:"",
    image:"",
    })
    setPreview(null)
  }

  return(
    <div style={{padding: "20px", maxWidth:"900px", margin:"auto"}}>
      <h2>Add Book</h2>
    <input 
    placeholder="Title"
    name="title"
    value={form.title}
    onChange={handleChange}
   /><br /><br/>

   <input
   placeholder="Author"
   name="author"
   value={form.author}
   onChange={handleChange}
   /><br /><br/>

   <input
   placeholder="Short Description"
   name="description"
   rows="4"
   value={form.description}
   onChange={handleChange}
   /><br /><br/>

   <input
   placeholder="ISBN (10 digits Only)"
   name="isbn"
   value={form.isbn}
   onChange={handleChange}
   /><br /><br/>

   <input
   placeholder="Published By"
   name="publisher"
   value={form.publisher}
   onChange={handleChange}
   /><br /><br/>

   <input
   placeholder="Publishing Year/Month"
   name="year"
   value={form.year}
   onChange={handleChange}
   /><br /><br/>

   <select name="category"
   value={form.category}
   onChange={handleChange}>
    <option value="">Select Category</option>
    <option>Fiction</option>
    <option>Education</option>
    <option>Technology</option>
    <option>Art & Craft</option>
    <option>Biography</option>
   </select>
   <br /><br />

   <select name="binding"
   value={form.binding}
   onChange={handleChange}>
    <option value="">Select Binding</option>
    <option>HardCover</option>
    <option>Paperback</option>
   </select>
    <br /><br />

    <input
    placeholder="Tags"
    name="tags"
    value={form.tags}
    onChange={handleChange}
    style={{color: "white"}}
     /><br /><br />

     <input type="file" name="image"
     onChange={handleChange} />

     {preview && (
      <img 
      src={preview}
      alt="preview"
      style={{width: "120px", marginTop:"10px"}}
      />
     )}
      <br /><br />

      <button onClick={handleSubmit}>Save</button>
<button
  style={{ marginLeft: "10px" }}
  onClick={() => {
    setForm({
      title: "",
      author: "",
      description: "",
      isbn: "",
      publisher: "",
      year: "",
      category: "",
      binding: "",
      tags: "",
      image: "",
    });
    setPreview(null);
  }}
>
  Cancel
</button>
   
<button
  style={{ marginLeft: "10px" }}
  onClick={() => {
    setDrafts([...drafts, form]);
    setPreview(null);
    alert("Saved as Draft 📝");
  }}
>
  Save as Draft
</button>


   <hr />

   <h3>Saved Books</h3>
 {books.length === 0 && <p>No Books Added yet</p>}  

 {books.map((book, index) => (
  <div
  key={index}
  style={{
    border: "1px solid #ccc",
    padding:"10px",
    marginBottom:"10px",
  }}
  >
    {book.imagePreview && (
    <img
    src={book.imagePreview}
    alt="book"
    style={{width: "100px", marginBottom:"8px" }}
    />
)}
    <b>{book.title}</b>
    <p>Author: {book.author}</p>
    <p>Description: {book.description}</p>
    <p>Published By: {book.publisher}</p>
    <p>Year: {book.year}</p>
    <p>ISBN: {book.isbn}</p>
    <p>Category: {book.category}</p>
    <p>Binding:{book.binding}</p>
    <p>Tags: {book.tags}</p>
    </div>
 ))}

 <hr />
<h3>Draft Books</h3>

{drafts.length === 0 && <p>No drafts yet</p>}

{drafts.map((d, i) => (
  <div key={i} className="book-card">
    <b>{d.title || "Untitled Draft"}</b>
    <p>Author: {d.author}</p>
  </div>
))}
    </div>
  )
}
export default App;