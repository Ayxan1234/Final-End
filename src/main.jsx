import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import store from './assets/GlobalRedux/store.js'
import { Provider } from 'react-redux'
import { link } from 'framer-motion/client'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={store}> 
    <App />
  </Provider>
  </BrowserRouter>,
)
