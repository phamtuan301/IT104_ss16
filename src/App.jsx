import { useState } from 'react'
import SubjectList from './components/SubjectList'
import LoginStatus from './components/LoginStatus'
import Buttons from './components/Button'
import ClickCounter from './components/ClickCounter'
import UserForm from './components/UserForm'
import ThemeChange from './components/ThemeChange'
import Bai07 from './components/Bai07'
function App() {
  return (
    <>
     <SubjectList />
      <LoginStatus />
      <Buttons />
      <ClickCounter />
      <UserForm />
      <ThemeChange />
      <Bai07 />
    </>
  )
}

export default App
