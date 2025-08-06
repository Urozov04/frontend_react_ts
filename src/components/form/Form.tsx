import React, { type FC } from 'react'

interface Props {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  formData: {
    fullname: string,
    email: string,
    age: string | number,
    number: string
  }
}

const Form: FC<Props> = ({ handleSubmit, handleChange, formData }) => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-100 px-4">
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-md p-6 bg-white rounded-xl shadow-lg space-y-4"
      >
        <input 
          type="text" 
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
          onChange={handleChange} 
          name="fullname" 
          value={formData.fullname} 
          placeholder="Enter your fullname" 
        />
        <input 
          type="text" 
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
          onChange={handleChange} 
          name="email" 
          value={formData.email} 
          placeholder="Enter your email address" 
        />
        <input 
          type="text" 
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
          onChange={handleChange} 
          name="age" 
          value={formData.age} 
          placeholder="Enter your age" 
        />
        <input 
          type="text" 
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
          onChange={handleChange} 
          name="number" 
          value={formData.number} 
          placeholder="Enter your phone number" 
        />
        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default React.memo(Form)
