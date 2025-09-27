import React, { useState } from 'react';
import Content from './Content';

const Downloader = () => {
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  
  const handleDownload = () => {
    if (!videoUrl.trim()) {
      alert('Please enter a valid Facebook video URL.');
      return;
    }

    setLoading(true);
    setResult(null);

    const options = {
      method: 'GET',
      headers: {
        'x-rapidapi-key': 'a37266fa01mshef61b21bbc4538dp1e41bejsnd9854265d3ce',
        'x-rapidapi-host': 'social-media-video-downloader.p.rapidapi.com',
      },
    };

    fetch(`https://social-media-video-downloader.p.rapidapi.com/smvd/get/facebook?url=${encodeURIComponent(videoUrl)}`, options)
      .then((response) => response.json())
      .then((data) => {
        setLoading(false);
        if (data.success) {
          setResult(data);
        } else {
          alert('Error: Unable to fetch the video. Please check the URL.');
        }
      })
      .catch((error) => {
        setLoading(false);
        console.error('Error:', error);
        alert('An error occurred. Please try again later.');
      });
  };

  return (
    <section className='w-full'>
    <div className="bg-white p-6 rounded-lg shadow-lg w-full text-center">
      <h2 className="text-4xl font-bold mb-6">Facebook Video Downloader</h2>
      <div className='flex flex-col w-[100%]   items-center  '>
      <div className="flex flex-col  w-[100%]  gap-4 md:gap-0 md:flex-row items-center mb-4 md:w-[90%]">
        <input
          type="text"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          className="flex-grow w-[100%]   border border-gray-300 p-2 rounded-l-md focus:outline-none focus:ring focus:ring-black-300"
          placeholder="Enter Facebook Video URL"
        />
        <button
          onClick={handleDownload}
          className="bg-gray-600 text-white px-7 py-3 md:py-4 rounded-lg md:rounded-r-md hover:bg-gray-800 transition whitespace-nowrap inline-block"
        >
          Download
        </button>
      </div>
      </div>
      {loading && (
        <div id="loader" className="text-center my-4">
          <ul class="wave-menu">
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
  <li></li>
</ul>
        </div>
      )}

      {result && (
       <div id="result" className="flex flex-col items-center justify-center">
       <div className="flex flex-col md:flex-row items-center text-center gap-4 mb-4">
         {result.picture && (
           <img
             src={result.picture}
             alt="Video Thumbnail"
             className="w-48 h-auto rounded-lg"
           />
         )}
         <h2
           id="videoTitle"
           className="text-lg font-semibold text-gray-800"
         >
           {result.title || 'Untitled'}
         </h2>
       </div>
       <div
         id="downloadLinks"
         className="flex flex-wrap gap-2 justify-center"
       >
        {result.links.map((link, index) => {
  let label = "Download";

  if (link.quality.includes("720")) label = "Download (720p)";
  else if (link.quality.includes("360")) label = "Download (360p)";
  else if (link.quality.includes("hd")) label = "Download (HD)";
  else if (link.quality.includes("sd")) label = "Download (SD)";
  else if (link.quality.includes("audio")) label = "Download (Audio)";
  else label = "Download";

  return (
    <button
      key={index}
      onClick={() => window.open(link.link, '_blank')}
      className="bg-gray-700 text-white px-3 py-2 rounded-lg hover:bg-gray-800 transition"
    >
      {label}
    </button>
  );
})}

       </div>
     </div>
     
      )}
    </div>
    <Content/>
    </section>
  );
};

export default Downloader;
