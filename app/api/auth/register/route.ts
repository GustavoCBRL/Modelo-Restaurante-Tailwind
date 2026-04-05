import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { cadastroSchema } from '@/lib/schemas';
import { z } from "zod";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validar dados de entrada
    const validatedData = cadastroSchema.parse(body);
    
    // Verificar se usuário já existe
    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email }
    });

    if (existingUser) {
      return NextResponse.json(
        { message: 'Usuário já existe com este email' },
        { status: 400 }
      );
    }
    if(existingUser) {
      return(
        window.alert('Usuário já existe com este email')
      )
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(validatedData.senha, 12);

    // Criar usuário
    const newUser = await prisma.user.create({
      data: {
        name: validatedData.nome,
        email: validatedData.email,
        password: hashedPassword,
        role: 'ADMIN', // ou 'MANAGER' dependendo da sua lógica
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true
      }
    });

    return NextResponse.json({
      message: 'Usuário criado com sucesso',
      user: newUser
    }, { status: 201 });

    } catch (error: any) {
      console.error('Erro no cadastro:', error);
      
      // Erro de validação Zod
      if (error.name === 'ZodError') {
      return NextResponse.json({
        message: 'Dados inválidos',
        errors: error.errors
      }, { status: 400 });
    }

    return NextResponse.json({
      message: 'Erro interno do servidor'
    }, { status: 500 });
    }
  }
