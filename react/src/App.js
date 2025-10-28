import './App.css';
import React from 'react'
import { useState } from 'react'
import axios from 'axios' //open-source library for making HTTP requests from Node. js or the browser
/*
https://www.vecteezy.com/free-png/school-bag
heart: https://pngimg.com/uploads/love/love_PNG85.png
https://www.freeiconspng.com/uploads/magnifying-glass-icon-24.png
https://cdn-icons-png.flaticon.com/512/4100/4100874.png
https://cdn-icons-png.flaticon.com/256/7649/7649385.png
https://media.istockphoto.com/id/1448632377/vector/hand-drawn-sunflower-cartoon-vector-icon-clipart-illustration.jpg?s=612x612&w=0&k=20&c=KcJEHaOtdxd4YHkcz45K3a8Q6L_N9khqDXvY4wpLO3E=
https://png.pngtree.com/png-clipart/20210627/original/pngtree-woman-face-silhouette-png-image_6457943.jpg
https://w7.pngwing.com/pngs/798/463/png-transparent-pocket-watch-alice-s-adventures-in-wonderland-digital-clock-the-mad-hatter-art-wonderland-purple-magenta-party.png
https://i2.pngimg.me/thumb/f/720/comhiclipartiubqr.jpg
https://static.thenounproject.com/png/3968263-200.png
https://png.pngtree.com/png-vector/20190130/ourmid/pngtree-simple-castle-ai-material-designbeach-elementcartoon-castleai-png-image_580935.jpg
https://cdn-icons-png.flaticon.com/512/3658/3658528.png
https://cdn.creazilla.com/cliparts/28517/sword-clipart-md.png
*/


function App() {
  
 //takes orig value of ''
  const [titleResponse, setTitleResponse] = useState('');
  const [authorResponse, setAuthorResponse] = useState('');
  const [savedBooksResponse, setSavedBooksResponse] = useState('');
  const [illustration, setIllustration] = useState('');
  const [numSaved, setNumSaved] = useState(0);

  /*
  const handleLoveGet = async () => {
    setIllustration("heartIllustration.png")
    try {
      const res = await axios.get('http://localhost:5001/v1/book/love');
      const { title, author } = res.data;
      setTitleResponse(title);
      setAuthorResponse(author);
    } catch (error) {
      setTitleResponse("Error fetching book: " + error);
      setAuthorResponse("Error fetching book: " + error);
    }
  }
    */

  //more versatile version of handleLoveGet
  const handleGet = async(genre) => {
    if (genre == "love") { setIllustration("heartIllustration.png")}
    else if (genre == "mystery") {setIllustration("magnifyingGlass.png")}
    else if (genre == "poetry") {setIllustration("quill.png")}
    else if (genre == "science_fiction") {setIllustration("ufo.png")}
    else if (genre == "childrens") {setIllustration("flower.png")}
    else if (genre == "memoir") {setIllustration("mirror.png")}
    else if (genre == "classics") {setIllustration("watch.png")}
    else if (genre == "nature") {setIllustration("leaf.png")}
    else if (genre == "self_help") {setIllustration("self.png")}
    else if (genre == "fantasy") {setIllustration("castle.png")}
    else if (genre == "comedy") {setIllustration("comedy.png")}
    else if (genre == "young_adult_fiction") {setIllustration("sword.png")}
    try {
      const res = await axios.get('http://localhost:5001/v1/book/' + genre);
      const { title, author } = res.data;
      setTitleResponse(title);
      setAuthorResponse(author);
    } catch (error) {
      setTitleResponse("Error fetching book: " + error);
      setAuthorResponse("Error fetching book: " + error);
    }
  }

  const handleSave = async () => {
    setNumSaved(numSaved + 1);
    try {
      const res = await axios.post('http://localhost:5001/v1/add-book', { titleResponse, authorResponse });
    } catch (error) {
      console.error('Error adding book:', error);
      console.log("Didn't do it");
    }
  };

  const handleReset = async () => {
    setNumSaved(0);
    try {
      const res = await axios.post('http://localhost:5001/v1/clear-books');
    } catch (error) {
      console.error('Error clearing books: ', error);
    }
  }

  const displaySavedBooks = async () => {
    try {
      const res = await axios.get('http://localhost:5001/v1/get-books');  
      //console.log("Res:" + res);
      setSavedBooksResponse(res.data);
    } catch (error) {
      console.error('Error retrieving books: ', error);
    }
  }


  return (
    <div className="App">
      <header className="App-header">
        {/*<div className = "images">*/}
        <img src="/bookshelfImage.png" alt="Bookshelf" className="bookshelf-image"/>
      <img src="/satchel.png" alt = "Satchel" className="satchel-image"/>
      <img src="/bookImage.png" alt="Book" className="book-image"/>
      <img src="/banner.png" alt="Banner" className="banner-image"/>
      {/*</div>*/}
      <p className="title">Title:</p>
      <p className="author">Author:</p>
        Full stack template!
        <button className = "love-button" onClick={() => handleGet("love")}>Love</button>
        <button className = "mystery-button" onClick={() => handleGet("mystery")}>Mystery</button>
        <button className = "childrens-button" onClick={() => handleGet("childrens")}>Children's</button>
        <button className = "classics-button" onClick={() => handleGet("classics")}>Classics</button>
        <button className = "fantasy-button" onClick={() => handleGet("fantasy")}>Fantasy</button>
        <button className = "ya-button" onClick={() => handleGet("young_adult_fiction")}>YA Fiction</button>
        <button className = "scifi-button" onClick={() => handleGet("science_fiction")}>Sci-Fi</button>
        <button className = "poetry-button" onClick={() => handleGet("poetry")}>Poetry</button>
        <button className = "memoir-button" onClick={() => handleGet("memoir")}>Memoir</button>
        <button className = "selfhelp-button" onClick={() => handleGet("self_help")}>Self-help</button>
        <button className = "comedy-button" onClick={() => handleGet("comedy")}>Comedy</button>
        <button className = "nature-button" onClick={() => handleGet("nature")}>Nature</button>
        <div className = "title-response-box">{titleResponse}</div>
        <div className="author-response-box">{authorResponse}</div>
        <div className="num-saved-box">{numSaved}</div>
        <img src={illustration} className="illustration"/>
        <button className = "save-button" onClick={handleSave}>Save</button>
        <button className = "reset-button" onClick={handleReset}>Reset</button>
        <button className = "view-button" onClick={displaySavedBooks}>View</button>
        <div className="saved-books-response-box">{savedBooksResponse.toString()}</div>
        
      </header>
      
    </div>
    
  );
}
/*
.images {
  position: relative;
  left: -30px;
}
  */

export default App;