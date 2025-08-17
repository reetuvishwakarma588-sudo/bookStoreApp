import React, { useEffect, useState } from 'react';
import Cards from './cards';
import { Link } from "react-router-dom";

function Course() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch('/list.json') // ✅ load from public/
      .then((res) => res.json())
      .then((data) => setList(data))
      .catch((err) => console.error("Error loading list.json:", err));
  }, []);

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className='mt-28 items-center justify-center text-center'>
          <h1 className='text-2xl md:text-4xl'>
            We are Delighted to have you <span className='text-pink-500'>Here! :)</span>
          </h1>
          <p className='mt-2'>
            Hello, students! Prepare for an amazing academic year packed with excitement and discovery. 
            From thrilling experiments to fascinating debates, we will immerse ourselves in a world of 
            learning that will pique your interest and fuel your passion. Accept the challenges, 
            let your imagination run wild, and let's make this a memorable year!
          </p>
          <Link to="/">
            <button className='bg-pink-500 text-white px-2 py-2 rounded-md mt-2 hover:bg-pink-900 duration-300'>
              Back
            </button>
          </Link>
        </div>  

        <div className='mt-12 grid grid-cols-1 md:grid-cols-4 gap-4'>
          {list.map((item) => (
            <Cards key={item.id} item={item} />
          ))}
        </div> 
      </div>
    </>
  );
}

export default Course;
