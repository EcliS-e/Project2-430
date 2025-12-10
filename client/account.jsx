const helper = require('./helper.js');
const React = require('react');
const {useState, useEffect} = React;
const {createRoot} = require('react-dom/client');


//posts password change to server
const handleChange = (e) => {
    e.preventDefault();
    helper.hideError();

    
    const pass = e.target.querySelector('#pass').value;
    const pass2 = e.target.querySelector('#pass2').value;
      if (!pass || !pass2){
       
        helper.handleError("All fields are required!");
        return false;

    }
    if (pass !== pass2){
       
        helper.handleError('Passwords do not match!');
        return false;

    }

    helper.sendPost(e.target.action, {pass, pass2})
        return false;
    
}

//form to change password
const ChangeWindow = (props) =>{
    return( 
         <div className="loginBox">
        <form id="changeForm"
              name = "changeForm"
              onSubmit={handleChange}
              action="/changePassword"
              method='POST'
              className='mainForm'
        >
          
           
            <label htmlFor="pass">New Password:</label>
            <input id="pass" type="password" name="pass" placeholder="password"/>
             <label htmlFor="pass">Retype Password:</label>
            <input id="pass2" type="password" name="pass2" placeholder="retype password"/>
             <input className="formSubmit" type="submit" value="Change Password" />
        </form>
        </div>
    );
};

/*
const Premium = (props) => {

    const [ info, setInfo] = useState(props.info); 
useEffect(() => {
     const loadDataFromServer = async() => {
        console.log("getting");
        const response = await fetch('/getAccountDetails');
             console.log("getting2");
        const data= await response.json();
        setInfo(data.info);
       
    };
    loadDataFromServer();
});
       
    const [premiumState, setPremium] = useState(false);

   if (premiumState == false) {

   
    return (
        <div>
            <h1>Welcome, {info.username} </h1>
            <p>This is your account. You can change your password and subscribe to premium</p>
        <hr/>  Account Created: {info.createdDate}
         <div class="navlink"><a id="changeButton" href="/changePassword">changePassword</a></div>
        <br/>
        <button onClick={() =>setPremium(true)}>Go Premium </button>
       </div>
    
    
);
   }
   else {
    return(
         <div>
            <h1>Welcome, {info.username} </h1>
            <p>This is your account. You are now subscribed to premium. Premium features include:
                - unlimited notes
                - custom styling 
            </p>
        <hr/>Username: {info.username}   Account Created: {info.createdDate}
         <div class="navlink"><a id="changeButton" href="/changePassword">changePassword</a></div>
        <br/>
         <button onClick={() =>setPremium(false)}>Go Basic</button>
    </div>
    )

}
*/

//display the account page on the screen
Account = (props) => {
   
  return(
         <div>
            <h1>Welcome. </h1>
            <p>This is your account. You can change your password here
            </p>
        <hr/>
        
      
    </div>
  )
}

//initialize the page
const init = ()=> {
    const root = createRoot(document.getElementById('account'));
 const changeButton = document.getElementById('changeButton');

 changeButton.addEventListener('click', (e) => {
        e.preventDefault();
        root.render(<ChangeWindow/>);
        return false;

    })

      
    root.render(<Account />);

};

window.onload = init;

