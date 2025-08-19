export default class EmployeeModel {
    constructor(data) {
        this.nombre      = data.nombre
        this.apaterno    = data.apaterno
        this.amaterno    = data.amaterno
        this.direccion   = data.direccion
        this.telefono    = data.telefono
        this.ciudad      = data.ciudad
        this.estado      = data.estado
        this.email       = data.email
        this.usuario     = data.usuario
        this.password    = data.password
        this.rol         = data.rol || 'employee'
        this.activo      = data.activo ?? true
        this.activeToken = null
    }
}