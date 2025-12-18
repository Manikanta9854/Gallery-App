
import React,{useState} from 'react';
import axios from "axios";
import './App.css';
import Gallery from './Gallery'


const App = () => {
  const apiKey="49307205-0b2402f1fb8e2836c2b6114e0";
  const[search,setSearch]=useState("")
  const[data,setData]=useState([])
  const submitHandler=e=>{
    e.preventDefault();
    if (search.trim() === "") return;  /* used for if search in empty then it must return nothing*/
    axios.get(
  `https://pixabay.com/api/?key=${apiKey}&q=${search}&image_type=photo&per_page=24`
             ).then( (res)=>{
              setData(res.data.hits)
             }
             );

  }
  return (
    <div>
          <div className="gal">
                <div className="gal-inp">
                  <center>
                      <form onSubmit={submitHandler}>
                         <h2>Gallery Center</h2>
                         <br/>
                         <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)}/><br/><br/>
                         <input type="submit" name="submit"/>
                      </form>
                      <br/><br/>
                  </center>
                  {data.length>1? <Gallery data={data}/> : <h4><center>No Data Found</center></h4>}
                 
                </div>
          </div>

    </div>
  )
}

export default App