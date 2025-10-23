import React, { Component } from 'react'
import axios from 'axios'
import Global from './../Global'
import { NavLink } from 'react-router-dom';
export default class HomeCoches extends Component {

    url=Global.apiCoches;

    state={
        coches:[],
        status:false
    }

    loadCoches=()=>{
        let request="api/Coches"
        axios.get(this.url+request).then(response=>{
            console.log("Cargando Coches")
            this.setState({
                status:true,
                coches:response.data
            })
        })
    }

    componentDidMount=()=>{
        this.loadCoches();
    }

    //delete coche
    deletecoche=(idCoche)=>{
        let request="api/Coches/DeleteCoche/"+idCoche;
        console.log(idCoche+"BORRADO");
        axios.delete(this.url+request).then(response=>{
            console.log("Eliminado: ")
            this.loadCoches();
        })
    }
  render() {
    if(this.state.status==false){
         return (<h1>Cargando....</h1>)
       
    }else{
        return (
      <div>
        <h1>Home de Coches</h1>
        <div className="table-responsive" style={{textAlign:"center"}}>
                <table className="table table-primary" >
                    <thead>
                        <tr>
                            <th scope="col">Id</th>
                            <th scope="col">Marca</th>
                            <th scope="col">Modelo</th>
                            <th scope='col'></th>
                        </tr>
                    </thead>
                    <tbody>
                        {//cargamos el dibujo
                            this.state.coches.map((coche,index)=>{
                                return(
                                    <tr key={index}>
                                        <td>{coche.idCoche}</td>
                                        <td>{coche.marca}</td>
                                        <td>{coche.modelo}</td>
                                        <td>
                                            <NavLink to={"/detailscoche/"+coche.idCoche} className="btn btn-success">Details</NavLink>
                                            <NavLink to={"/updatecoche/"+coche.idCoche} className="btn btn-info">Update</NavLink>
                                            
                                            <button className='btn btn-danger' onClick={()=>{
                                                this.deletecoche(coche.idCoche);
                                            }}>Eliminar</button></td>                                     
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
      </div>
    )
    }
    
  }
}
