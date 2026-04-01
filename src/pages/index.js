import { useGetLoginDeatilsQuery } from '@/redux/apis/loginApi'
import { selectName, setName } from '@/redux/slices/userSlice'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Home = () => {

  const dispatch = useDispatch()
  const { data } = useGetLoginDeatilsQuery()
  console.log(data);
  const name = useSelector(selectName)

  return (
    <div>
      Home
      <button onClick={() => dispatch(setName('new Sarvasva'))}>set user name</button>
      <p>{name}</p>
    </div>
  )
}

export default Home