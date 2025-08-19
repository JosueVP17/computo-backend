import { db } from '../config/firebase.js'

const collection = db.collection('employees')

export default class EmployeeRepository {
    async findByUser(usuario) {
        const user = await collection.where('usuario', '==', usuario).get()
        return user.empty ? null : {
            id: user.docs[0].id,
            ...user.docs[0].data()
        }
    }

    async findByFullName(nombre, apaterno, amaterno) {
        const user = await collection
        .where('nombre', '==', nombre)
        .where('apaterno', '==', apaterno)
        .where('amaterno', '==', amaterno)
        .get()

        return user.empty ? null : {
            id: user.docs[0].id,
            ...user.docs[0].data()
        }
    }

    async create(id, data) {
        return collection.doc(id).set(data)
    }

    async update(id, data) {
        return collection.doc(id).update(data)
    }

    async getAll() {
        const employees = await collection.where('activo', '==', true).get()

        return employees.docs.map((empleado) => ({
            id: empleado.id,
            ...empleado.data()
        }))
    }

    async getById(id) {
        const employees = await collection.doc(id).get()
        return doc.exists ? { db, ...employees.data() } : null
    }
}