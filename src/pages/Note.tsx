import { useState } from "react";

export default function Note(){

    const [notes , setNotes]=useState({
        1:{
            title:"quick notes",
            content:"This is quick note you can add note in this notes" },

         2:{title:"sample notes",
            content:"This is sample note you can add note in this notes" },
        });
    const [displaynote,setDisplayNote]=useState()
    const[currNotes,setCurrNotes]=useState();


    function handleAddNote(e){
        e.preventDefault();
        const noteId = Object.keys(notes).length+1;
        const newNote = { 
            title: `title${noteId}` , 
            content : e.target.value
        }

        setNotes((prev)=>({...prev,[noteId]:newNote}))
    }

    return(
    <div className="h-screen p-3 bg-black text-white">
        <h1>Note-Book</h1>
        <div className="flex space-x-2 h-[80%] bg-gray-800 shadow rounded-xl ">
            <div className="w-1/3 border-r-2 "> 
                <h2 className="text-center text-xl">Notes</h2>
                <ul>
                   {Object.entries(notes).map(([id,note])=>(
                        <span key={id}>
                        <h3 className="px-3 py-1">{note.title}</h3>
                        </span>
                   ))}
                </ul>
            </div>
            <div className="w-2/3 ">
            <span className="flex justify-between p-2">
                <h2 className="text-xl">Text-editor</h2>
                <button className="Add-btn" onClick={handleAddNote}>
                    Add-Notes
                </button>
                </span>
                <form >
                    <textarea 
                    value={currNotes}
                    placeholder="write your notes"
                    onChange={()=>{}}
                    className="bg-slate-900 w-full"
                    />
                </form>
            </div>

        </div>
    </div>
    

);}