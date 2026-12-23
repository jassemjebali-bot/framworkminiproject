import { Evenement } from '../modeles/evenements';

export const EVENEMENTS: Evenement[] = [
  { id: 1, titre: 'Hackathon IA', description: 'Créez un projet basé sur l\'IA.', categorie: 'competition', club: 'Club Info', date: new Date('2027-01-15T09:00:00'), lieu: 'Amphi A', capacite: 100, placesReservees: 100, gratuit: true }, // Complet
  { id: 2, titre: 'Atelier Angular', description: 'Apprenez les bases d\'Angular.', categorie: 'atelier', club: 'Club Info', date: new Date('2027-01-20T14:00:00'), lieu: 'Salle 12', capacite: 30, placesReservees: 29, gratuit: true }, // 1 place restante
  { id: 3, titre: 'Conférence Startup', description: 'Rencontrez des entrepreneurs.', categorie: 'conference', club: 'Club Entrepreneuriat', date: new Date('2026-10-10T18:00:00'), lieu: 'Amphi B', capacite: 50, placesReservees: 50, gratuit: false }, // Passé
  { id: 4, titre: 'Tournoi E-sport', description: 'Compétition FIFA.', categorie: 'competition', club: 'Club Gaming', date: new Date('2027-02-01T10:00:00'), lieu: 'Salle de sport', capacite: 64, placesReservees: 10, gratuit: false },
  { id: 5, titre: 'Sortie Musée', description: 'Visite guidée.', categorie: 'sortie', club: 'Club Culture', date: new Date('2027-02-10T13:00:00'), lieu: 'Musée National', capacite: 20, placesReservees: 5, gratuit: true },
  { id: 6, titre: 'Atelier Robotique', description: 'Construisez votre premier robot.', categorie: 'atelier', club: 'Club Robotique', date: new Date('2027-02-15T15:00:00'), lieu: 'Labo 3', capacite: 15, placesReservees: 2, gratuit: true },
  { id: 7, titre: 'Conférence Cybersécurité', description: 'Les enjeux de la sécurité.', categorie: 'conference', club: 'Club Info', date: new Date('2027-03-02T16:00:00'), lieu: 'Amphi C', capacite: 120, placesReservees: 45, gratuit: true },
  { id: 8, titre: 'Sortie Parc', description: 'Après-midi détente.', categorie: 'sortie', club: 'BDE', date: new Date('2027-03-10T09:00:00'), lieu: 'Parc Central', capacite: 40, placesReservees: 39, gratuit: false }
];