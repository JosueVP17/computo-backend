import bcrypt from 'bcrypt.js'
import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'

import EmployeeRepository from '../repositories/employee.repository.js'
import EmployeeModel from '../models/employee.model.js'

const EmployeeRepository = new EmployeeRepository()

export default class EmployeeService {
    async createEmployee() {
        const existsUser = await EmployeeRepository.findByUser(data.usuario)

        if(existsUser) {
            throw new Error('User already exists.')
        }

        const existsFullName = await EmployeeRepository.findByFullName(data.nombre, data.apaterno, data.amaterno)

        if(existsFullName) {
            throw new Error('Employee already exists.')
        }

        data.password = await bcrypt.hash(data.password, 10)

        const newEmployee = new EmployeeModel(data)
        const id = uuidv4()

        return EmployeeRepository.create(id, newEmployee)
    }
}