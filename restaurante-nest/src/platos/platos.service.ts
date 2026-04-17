import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Plato } from './plato.schema';

@Injectable()
export class PlatosService {
  constructor(
    // Inyectamos el modelo para usar funciones de Mongoose
    @InjectModel(Plato.name) private platoModel: Model<Plato>,
  ) {}

  // Obtener todos los platos de Atlas
  async findAll() {
    return this.platoModel.find().exec();
  }

  // Guardar un plato nuevo en Atlas
  async create(data: any) {
    const nuevoPlato = new this.platoModel(data);
    return nuevoPlato.save();
  }
  // Buscar un solo plato por ID
  async findOne(id: string) {
    return this.platoModel.findById(id).exec();
  }

  // Actualizar un plato
  async update(id: string, data: any) {
    return this.platoModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  // Eliminar un plato
  async remove(id: string) {
    return this.platoModel.findByIdAndDelete(id).exec();
  }
}