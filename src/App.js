import './App.css'; 

import Nom from "./nom"
import Image from "./image"
import Prix from "./prix"
import Description from "./description"
function App() { const firstName= ''
  return (<section className='carte'>
    
  <Image />
    <Nom />
    <Prix />
    <Description />
    <h3 className="greeting">
        {firstName ? `Hello, ${firstName}` : "Hello, there!"}
      </h3>
       {firstName && (
        <img
          src="/assets/welcome.png"   // Mets ton image dans public/assets
          alt="welcome"
          className="welcome-img"
        />
      
      )}
    </section>
  
    
     
  );
}

export default App;
