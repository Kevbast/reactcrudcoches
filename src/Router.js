import React, { Component } from 'react'
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import HomeCoches from './components/HomeCoches'
import MenuCoches from './components/MenuCoches'
import CreateCoche from './components/CreateCoche'
import DetailsCoche from './components/DetailsCoche'
import UpdateCoche from './components/UpdateCoche'

export default class Router extends Component {
  render() {
    function DetailsElement(){
        let {idcoche} =useParams();
        return <DetailsCoche idcoche={idcoche}/>
    }
    function UpdateElement(){
        let {idcoche} =useParams();
        return <UpdateCoche idcoche={idcoche}/>
    }

    return (
      <BrowserRouter>
        <MenuCoches/>
        <Routes>
            <Route path="/" element={<HomeCoches/>} />
            <Route path="/createcoche" element={<CreateCoche/>} />
            <Route path="/detailscoche/:idcoche" element={<DetailsElement/>} />
            <Route path="/updatecoche/:idcoche" element={<UpdateElement/>} />
        </Routes>
      </BrowserRouter>
    )
  }
}
