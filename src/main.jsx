import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Part2 } from './part2.jsx'
import { PaymentForm } from './payment-form.jsx'
import { WPPosts } from './wp-posts.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Part2 /> */}
    {/* <PaymentForm /> */}
    <WPPosts />
  </StrictMode>,
)
