import React from 'react'
import ArticleCard from './ArticleCard'
import { useContext } from 'react';
import { ArticleContext } from '../context/ArticleContext';


function Articles() {
    const {articles , loading , error} = useContext(ArticleContext);
  return (
    <section>
        <div className='container mx-auto pt-10 px-3'>
            <h2 className='text-2xl font-bold mb-4 text-gray-600'>Popular Articles</h2>
            <div className='flex flex-col items-center justify-between gap-5'> 
                {
                    articles.length === 0 && !loading ? (
                        <p className='text-gray-500'>No articles available.</p>
                    ) : loading ? (
                        <p className='text-gray-500'>Loading articles...</p>
                    ) : error ? (
                        <p className='text-red-500'>Error loading articles: {error}</p>
                    ) : (
                        articles.map(article => (
                            <ArticleCard key={article.id} article={article} />
                        ))
                    )  
                }
            </div>
        </div>
    </section>
  )
}

export default Articles