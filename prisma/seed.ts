import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../src/prisma/generated/client.js';
import path from 'node:path';

const dbPath = path.join(process.cwd(), 'planning.db');

const adapter = new PrismaBetterSqlite3({
  url: 'file:' + dbPath
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.rendezVousService.deleteMany();
  await prisma.tache.deleteMany();
  await prisma.devis.deleteMany();
  await prisma.rendezVous.deleteMany();
  await prisma.chantier.deleteMany();
  await prisma.service.deleteMany();
  await prisma.employe.deleteMany();
  await prisma.client.deleteMany();

  const client1 = await prisma.client.create({
    data: {
      nom: 'Mario Rossi',
      telephone: '0470 12 34 56',
      email: 'mario.rossi@mail.com',
      adresse: 'Rue de Bruxelles 10'
    }
  });

  const client2 = await prisma.client.create({
    data: {
      nom: 'Sofia Martin',
      telephone: '0485 98 76 54',
      email: 'sofia.martin@mail.com',
      adresse: 'Avenue Louise 25'
    }
  });

  const employe1 = await prisma.employe.create({
    data: {
      nom: 'Antonio Neri',
      role: 'Poseur'
    }
  });

  const employe2 = await prisma.employe.create({
    data: {
      nom: 'Luca Bianchi',
      role: 'Commercial'
    }
  });

  const service1 = await prisma.service.create({
    data: {
      nom: 'Pose carrelage intérieur',
      prix: 45,
      surface: 30
    }
  });

  const service2 = await prisma.service.create({
    data: {
      nom: 'Devis à domicile',
      prix: 0,
      surface: null
    }
  });

  const chantier1 = await prisma.chantier.create({
    data: {
      nom: 'Salle de bain Rossi',
      adresse: 'Rue de Bruxelles 10',
      statut: 'En cours',
      clientId: client1.id
    }
  });

  await prisma.devis.create({
    data: {
      montant: 1350,
      statut: 'Accepté',
      clientId: client1.id,
      chantierId: chantier1.id
    }
  });

  await prisma.tache.create({
    data: {
      titre: 'Commander le carrelage',
      priorite: 'Haute',
      terminee: false,
      employeId: employe1.id,
      chantierId: chantier1.id
    }
  });

  const rdv = await prisma.rendezVous.create({
    data: {
      date: new Date(),
      statut: 'Prévu',
      clientId: client2.id,
      employeId: employe2.id
    }
  });

  await prisma.rendezVousService.create({
    data: {
      rendezVousId: rdv.id,
      serviceId: service2.id
    }
  });

  console.log('Seed terminé avec succès.');
}

main()
  .catch((error) => {
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });