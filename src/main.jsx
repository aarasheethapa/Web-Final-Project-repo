// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App.jsx'
// import './index.css'
// import ContextProvider from './Features/ContextProvider.jsx'

// createRoot(document.getElementById('root')).render(
//   <ContextProvider>
//     <App />
//  </ContextProvider>
//   ,
// )


import React from "react";
import ReactDOM from "react-dom/client";   // ✅ correct import
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

