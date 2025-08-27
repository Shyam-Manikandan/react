import { useState } from "react";




export default function Note(){

    const [notes , setNotes]=useState([
        {
            id:1,
            title:"quick notes",
            content:"This is quick note you can add note in this notes",
        },

         {
            id:2,
            title:"sample notes",
            content:"This is sample note you can add note in this notes",
        },

    ]);
    const[currNotes,setCurrNotes]=useState(notes.at(0));

    return(
    <div className="h-screen p-3">
        <h1>Note-Book</h1>
        <div className="flex ">
            <div className="w-1/3">
                <h2>Notes</h2>
                <ul>
                   {notes.map(notes=>{
                    return(
                        <li key={notes.id} onClick={()=>{setCurrNotes(notes.content)}}>
                            {notes.title}
                        </li>
                    )
                   })} 
                </ul>
            </div>
            <div className="width-2/3">
                <h2>Text-editor</h2>
                <form>
                    <input type="textbox" 
                    value={currNotes.content}
                    onChange={(e)=>{setCurrNotes(e)}}
                    className="border-1 w-[100%]"
                    />
                </form>
            </div>

        </div>
    </div>
    

);}