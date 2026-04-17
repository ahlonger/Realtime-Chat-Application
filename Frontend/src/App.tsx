import{BrowserRouter,Routes,Route} from 'react-router-dom'
import SignInPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import ChatAppPage from './pages/ChatAppPage'
import {Toaster} from "sonner"
import ProtectedRoute from './components/auth/ProtectedRoute'
import { TooltipProvider } from './components/ui/tooltip'
import { useThemeStore } from './store/useThemeStore'
import { useEffect } from 'react'
import { useAuthStore } from './store/useAuthStore'
import { useSocketStore } from './store/useSocketStore'

function App() {

  const {isDark,setTheme} = useThemeStore();
  const {accessToken} = useAuthStore();
  const {connectSocket,disconnectSocket} = useSocketStore();

  useEffect(()=>{
    setTheme(isDark)
  },[isDark])

  useEffect(()=>{
    if(accessToken) {
    connectSocket();
    }

    return () => disconnectSocket();
  },[accessToken])


  return (
    <>

    <TooltipProvider delayDuration={0}>
    <Toaster richColors/>
    <BrowserRouter>
      <Routes>
        {/*public router :đường dẫn không xác minh danh tính*/}
          <Route path='/signin' element={<SignInPage/>}/>
          <Route path='/signup' element={<SignUpPage/>}/>
        {/* protectect routes  */}
        <Route element={<ProtectedRoute/>}>
          <Route path='/' element={<ChatAppPage/>} />
        </Route>
      </Routes>
    </BrowserRouter>
    </TooltipProvider>
    </>
  )
}

export default App
