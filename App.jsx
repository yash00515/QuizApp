import React from 'react'

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Science from './Science'
import Maths from './Maths'
import GK from './GK'

const App = () => {
    return (
        <BrowserRouter>

            <Routes>
                <Route path='./science' element={<Science />}></Route>
                <Route path='./maths' element={<Maths />}></Route>
                <Route path='./gk' element={<GK />}></Route>


            </Routes>



        </BrowserRouter>
    )
}

export default App