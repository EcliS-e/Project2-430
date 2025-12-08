const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');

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

const MemoForm = (props) => {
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
}, [props.reloadDomos]);

if(domos.length === 0) {
    return(
        <div className='memoList'>
            <h3 className='emptyMemos'> No memos yet!</h3> 
        </div>
    );
}

const memoNodes = memos.map(memo => {
    return (
        <div key={memo.id} className="memo">
        <h3 className='memoTitle'> {memo.title}</h3>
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
};
const Test = () => { 
return (
    <div>
        This is a test.
    </div>
)
}
const init = ()=> {
    const root = createRoot(document.getElementById('yourMemos'));
     const sideRoot = createRoot(document.getElementById('insertMemos'));
    e.preventDefault();
    root.render(<Test />);
        root.render(<Memos />);

};

window.onload = init;