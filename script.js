const element = React.createElement("h1",{id:"first", className:"vive", style:{backgroundColor:"green", fontSize:"30px", color:"orange"}},"Hello Pandey ji...");

const element2 = React.createElement("h1",{id:"second", className:"vive", style:{backgroundColor:"green", fontSize:"20px", color:"black"}},"Hello Vivek ji...");

ReactDOM.render(element,document.getElementById('root'));

// ReactDOM is no longer supported by the React 18 and it's latest version. Instead of render in ReactDOM use createRoot.As we have done here,And use render as used below alongwith Reactroot.

const div1 = React.createElement('div',{},[element,element2]);

const Reactroot = ReactDOM.createRoot(document.getElementById('root'));

// React root container: is
// Reactroot.render(element); 
// Reactroot.render(element2); 
// Reactroot.render(div1);




{/* <div>
    <h1>Hello coder army</h1>
    <h2>maja aaya muje</h2> 
</div> */}