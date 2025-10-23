import React, { Component } from 'react'
import axios from 'axios'
import Global from './../Global'

export default class DetailsCoche extends Component {
    

    url=Global.apiCoches;

    state={
        coche:[],
    }

    loadCoche=()=>{
        let request="api/Coches/FindCoche/"+ this.props.idcoche
        axios.get(this.url+request).then(response=>{
            console.log("Cargando Coche"+this.props.idcoche)
            console.log(response.data)
            this.setState({
                coche:response.data
            })
            
        })
    }
     componentDidMount=()=>{
        this.loadCoche();
    }

  render() {
    const c = this.state.coche || {}
    return (
      <div className="card mb-3" style={{maxWidth: 540}}>
        <div className="row g-0 align-items-center">
          <div className="col-4">
            <img src={c.imagen} className="img-fluid rounded-start" alt={c.marca || 'coche'} />
          </div>
          <div className="col-8">
            <div className="card-body">
              <h5 className="card-title mb-1">{c.marca} {c.modelo}</h5>
              <p className="card-text text-muted mb-0">Conductor: {c.conductor}</p>
              <small className="text-secondary">ID: {c.idcoche}</small>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
