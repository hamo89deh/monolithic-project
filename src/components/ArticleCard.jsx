import React from 'react'
import { useContext } from 'react';
import { ArticleContext } from '../context/ArticleContext';

function ArticleCard({article}) {

        const {articles , loading , error} = useContext(ArticleContext);

  return (
        <div className='border border-blue-500 w-[80%] hover:shadow-lg bg-gray-200 rounded-lg p-4 shadow-md'>
            <h3 className='text-xl font-semibold mb-2 text-blue-900'>{article.title}</h3>
            <p className='text-gray-700'>{article.content}</p>
        </div>
  )
}

export default ArticleCard