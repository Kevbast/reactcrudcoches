import React, { Component } from 'react'
import axios from 'axios'
import Global from '../Global'
import { Navigate } from 'react-router-dom';

export default class UpdateCoche extends Component {

        url=Global.apiCoches;
        cajaMarca=React.createRef();
        cajaModelo=React.createRef();
        cajaConductor=React.createRef();
        cajaImg=React.createRef();

        state={
        status:false,
        coche:[]
        }

    loadCoche=()=>{
        let request="api/Coches/FindCoche/"+ this.props.idcoche
        axios.get(this.url+request).then(response=>{
            console.log("Cargando Coche: "+this.props.idcoche)
            console.log(response.data)
            this.setState({
                coche:response.data
            })
            
        })
    }
     componentDidMount=()=>{
        this.loadCoche();
    }

    updateCoche=(event)=>{
        event.preventDefault();
        let request="api/coches/updatecoche"
        
        let coche={
            idcoche:this.props.idcoche,//AQUÍ HACE FALTA TODO EL OBJETO,INCLUIDO EL ID
            marca:this.cajaMarca.current.value,
            modelo:this.cajaModelo.current.value,
            conductor:this.cajaConductor.current.value,
            imagen:this.cajaImg.current.value,
        }
        console.log(coche)
        
        axios.put(this.url+request,coche).then(response=>{
            console.log("updated")
            this.setState({
                status:true
            })
        })

    } 

  render() {
    return (
      <div>
        <div>
        {this.state.status==true && <Navigate to="/"/>}
        <h1>Update coche {this.props.idcoche}</h1>
        <form style={{width:"50%",margin:"10px"}}>
        <label>Marca:</label>
        <input type="text" ref={this.cajaMarca} className='form-control' defaultValue={this.state.coche.marca}/>
        <label>Modelo:</label>
        <input type="text" ref={this.cajaModelo} className='form-control' defaultValue={this.state.coche.modelo}/>
        <label>Conductor:</label>
        <input type="text" ref={this.cajaConductor} className='form-control' defaultValue={this.state.coche.conductor}/>
        <label>ImagenUrl:</label>
        <input type="text" ref={this.cajaImg} className='form-control' defaultValue={this.state.coche.imagen}/>
        <br/>
        <button  onClick={this.updateCoche} className='btn btn-success'>Actualizar coche</button>
        </form>
      </div>
      </div>
    )
  }
}
