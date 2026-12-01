import React,{useRef,useEffect, useState} from 'react'
import Title from '../components/Title';
import ContactsData from "./Data.json";
import Contact from './Contact';

export default function FliterContextApp() {
    let inputSearch = useRef(null);
    useEffect(() => {
    inputSearch.current.focus();
}, []);
    const [searchContact,setSearchContact]=useState("");
  return (
    <div className="text-center">
        <Title text={"Filter Contacts App" } />
       <input
    type="text"
    placeholder="Search by first name"
    className="mb-2"
    style={{padding: ".3rem .5rem"}}
    ref={inputSearch}
    value={searchContact}
    onChange={(e) => setSearchContact(e.target.value)}
/>
        <section 
               className="d-flex
               flex-wrap 
               justify-content-center" 
                
               style={{gap:15, maxWidth:1600, margin:"auto" }}>

                
{ContactsData.filter((contact) => {
    if (searchContact === "") {
        return true;
    }
    else if (
        contact.first_name.toLowerCase().includes(
            searchContact.toLowerCase().trim()
        )
    ) {
        return true;
    }
    else {
        return false;
    }
}).map((contact) => (
    <Contact
        key={contact.id}
        contact={contact}
        cardColor={"bg-primary"}
        textColor={"text-primary"}
    />
))}

            </section>
    </div>
  )
}
