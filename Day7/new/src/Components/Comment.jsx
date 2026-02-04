import React, { useEffect, useState } from 'react'
import axios from 'axios';
import './Comment.css'

function Comment() {
    const [comment, setComment]=useState([]);
    const [loading , setLoading]=useState(true);
    const [error , setError]=useState("");

    useEffect(()=>{
const fetchComment=async ()=>{
    try{
        const response =await axios.get("https://jsonplaceholder.typicode.com/comments");
        setComment(response.data);
    }
    catch(err){
        setError("failed to fetch comments");
    }finally{
        setLoading(false);
    }
};
fetchComment();
},[]);

 if(loading)return <h2 classNmae="status">Loading...</h2>;
    if(error)return <h2 className="status">{error}</h2>;
  return (
    <div>
      <div className='comments-grid'>
        {comment.slice(0,10).map((comment)=>(
            <div className='comment-card' key={comment.id}>
                <h3 className='comment-name'>{comment.name}</h3>
                <p className='comment-email'>{comment.email}</p>
                <p className='comment-body'>{comment.body}</p>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Comment
