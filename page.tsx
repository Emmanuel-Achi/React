import React from 'react';



function Header() {
  return <h1>Develop@. Preview. Ship.
          get it!!</h1>;
  
} 
  
  function Header1({title}) {
    return <h1>{title ? title : 'Default title'}</h1>;;
    
  } 
   
  
  function HomePage1() {
    return (
      <div>
        <Header />
        <Header1 title="PROPS WITH "/>
        <Header1 title="React hey there....."/>
      </div>
    );
  }


  function HomePage() {
    const names = ['Ada Lovelace', 'Grace Hopper', 'Margaret Hamilton'];

    function handleClick() {
      console.log('increment like count');
    }

    return (
      <div>
        
        <ul>
        <Header title="Develop. Preview. Ship." />
          {names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <button onClick={handleClick}>Like</button>
      </div>
    );
  }

export default HomePage;