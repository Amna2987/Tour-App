import useConfig from 'antd/es/config-provider/hooks/useConfig'
import React, { createContext, useContext, useState } from 'react'

export const AppContext = createContext()

function AppProvider({ children }) {
    const tourData = [
        {
            id: 1,
            place: 'London',
            price: 300,
            img: 'https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg'
        },
        {
            id: 2,
            place: 'America',
            price: 400,
            img: 'https://images.pexels.com/photos/356844/pexels-photo-356844.jpeg'
        },
        {
            id: 3,
            place: 'Paris',
            price: 550,
            img: 'https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg'
        },
    ]

    const [book, setBook] = useState([])
    const [msg, setMsg] = useState([])
    let bookNow = (indx, tour) => {
        setBook((prevBook) => {
            const existing = prevBook.find(item => item.id === tour.id);

            if (existing) {
                return prevBook.map(item =>
                    item.id === tour.id
                        ? { ...item, quantity: (item.quantity || 1) + 1 }
                        : item
                );
            } else {
                return [...prevBook, { ...tour, quantity: 1 }];
            }
        });
        setMsg((prevMsg) => [...prevMsg, tour]);

        setTimeout(() => {
            setMsg((prevMsg) => prevMsg.filter((t) => t.id !== tour.id));
        }, 3000);
    };

    return (
        <AppContext.Provider value={{
            book,
            setBook,
            tourData,
            bookNow,
            msg
        }}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppcontext = () => {
    return useContext(AppContext)
}

export default AppProvider