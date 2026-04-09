import React, { useEffect } from 'react'
import { Col, Row } from 'antd';
import GalleryImg1 from '../Images/pexels-belle-co-99483-799959.jpg'
import GalleryImg2 from '../Images/pexels-chris-schippers-139261-427679.jpg'
import GalleryImg3 from '../Images/pexels-ekrulila-2127789.jpg'
import GalleryImg4 from '../Images/pexels-mohamedelaminemsiouri-2108845.jpg'
import GalleryImg5 from '../Images/pexels-nilsr-34324166.jpg'
import GalleryImg6 from '../Images/pexels-ninauhlikova-725255.jpg'
import GalleryImg7 from '../Images/pexels-pixabay-207896.jpg'
import GalleryImg8 from '../Images/pexels-pixabay-210012.jpg'
import GalleryImg9 from '../Images/pexels-pixabay-460672.jpg'
import GalleryImg10 from '../Images/pexels-te-lensfix-380994-1371360.jpg'
import GalleryImg11 from '../Images/pexels-wanderer-731217.jpg'

export default function Gallery() {
  return (
    <div className="w-full py-16 sm:py-20 px-4 sm:px-6 md:px-10 space-y-10 bg-slate-800 overflow-hidden">
      <div className="w-full max-w-4xl mx-auto text-center space-y-5 text-white">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          Memories We Made Together
        </h1>
        <p className="text-sm sm:text-base md:text-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
      <Row gutter={[16, 16]}>
        
        {[ 
          GalleryImg1,
          GalleryImg2,
          GalleryImg8,
          GalleryImg9,
          GalleryImg5,
          GalleryImg10
        ].map((img, index) => (
          
          <Col
            key={index}
            xs={24}
            sm={12} 
            md={8}  
          >
            <div className="overflow-hidden rounded border-2 border-white">
              <img
                src={img}
                alt=""
                className="w-full h-56 sm:h-64 md:h-72 object-cover hover:scale-110 transition duration-300"
              />
            </div>
          </Col>

        ))}
      </Row>
    </div>
  );
}
