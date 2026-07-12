import React, { useEffect, useState } from 'react'
import './todo.css';
export const TodoDateTime=()=> {
          const [dateTime, setDateTime] = useState("");
      useEffect(() => {
              const interval = setInterval(() => {
                  const now = new Date();
                  const localDate = now.toDateString();
                  const localTime = now.toLocaleTimeString();
                  setDateTime(`${localDate} - ${localTime}`);
              }, 1000);
      
              return () => clearInterval(interval);
          }, []);
      
  return (
    <div>
          <h2>{dateTime}</h2> 
    </div>
  )
}
