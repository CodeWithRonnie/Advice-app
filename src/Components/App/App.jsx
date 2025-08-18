import "./App.css";

export function App(){
  return (
    <div className="layout">
      <main className="content">
        <p className="number">Advice #117</p>
        <p className="quote">"It is easy to sit up and take
          notice, what's difficult is 
          getting up
           and taking action".
        </p>

        <div className="decoration">
          <span className="Line" />
           <span className="Stroke" />
            <span className="Stroke" />
             <span className="Line" />
        </div>

        <button className="button"><svg className="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M4 0h16a4.005 4.005 0 0 1 4 4v16a4.005 4.005 0 0 1-4 4H4a4.005 4.005 0 0 1-4-4V4a4.005 4.005 0 0 1 4-4Zm2 16.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0ZM7.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3 3a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0Zm6 6a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM15 7.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0Z" clip-rule="evenodd"/></svg></button>
      </main>
    </div>
  )
};

export default App;