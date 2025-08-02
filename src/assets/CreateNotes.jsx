import React, { useState } from 'react'
import { useEffect } from 'react';

function CreateNotes() {
    // delete button in saved notes
    const deletenotes =(id)=>{
    setNotes((prev)=>prev.filter((notes)=> notes.id !== id))
  }
    // usestate for currently writing text
    const [text , settext]=useState("");
    //usestate for save all the text as array and localstorage code to save even after it refreshes
   const [notes, setNotes] = useState(() => {
  const saved = localStorage.getItem("notes");
  return saved ? JSON.parse(saved) : [];
});
// add button will take all the text written and create a newNote
const add = (e) => {
  e.preventDefault();
  if (text.trim().length > 0) {
    const newNote = { id: Date.now(), text };
    setNotes((prev) => [newNote, ...prev]);
    settext('');
  }
};
//save the craeted notes in local storage
   useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])

  return (
    <div className='wholebody'>
    <div className='bg-yellow-100 rounded-xl shadow-md p-4 w-full max-w-sm mx-auto mb-4'>
      <textarea
        cols={10}
        maxLength={100}

        rows={5}
        value = {text}
        placeholder='Type your notes...'
        className='w-full p-2 resize-none rounded-md bg-white text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400'
        onChange={(e)=>settext(e.target.value) }
        onKeyDown={(e) => {
            //enter key will do save work as save button
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();  
      add(e);              
    }
  }}
      />
      <div className='flex justify-between items-center mt-2 text-sm text-gray-600'>
        <span className='italic'>{100 - text.length}  Left</span>
        <button className='bg-yellow-400 text-white px-3 py-1 rounded-md hover:bg-yellow-500 transition'
        onClick ={add}>
          Save
        </button>
    

      </div>
    </div>
   {notes.map((note) => (
    //add a new div of written text in the box 
  <div key={note.id} className='bg-yellow-100 rounded-xl shadow-md p-4 w-full max-w-sm mx-auto mb-4'>
    <p className='text-gray-800 whitespace-pre-wrap'>{note.text}</p>
    <button className='bg-yellow-400 text-white px-3 py-1 rounded-md hover:bg-yellow-500 transition'
   onClick={() => deletenotes(note.id)}

        >
          Delete
        </button>
  </div>
))}


    </div>
  )
}

export default CreateNotes
