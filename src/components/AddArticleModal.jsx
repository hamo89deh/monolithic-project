import React, { useState, useContext } from 'react'
import { ArticleContext } from '../context/ArticleContext';

function AddArticleModal({ onClose }) {

  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });

  const [message, setMessage] = useState(null); // { text, type }
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { addArticle } = useContext(ArticleContext);

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    addArticle(formData)
      .then(() => {
        setMessage({ text: 'Article added successfully!', type: 'success' });
        setFormData({ title: '', content: '' });
        setTimeout(() => {
          setMessage(null);
          onClose();
          setIsSubmitting(false);
        }, 2000);
      })
      .catch((err) => {
        console.error('Error adding article:', err);
        setMessage({ text: err.message || 'Failed to add article', type: 'error' });
        setIsSubmitting(false);
        setTimeout(() => setMessage(null), 3500);
      });
  }

  return (
    <div onClick={(e) => e.stopPropagation()}  className='bg-white rounded-md shadow-lg w-[90%] max-w-lg p-6'>
      <div className='flex justify-between items-center mb-4'>
        <h2 className='text-lg font-semibold text-gray-500'>Add Article</h2>
        <button onClick={onClose} className='text-gray-600 hover:text-gray-900 cursor-pointer'>✕</button>
      </div>
      <div className='text-sm text-gray-700'>
        <form onSubmit={handleSubmit} action="" className='flex flex-col'>
            <div className='flex flex-col mb-3'>
                <label className='text-blue-600 mb-1 font-semibold'>Title</label>
                <input onChange={handleInputChange} type="text" required name='title' value={formData.title} placeholder='add title for your article' className='border border-blue-500 px-3 py-2 rounded-md'/>
            </div>
            <div className='flex flex-col mb-4'>
                <label className='text-blue-600 mb-1 font-semibold'>Content</label>
                <textarea onChange={handleInputChange} name="content" value={formData.content} className='border border-blue-500 px-3 py-2 rounded-md h-auto' placeholder='content...' rows={5} ></textarea>
            </div>
            <button disabled={isSubmitting} type='submit' className={`bg-blue-500 px-3 py-2 text-md rounded-md place-self-end w-fit transition-colors cursor-pointer text-white ${isSubmitting ? 'opacity-60 cursor-not-allowed' : 'hover:bg-blue-600'}`}>
              {isSubmitting ? 'Adding...' : 'Add'}
            </button>
        </form>
      </div>
      {message && (
        <div className={`${message.type === 'success' ? 'bg-green-200 text-green-700 border-green-500' : 'bg-red-100 text-red-700 border-red-400'} w-fit fixed right-6 bottom-8 rounded-md text-sm border px-4 py-2 shadow-md`} role="status" aria-live="polite">
          {message.text}
        </div>
      )}
    </div>
    
  )
}

export default AddArticleModal