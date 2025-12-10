const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');




/**
 * Posts the memo to the server
 *
 * @param {*} e 
 * @param {*} onMemoAdded 
 * @returns false 
 */
const handleMemo = (e, onMemoAdded) => {
    e.preventDefault();
    helper.hideError();

    const title = e.target.querySelector('#memoTitle').value;
    const body = e.target.querySelector('#memoBody').value;
   
    if(!title || !body ){
        helper.handleError('All fields are required');
            return false;
        
    }
    helper.sendPost(e.target.action, {title,body}, onMemoAdded);
    return false;

}
/**
 * sends the memo title the user is searching for into the
 * server to retrieve a memo
 * @param {*} e 
 * @param {*} setCurrentMemo 
 * @returns  false
 */
const handleSearch = (e, setCurrentMemo ) => {
    e.preventDefault();
    helper.hideError();

    const title = e.target.querySelector('#memoTitle').value;
    
    if (!title){
       
        helper.handleError("title is needed!");
        return false;

    }

    helper.sendPost(e.target.action, {title} , setCurrentMemo);
    return false;
}

/**
 * handles deletion. It sends the title of 
 * the memo to be deleted into the server
 * @param {*} e 
 * @param {*} onMemoDeleted 
 * @returns 
 */
const handleDeletion = (e, onMemoDeleted) => {
    e.preventDefault();
    helper.hideError();

    const title = e.target.querySelector('#memoTitle').value;
   
    if(!title ){
        helper.handleError('All fields are required');
            return  (
                <div id="notif"> all fields required</div>


            )
        
    }
    helper.sendPost(e.target.action, {title}, onMemoDeleted);
    return false;

}

/**
 * 
 * @param {*} props 
 * @returns the input form to make a memo 
 */
const MemoForm = (props) => {
const [premiumState, setPremium] = useState(props.premiumState);
    if (premiumState == true){

    return(
        <form id="memoForm"
        onSubmit={(e) =>handleMemo(e, props.triggerReload)}
        name='memoForm'
        action="/memo"
        method="POST"
        className='memoForm'
        >
            <label htmlFor="title">Title</label>
            <input id="memoTitle" type="text" name="name" placeholder="Memo Title"/>
            <label htmlFor="body">Insert info:</label>
             <input id="memoBody" type="text" name="body" placeholder="bodytext"/>
             <input className="makeMemosubmit" type="submit" value="makeMemo"/>
        </form>
    
    
    )

} else { return(
        <form id="memoForm"
        onSubmit={(e) =>handleMemo(e, props.triggerReload)}
        name='memoForm'
        action="/memo"
        method="POST"
        className='memoForm'
        >
            <label htmlFor="title">Title</label>
            <input id="memoTitle" type="text" name="name" placeholder="Memo Title"/>
            <label htmlFor="body">Insert info:</label>
             <input id="memoBody" type="text" name="body" placeholder="bodytext"/>
             <input className="makeMemosubmit" type="submit" value="Publish"/>
        </form>
    
    
    )
}
}

/**
 * 
 * @param {*} props 
 * @returns the input form to alter a memo 
 */
const MemoSearchForm = (props) => {
    return(

     
        <form id="searchForm"
        onSubmit={(e) =>handleSearch(e, props.setCurrentMemo)}
        name='searchForm'
        action="/searchMemo"
        method="POST"
        className='searchForm'
        >  <p> Insert the name of the memo you're searching for!</p>
            <label htmlFor="title">Title</label>
            <input id="memoTitle" type="text" name="name" placeholder="Memo Title"/>

            <input className="searchMemosubmit" type="submit" value="searchMemo"/>
        </form>
    
  
    )
}

/**
 * the form for deletion
 * @param {*} props 
 * @returns 
 */
