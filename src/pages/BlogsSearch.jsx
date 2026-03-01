import React, { useState } from 'react'
import { useSearchParams } from 'react-router'

const blogs = [
    {
      id: 1,
      title: "Understanding React",
      content: "React is Javascript library..."
    },
    {
      id: 2,
      title: "Gettring Started with Tailwind CSS",
      content: "Tailwind CSS is a utility-first..."
    },
    {
      id: 3,
      title: "Javascript Basics",
      content: "Javascript is a versatile language..."
    },
    {
      id: 4,
      title: "Learn TypeScript",
      content: "TypeScript is a versatile language..."
    },
  ]
  // console.log(blogs);

const BlogsSearch = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const searchQuery = searchParams.get("q") || "";
    const [searchTerm, setSearchTerm] = useState(searchQuery)
    // console.log(searchTerm);

    const filterBlogs = blogs.filter(blog => blog.title.toLowerCase().includes(searchQuery.toLowerCase()))

    // console.log(filterBlogs);

    const handleSearch = (event) => {
      event.preventDefault();
      setSearchParams({q:searchTerm})
    }
    
  return ( 
    <div className='max-w-4xl mx-auto p-6'>
      <h1 className='text-2xl md:text-3xl font-bold text-center mb-10 md:mb-14'>Blog Search Functionality Using Url Search Params</h1>

        {/* search input and button */}
      <form onSubmit={handleSearch} className='flex items-center my-8 gap-1 md:gap-4'>
        <input 
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        type="text" name="search" id="search" placeholder='Search blogs...' className='flex-1 px-4 md:px-6 py-2 md:py-3 border rounded-lg border-gray-200 shadow-sm focus:outline-none' />

        <button type='submit' className='px-2 md:px-6 py-2 md:py-3 bg-green-500 text-white font-medium rounded-md shadow-md hover:bg-green-600 transition'>Search</button>
      </form>

      <div className='space-y-4'>
        {
          filterBlogs.length > 0 ? filterBlogs.map((blog) => (
            <div className='shadow-md bg-white border border-gray-200 rounded-md p-4 ' key={blog.id}>
              <h2 className='text-xl text-gray-800 font-semibold mb-1'>{blog.title}</h2>
              <p className='text-lg text-gray-600'>{blog.content}</p>
            </div>
          )) : <p className='text-center text-lg text-gray-500'>no blogs found!</p>
        }
        
      </div>
    </div>
  )
}

export default BlogsSearch