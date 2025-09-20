import React, {createContext, useState} from 'react'

export const AppDataContext = createContext()

const AppContext = ({children}) => {
    
  const [data, setData] = useState('Yaseen is in context')
  const heroSectionSlides = [
    {
        title: 'BANKING SOLUTIONS',
    },
    {
      title: "FINANCING SOLUTIONS",
    },
    {
      title: "SAVINGS SOLUTIONS",
    }
  ]

   
    const features = {
        data,
        setData
    }
     
  
  return (
      <AppDataContext.Provider value={features} >
        {children}
      </AppDataContext.Provider>
  )
}

export default AppContext
