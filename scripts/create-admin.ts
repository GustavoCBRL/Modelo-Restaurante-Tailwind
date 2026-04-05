#!/usr/bin/env tsx
import { PrismaClient } from '@prisma/client'
import { PrismaLibSql } from '@prisma/adapter-libsql'
import bcrypt from 'bcryptjs'

// Criar adaptador
const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || 'file:./dev.db'
})

const prisma = new PrismaClient({ adapter })

async function createAdmin() {
  try {
    // Verificar se já existe um admin
    const existingAdmin = await prisma.user.findFirst({
      where: { 
        email: 'admin@restaurant.com' 
      }
    })

    if (existingAdmin) {
      console.log('✅ Admin já existe:', existingAdmin.email)
      return
    }

    // Criar hash da senha
    const hashedPassword = await bcrypt.hash('admin123', 12)
    
    // Criar usuário admin
    const admin = await prisma.user.create({
      data: {
        email: 'admin@restaurant.com',
        password: hashedPassword,
        name: 'Administrator',
        role: 'ADMIN'
      }
    })
    
    console.log('🎉 Admin criado com sucesso!')
    console.log('📧 Email:', admin.email)
    console.log('🔑 Senha: admin123')
    console.log('👤 Nome:', admin.name)
    console.log('🔐 Role:', admin.role)

  } catch (error) {
    console.error('❌ Erro ao criar admin:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Executar script
createAdmin()