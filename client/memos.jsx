const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');




/**
 * Posts the memo to 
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

const handleAlter = (e, onMemoAltered) => {
    e.preventDefault();
    helper.hideError();

    const title = e.target.querySelector('#memoTitle').value;
    const body = e.target.querySelector('#memoBody').value;
   
    if(!title || !body ){
        helper.handleError('All fields are required');
            return false;
        
    }
    helper.sendPost(e.target.action, {title,body}, onMemoAltered);
    return false;
 
}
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
             <input className="makeMemosubmit" type="submit" value="makeMemo"/>
        </form>
    
    
    )
}
}

/**
 * 
 * @param {*} props 
 * @returns the input form to alter a memo 
 */
const MemoChangeForm = (props) => {
    return(
        <form id="alterForm"
        onSubmit={(e) =>handleMemo(e, props.triggerReload)}
        name='alterForm'
        action="/alter"
        method="POST"
        className='alterForm'
        >
            <label htmlFor="title">Title</label>
            <input id="memotitle" type="text" name="name" placeholder="Memo Title"/>
            <label htmlFor="body">Insert info:</label>
             <input id="memoBody" type="text" name="body" placeholder="bodytext"/>
             <input className="alterMemosubmit" type="submit" value="alterMemo"/>
        </form>
    
  
    )
}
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
     const sideRoot = createRoot(document.getElementById('insertMemos'));
   const deleteButton = document.getElementById('deleteMemo');
   const alterButton = document.getElementById('alterMemo');
  


   alterButton.addEventListener('click', (e) => {
        e.preventDefault();
        root.render(<MemoChangeForm/>);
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