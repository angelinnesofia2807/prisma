import {prismaclient}from '@prisma/client'

const prisma = new prismaclient()

async function main() {
    
    const nuevoUsuario = await prisma.usuario.create({
        data:{
            nombre:"sofia alzate",
            email:"angelinnesoff@gmail.com",
        },
    })

    
}