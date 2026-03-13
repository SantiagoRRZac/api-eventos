import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { EventosService } from './eventos.service';
import { Evento } from './eventos.entity';

@Controller('eventos')
export class EventosController {

constructor(private readonly eventosService: EventosService){}

@Get()
findAll(){
return this.eventosService.findAll();
}

@Get(':id')
findOne(@Param('id') id: number){
return this.eventosService.findOne(Number(id));
}

@Post()
create(@Body() evento: Evento){
return this.eventosService.create(evento);
}

@Put(':id')
update(@Param('id') id: number, @Body() evento: Evento){
return this.eventosService.update(Number(id), evento);
}

@Delete(':id')
remove(@Param('id') id: number){
return this.eventosService.remove(Number(id));
}

}