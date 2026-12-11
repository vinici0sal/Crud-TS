import { Body, Controller, Get, HttpCode, Param, Post, Res } from '@nestjs/common';
import { isPlainObject } from '@nestjs/common/internal';
import { get } from 'http';
import path from 'path';

@Controller('usuario')
export class UsuarioController {
    @Get(`lista`)
    listarcurso() {
        return "Listagem de cursos"
    }
    @Get('/impaoupar:iop')
    imparoupar(@Param() params: { iop: number }) {
        if (params.iop % 2 == 0) {
            return "par"
        }
        else {
            return "impar"
        }

    }
    @Get('/:id')
    coletar(@Param() params: { id: number }) {
        return `o resultado de ${params.id} + ${20} é igual a ${Number(params.id) + Number(20)}`
    }

    @Post()
    Create(@Body() body: {}) {

        let obj = {
            id: ''
        }
        body = obj

        return body;
    }
    @Get('/listagem')
    RespResponse(@Res() response: { status: (code: number) => { send: (body: string) => unknown } }){
        return response.status(200).send('Lista de curso')
    }
    

}

/* @Param() params: { id: string } */