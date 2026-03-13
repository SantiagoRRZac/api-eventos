import { Injectable } from '@nestjs/common';
import { Evento } from './eventos.entity';

@Injectable()
export class EventosService {

  private eventos: Evento[] = [];

  findAll(): Evento[] {
    return this.eventos;
  }

  findOne(id: number): Evento | undefined {
    return this.eventos.find(e => e.id === id);
  }

  create(evento: Evento): Evento {
    this.eventos.push(evento);
    return evento;
  }

  update(id: number, evento: Evento) {

    const index = this.eventos.findIndex(e => e.id === id);

    if (index === -1) {
      return { mensaje: "Evento no encontrado" };
    }

    this.eventos[index] = evento;

    return evento;
  }

  remove(id: number) {

    const index = this.eventos.findIndex(e => e.id === id);

    if (index === -1) {
      return { mensaje: "Evento no encontrado" };
    }

    this.eventos.splice(index, 1);

    return { mensaje: "Evento eliminado correctamente" };
  }

}