import React, { Component } from 'react'
import axios from 'axios'
import Global from '../Global'
import { Navigate } from 'react-router-dom';

export default class CreateCoche extends Component {
    url=Global.apiCoches;
    cajaMarca=React.createRef();
    cajaModelo=React.createRef();
    cajaConductor=React.createRef();
    cajaImg=React.createRef();

    state={
        status:false
    }

    insertarCoche=(event)=>{
        event.preventDefault();
        console.log("Antes del servicio insert...");
        let request="api/Coches/Insertcoche";

        let coche={
            marca:this.cajaMarca.current.value,
            modelo:this.cajaModelo.current.value,
            conductor:this.cajaConductor.current.value,
            imagen:this.cajaImg.current.value,
        }

        axios.post(this.url+request,coche).then(response=>{
            this.setState({
                status:true
            })
        })
    }

  render() {
    return (
      <div>
        {
            this.state.status==true &&
            <Navigate to="/"/>
        }
        <h1>Insertar coche</h1>
        <form style={{width:"50%",margin:"10px"}}>

        <label>Marca:</label>
        <input type="text" ref={this.cajaMarca} className='form-control'/>
        <label>Modelo:</label>
        <input type="text" ref={this.cajaModelo} className='form-control'/>
        <label>Conductor:</label>
        <input type="text" ref={this.cajaConductor} className='form-control'/>
        <label>ImagenUrl:</label>
        <input type="text" ref={this.cajaImg} className='form-control'/>

        <br/>
        <button onClick={this.insertarCoche} className='btn btn-success'>Insertar coche</button>
        </form>
      </div>
    )
  }
}
