import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')).render(
  <div className="min-h-screen w-full bg-[radial-gradient(circle_at_top,_#ede9fe_0%,_#f8fafc_42%,_#e0e7ff_100%)] font-['NanumGothic-Regular'] text-slate-800">
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </div>
);
