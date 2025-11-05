import React, { useState, useEffect } from 'react'
import AddArticleModal from './AddArticleModal.jsx';

function Header() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  function openModal() {
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') setIsModalOpen(false);
    }

    if (isModalOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isModalOpen]);

  return (
    <header className='bg-gray-400 px-4 py-3 fixed w-full top-0 shadow-md'>
        <div className='container mx-auto flex justify-between items-center'>
            <h1 className="text-xl md:text-3xl font-bold text-white ">
                articles app
            </h1>
            <button onClick={openModal} className='bg-blue-500 px-2 py-3 text-white rounded-md hover:bg-blue-700 transition-colors cursor-pointer'>
                New Article
            </button>
        </div>
        {/* overlay + centered modal (only when open) */}
        {isModalOpen && (
          <div className='fixed inset-0 z-40 flex items-center justify-center'>
            <div onClick={closeModal} className='absolute inset-0 bg-black/60 backdrop-blur-sm' />
            <div className='relative z-50 w-full max-w-lg px-4'>
              <AddArticleModal onClose={closeModal} />
            </div>
          </div>
        )}
    </header>
  )
}

export default Header