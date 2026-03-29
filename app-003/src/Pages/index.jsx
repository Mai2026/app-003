import { Routes, Route } from 'react-router-dom'
import Products from './Products'
import Product from './Product';
import Users3 from './Users3'
import Comment from'./Comment'
import Todos from './Todos'
import Quotes from './Quotes'
import Home from './Home'
import P404 from './P404'

export default function Pages() {
    return (
        <Routes>
            <Route path='products' element={<Products />} />
            <Route path='products/:id' element={<Product />} />
           
            <Route path='users' element={<Users3 />} />
            <Route path='Comment' element={<Comment/>}/>
           <Route path='Todos' element={<Todos/>}/>
            <Route path='Quotes' element={<Quotes/>}/>
             <Route path='' element={<Home />} />
             <Route path='*' element={<P404 />} />
        </Routes>
    )
}