
export default function Greet() { const firstname="Saad";return( 
    <h3 className="greeting">
  {firstname ? `Hello, ${firstname}` : "Hello, there!"}
</h3>)
}