const MemoDeleteForm = (props) => {
    return(
        <form id="memoForm"
        onSubmit={(e) =>handleDeletion(e, props.triggerReload)}
        name='deleteForm'
        action="/deleteMemo"
        method="POST"
        className='deleteForm'
        >   <p> Insert the title of the memo you want to delete here.</p>
            <label htmlFor="title">Title</label>
            <input id="memoTitle" type="text" name="name" placeholder="Memo Title"/>
             <input className="deleteMemosubmit" type="submit" value="deleteMemo"/>
        </form>
    
  
    )
}

//add data to prop
const Memo = (props) =>{

    return (
         <div key={props.memo.id} className="memo">
        <div className="memo">
          <h3 className='memoTitle'>{props.memo.title}</h3>
        <h3 className='memoBody'> {props.memo.body}</h3>
        </div>
        <p> you found a memo!</p>
       </div>
        
    );
};

//show memos + search form
const SearchBar = () => {

    const[currentMemo, setCurrentMemo] = useState({});

    if(Object.keys(currentMemo).length === 0) {
        return (
            <div>
                <div id="loadDomo">
                    <MemoSearchForm setCurrentMemo={setCurrentMemo}/>
                </div>
        
                <div id="memos">
                    <div>no memos yet, try searching for memos</div>
                </div>
            </div>
        );
    } else {        
        return (
            <div>
                <div id="loadMemo">
                    <MemoSearchForm setCurrentMemo={setCurrentMemo}/>
                </div>
        
                <div id="memos">
                    <Memo memo={currentMemo}/>
                </div>
            </div>
        );
    }

}

const MemoList = (props) => {

const [ memos, setMemos] = useState(props.memos);

useEffect(() => {
    const loadMemosFromServer = async() => {
        console.log("getting");
        const response = await fetch('/getMemos');
             console.log("getting2");
        const data= await response.json();
        setMemos(data.memos);
    };
    loadMemosFromServer();
}, [props.reloadMemos]);

if(memos.length === 0) {
    return(
        <div className='memoList'>
            <h3 className='emptyMemos'> No memos yet!</h3> 
        </div>
    );
}

const memoNodes = memos.map(memo => {
    return (
        <div key={memo.id} className="memo">
        <h1 className='memoTitle'> {memo.title}</h1>
         <h3 className='memoBody'>{memo.body}</h3>
        </div>
        
    );
});

return(
    <div className="memoList">
        {memoNodes}
    </div>
);




};

const Memos = () => {
    const [reloadMemos, setReloadMemos] = useState(false);
    const side = document.getElementById('insertMemos');
 return(
<div>
<div id={side}>
    <MemoForm triggerReload={() => setReloadMemos(!reloadMemos)}/>
        </div>
    <div id="memos">
        <MemoList memos={[]} reloadMemos={reloadMemos}/>
    </div>
            
     </div>

 );
};
  /*  if (premiumState == true){

   <div>
<div id="pmakeMemo">
    <MemoForm triggerReload={() => setReloadMemos(!reloadMemos)}/>
        </div>
    <div id="pmemos">
        <MemoList memos={[]} reloadMemos={reloadMemos}/>
    </div>
            
     </div>
    

  } else {
    return(
<div>
<div id="makeMemo">
    <MemoForm triggerReload={() => setReloadMemos(!reloadMemos)}/>
        </div>
    <div id="memos">
        <MemoList memos={[]} reloadMemos={reloadMemos}/>
    </div>
            
     </div>
    );
}};*/

const init = ()=> {
    const root = createRoot(document.getElementById('yourMemos'));
   const deleteButton = document.getElementById('deleteMemo');
   const searchButton = document.getElementById('searchMemo');
  


   searchButton.addEventListener('click', (e) => {
        e.preventDefault();
        root.render(<SearchBar/>);
        return false;

   }); 


   deleteButton.addEventListener('click', (e) => {
        e.preventDefault();
        root.render(<MemoDeleteForm/>);
        return false;
    })



  root.render(<Memos />);
};

window.onload = init;