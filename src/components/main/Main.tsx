import React, { useState } from 'react'
import Student from '../student/Student'
import Form from '../form/Form'
import type { IData } from '../types/DataInterface'
import { useGetValue } from '../hooks/GetInputData'

const initialState: IData = {
  id: 0,
  fullname: "",
  email: "",
  age: "",
  number: ""

}
const Main = () => {
  const [data, setData] = useState<IData[]>([])
  const {formData, setFormData, handleChange} = useGetValue(initialState)
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const newData: IData = {
      ...formData, 
      id: data.length ? data[data.length - 1].id + 1: 1
    }
    setData((prev) => [...prev, newData])
    setFormData(initialState)
    console.log(data)
  }
  return (
    <section>
      <div className='container mx-auto w-full flex flex-col'>
        <div className='w-full'>
          <Form handleSubmit={handleSubmit} handleChange={handleChange} formData={formData}/>
        </div>
        <div className='w-full mt-6'>
         <Student formData={data}/>
        </div>
      </div>
    </section>
  )
}

export default React.memo(Main)