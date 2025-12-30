import React, { useState } from 'react';
import axios from "axios";

const Image = () => {
    const [search , setSearch] = useState("");
     const [results , setResults] = useState([]);
    const handleSearch = ()=> {
        axios
        .get(`https://api.unsplash.com/search/photos?page=1&query=${search}` , {
            headers:{
                Authorization: "Client-ID 5cnVf9Pd1gy_C6Efibu8gVhbiLBckSX8vhQdzato7jQ"
            }
        })
  .then(function (response) {
    // handle success
    setResults(response.data.results);
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  });

};
  return (
    <div>
    <h1>Image Gallray</h1>
    <p>
        <input type="text" placeholder=" Search image" onChange={(e)=> setSearch(e.target.value)} />
        <button onClick={handleSearch}>  Search </button>
    </p>
    
        <div> { results.length>0 && results.map((item , index) =>{
                    return <img src={item.urls.full} height="200" key={index}/>
                })}
        </div>
    </div>
  )
}

export default Image