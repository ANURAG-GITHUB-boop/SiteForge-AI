import { Home, Layout } from 'lucide-react'
import React from 'react'
import { Routes,Route } from 'react-router-dom'
import AuthPage from './pages/AuthPage'
import { AuthLayout, GuestLayout } from './pages/Layout'
import HomePage from './pages/HomePage'
import BuilderPage from './pages/BuilderPage'
import PreviewPage from './pages/PreviewPage'

const App = () => {
  return (
    <Routes>
      {/* Login routing*/}
      <Route element = {<GuestLayout />}>
        <Route path='/login' element = {<AuthPage mode = "login" />} />
        <Route path='/register' element = {<AuthPage mode = "register" />} />
      </Route>

      {/* AuthLayout,protected routes */}
       <Route element = {<AuthLayout />}>
        <Route path='/' element = {<HomePage />} />
        <Route path='/Builder/:id' element = {<BuilderPage />} />
        <Route path='/preview/:id' element = {<PreviewPage />} />
      </Route>

    </Routes>
    

  )
}

export default App