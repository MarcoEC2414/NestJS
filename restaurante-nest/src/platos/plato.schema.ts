import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Plato extends Document { // <--- El "export" es obligatorio
  @Prop({ required: true })
  nombre: string;

  @Prop()
  descripcion: string;

  @Prop({ required: true })
  precio: number;

  @Prop()
  categoria: string;

  @Prop({ default: true })
  disponible: boolean;
}

export const PlatoSchema = SchemaFactory.createForClass(Plato);