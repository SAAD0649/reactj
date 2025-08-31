import Desc from './product.json'
export default function App() {
    return ( <div className='desc'>
        <p>{Desc.description}</p>
        </div>
    )
}