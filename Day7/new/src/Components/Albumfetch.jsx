import React, { useEffect, useState } from 'react'
import './Albumfetch.css'

function Albumfetch() {
    const[albums, setAlbums]=useState([]);
    const [loading , setLoading]=useState(true);
    const [error , setError]=useState("");

    useEffect(() =>{
        fetch("https://jsonplaceholder.typicode.com/albums")
        .then((res)=>{
            if(!res.ok){
                throw new Error("Network response was not ok");
            }
            return res.json();
        })
        .then((data)=>{
            setAlbums(data);
            setLoading(false);
        })
        .catch((err)=>{
            setError(err.message);
            setLoading(false);
        });
        
    }, []);
    if(loading)return <h2 classNmae="status">Loading...</h2>;
    if(error)return <h2 className="status">{error}</h2>;
  return (
    <>
    <div className='album-cintainer'>
        <h1 className='title'>🎶Albums</h1>
        <div className='alubum-grid'>
            {albums.slice(0,80).map((album)=>(
                <div className='album-card' key={album.id}>
                <div className='album-id'>#{album.id}</div>
                <div className='album-title'>{album.title}</div>
                <h1 className='album-user'>{album.userId}</h1>
                </div>

            ))}
        </div>
      
    </div>
    </>
  );
};

export default Albumfetch
