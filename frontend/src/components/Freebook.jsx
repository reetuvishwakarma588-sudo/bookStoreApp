import React, { useEffect, useState } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./cards.jsx";



function Freebook() {
  const [filterData, setFilterData] = useState([]);

  useEffect(() => {
    // Fetch the JSON from the public folder
    fetch('/list.json')
      .then((response) => response.json())
      .then((data) => {
        // Filter data where category is 'Free'
        const filtered = data.filter((item) => item.category === 'Free');
        setFilterData(filtered);
      })
      .catch((error) => {
        console.error('Error fetching list.json:', error);
      });
  }, []);
var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <>
    <div className='ax-w-screen-2xl container mx-auto md-px-20 px-4'>
     <div>
       <h1 className="font-semibold text-xl pb-4">FreeBook Offered</h1>
      <p>Learning is the process of acquiring new understanding,
       knowledge, behaviors, skills, values, attitudes, and preferences.</p>
     </div>
      
    <div>
       <Slider {...settings}>
        {filterData.map((item) => (
    <Cards item={item} key={item.id} />
  ))}
      </Slider>
    </div>
      </div>
</>
  );
}

export default Freebook;

