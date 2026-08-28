import { Home, Layout } from 'lucide-react'
import React from 'react'
import { Routes,Route,Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage'
import { AuthLayout, GuestLayout } from './pages/Layout'
import HomePage from './pages/HomePage'
import BuilderPage from './pages/BuilderPage'
import PreviewPage from './pages/PreviewPage'
import { Toaster } from 'react-hot-toast'
import PublishPage from './pages/PublishPage'

const App = () => {
  return (
    <>
    <Toaster />
    <Routes>
      {/* Login routing*/}
      <Route element = {<GuestLayout />}>
        <Route path='/login' element = {<AuthPage mode = "login" />} />
        <Route path='/register' element = {<AuthPage mode = "register" />} />
      </Route>

      {/* AuthLayout,protected routes */}
       <Route element = {<AuthLayout />}>
        <Route path='/' element = {<HomePage />} />
        <Route path='/builder/:id' element = {<BuilderPage />} />
        <Route path='/preview/:id' element = {<PreviewPage />} />
      </Route>
      {/* public routes*/}
      <Route path='/publish/:id' element={ <PublishPage/>}/>

      {/* catch alll*/}
      <Route path='*' element = {<Navigate to="/" replace />} />

    </Routes>
    </>
    
    

  )
}

export default App