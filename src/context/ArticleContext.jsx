import React, { useState, useEffect, createContext } from 'react';

export const ArticleContext = createContext();

export const ArticleContextProvider = ({children}) => {    
    const [articles , setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchArticles = async () => {
        try {
            const response = await fetch('http://localhost:3000/articles');
            if (!response.ok) {
                throw new Error('Failed to fetch articles data');
            }
            const data = await response.json();
            setArticles(data);
            setLoading(false);
        }
        catch (e) {
            setError(e.message);
            setLoading(false);
        }
    }
    useEffect(() => {
        fetchArticles();
    },[])

    // addArticle: posts a new article and updates local state so UI reflects the new article immediately
    const addArticle = async (articleData) => {
        const response = await fetch('http://localhost:3000/articles', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(articleData)
        });

        if (!response.ok) {
            throw new Error('Failed to add article');
        }
        const newArticle = await response.json();

        // Prepend the new article so it shows up immediately in the UI
        setArticles(prev => [newArticle, ...prev]);
        return newArticle;
    }
    return (
        <ArticleContext.Provider value={{articles, loading, error, addArticle}}>
            {children}
        </ArticleContext.Provider>
    )
}
