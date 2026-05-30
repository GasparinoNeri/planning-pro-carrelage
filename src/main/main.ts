import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';

import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../prisma/generated/client.js';

if (started) app.quit();

const dbPath = path.join(__dirname, '..', '..', 'planning.db');
const adapter = new PrismaBetterSqlite3({
  url: 'file:' + dbPath
});
const prisma = new PrismaClient({ adapter });

function createWindow(): void {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  });

  win.loadFile(
    path.join(__dirname, '..', '..', 'renderer/app/dist/app/browser/index.html')
  );
}

app.whenReady().then(() => {
  createWindow();
});

app.on('before-quit', async () => {
  await prisma.$disconnect();
});

ipcMain.handle('dashboard:getStats', async () => {
  const clients = await prisma.client.count();
  const rendezVous = await prisma.rendezVous.count();
  const chantiers = await prisma.chantier.count();
  const devis = await prisma.devis.count();
  const taches = await prisma.tache.count({
    where: { terminee: false }
  });

  return { clients, rendezVous, chantiers, devis, taches };
});

ipcMain.handle('clients:getAll', async () => {
  return prisma.client.findMany({
    include: {
      rendezVous: true,
      chantiers: true,
      devis: true
    },
    orderBy: {
      nom: 'asc'
    }
  });
});

ipcMain.handle('clients:create', async (_event, data) => {
  return prisma.client.create({
    data
  });
});

ipcMain.handle('clients:update', async (_event, id: number, data) => {
  return prisma.client.update({
    where: { id },
    data
  });
});

ipcMain.handle('clients:delete', async (_event, id: number) => {
  return prisma.client.delete({
    where: { id }
  });
});
// ─── Employés ───────────────────────────────

ipcMain.handle('employes:getAll', async () => {
  return prisma.employe.findMany({
    include: {
      rendezVous: {
        include: {
          client: true,
          services: {
            include: {
              service: true
            }
          }
        }
      },
      taches: {
        include: {
          chantier: true
        }
      }
    },
    orderBy: { nom: 'asc' }
  });
});

ipcMain.handle('employes:create', async (_event, data) => {
  return prisma.employe.create({ data });
});

ipcMain.handle('employes:delete', async (_event, id: number) => {
  return prisma.employe.delete({
    where: { id }
  });
});

// ─── Services ───────────────────────────────

ipcMain.handle('services:getAll', async () => {
  return prisma.service.findMany({
    orderBy: { nom: 'asc' }
  });
});

ipcMain.handle('services:create', async (_event, data) => {
  return prisma.service.create({ data });
});

ipcMain.handle('services:delete', async (_event, id: number) => {
  return prisma.service.delete({
    where: { id }
  });

});

// ─── Rendez-vous ───────────────────────────────

ipcMain.handle('rendezvous:getAll', async () => {
  return prisma.rendezVous.findMany({
    include: {
      client: true,
      employe: true,
      services: {
        include: {
          service: true
        }
      }
    },
    orderBy: {
      date: 'desc'
    }
  });
});

ipcMain.handle('rendezvous:create', async (_event, data) => {
  const { clientId, employeId, date, serviceIds } = data;

  const rdv = await prisma.rendezVous.create({
    data: {
      clientId,
      employeId,
      date: new Date(date)
    }
  });

  // relation N:M
  for (const serviceId of serviceIds) {
    await prisma.rendezVousService.create({
      data: {
        rendezVousId: rdv.id,
        serviceId
      }
    });
  }

  return rdv;
});

ipcMain.handle('rendezvous:delete', async (_event, id: number) => {
  return prisma.rendezVous.delete({
    where: { id }
  });
});

// ─── Chantiers ───────────────────────────────

ipcMain.handle('chantiers:getAll', async () => {
  return prisma.chantier.findMany({
    include: {
      client: true,
      taches: true,
      devis: true
    },
    orderBy: { id: 'desc' }
  });
});

ipcMain.handle('chantiers:create', async (_event, data) => {
  return prisma.chantier.create({ data });
});

ipcMain.handle('chantiers:delete', async (_event, id: number) => {
  return prisma.chantier.delete({
    where: { id }
  });
});

// ─── Devis ───────────────────────────────

ipcMain.handle('devis:getAll', async () => {
  return prisma.devis.findMany({
    include: {
      client: true,
      chantier: true
    },
    orderBy: {
      id: 'desc'
    }
  });
});

ipcMain.handle('devis:create', async (_event, data) => {
  return prisma.devis.create({
    data
  });
});

ipcMain.handle('devis:delete', async (_event, id: number) => {
  return prisma.devis.delete({
    where: { id }
  });
});

// ─── Tâches ───────────────────────────────

ipcMain.handle('taches:getAll', async () => {
  return prisma.tache.findMany({
    include: {
      employe: true,
      chantier: true
    },
    orderBy: {
      id: 'desc'
    }
  });
});

ipcMain.handle('taches:create', async (_event, data) => {
  return prisma.tache.create({
    data
  });
});

ipcMain.handle('taches:delete', async (_event, id: number) => {
  return prisma.tache.delete({
    where: { id }
  });
});