const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');

const Welcome = (props) => {

    return (

        
        <div>
                  <div id="banner">
<h1>Welcome to Memos!</h1>

 
</div>
   <h1 id="column1" className="advertisement">AD</h1>
     <h1 id="column3" className="advertisement">AD</h1>
<div id="brand-misson">
      <h1 id="column2" className="description">What is Memos?</h1>
    <p>  Memos is a note taking web app! You can write notes, delete notes, and search for previous notes in the system</p>

</div>
</div >
    );
};

const init = ()=> {
    const root = createRoot(document.getElementById('welcomePage'));
    


  root.render(<Welcome />);
};

window.onload = init;