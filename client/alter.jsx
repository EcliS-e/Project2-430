const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');

const handleSearch = (e) => {
    e.preventDefault();
    helper.hideError();

    const name= e.target.querySelector('#domoName').value;
    
    if (!name){
       
        helper.handleError("Name is needed!");
        return false;

    }

    helper.sendPost(e.target.action, {name});
        return false;
    }

    const handleAlter = (e) => {
    e.preventDefault();
    helper.hideError();

    const name= e.target.querySelector('#domoName').value;
    
    if (!name){
       
        helper.handleError("Name is needed!");
        return false;

    }

    helper.sendPost(e.target.action, {name});
        return false;
    }

    
const SearchForm = (props) => {
    return(
        <form id="domoForm"
        onSubmit={(e) =>handleSearch(e, props.triggerReload)}
        name='searchBar'
        action="/alter"
        method="POST"
        className='searchForm'
        >
            <label htmlFor="name">Name:</label>
            <input id="domoName" type="text" name="name" placeholder="Domo Name"/>
             <input className="searchDomoSubmit" type="submit" value="searchDomo"/>
        </form>
    
  
    )
}

 const DomoList = (props) =>{

const [ domos, setDomos] = useState(props.domos);

useEffect(() => {
    const loadDomosFromServer = async() => {
        const response = await fetch('/getDomos');
        const data= await response.json();
        setDomos(data.domos);
    };
    loadDomosFromServer();
}, [props.reloadDomos]);

if(domos.length === 0) {
    return(
        <div className='domoList'>
            <h3 className='emptyDomo'> No Domos to search for! try making one!</h3> 
        </div>
    );
}

const domoNodes = domos.map(domo => {
    return (
        <div key={domo.id} className="domo">
            <img src="/assets/img/domoface.jpeg" alt="domo face" className='domoFace' /><h3 className='domoName'>Name:{domo.name}</h3>
        <h3 className='domoAge'>age: {domo.age}</h3>
         <h3 className='domoOccupation'>Occupation: {domo.occupation}</h3>
        </div>
        
    );
});

return(
    <div className="domoList">
        {domoNodes}
    </div>
);




};

const App = () => {
    const [reloadDomos, setReloadDomos] = useState(false);

    return(
<div>
<div id="loadDomo">
    <DomoForm triggerReload={() => setReloadDomos(!reloadDomos)}/>
        </div>
    <div id="domos">
        <DomoList domos={[]} reloadDomos={reloadDomos}/>
    </div>
            
     </div>
    );
};

const init = ()=> {
    const root = createRoot(document.getElementById('searchFor'));
    root.render(<App />);

};

window.onload = init;